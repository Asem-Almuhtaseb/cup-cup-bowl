import { createExecutionContext, waitOnExecutionContext } from 'cloudflare:test';
import { env } from 'cloudflare:workers';
import { describe, expect, it, vi } from 'vitest';
import server from '../../src/index.js';

const SITE = 'https://game.test';
const playerCode = (number) => String(number).padStart(22, 'p');

/** Sends a request to the server, and waits until its work in the background is done too. */
async function send(path, options) {
  const context = createExecutionContext();
  const response = await server.fetch(new Request(SITE + path, options), env, context);
  await waitOnExecutionContext(context);
  return response;
}

function post(content, headers = {}) {
  const body = typeof content === 'string' ? content : JSON.stringify(content);
  return send('/api/answer', {
    method: 'POST',
    headers: { origin: SITE, 'content-length': String(body.length), ...headers },
    body,
  });
}

async function answer(value, player, question = 'vessel') {
  const response = await post({ question, value, player: playerCode(player) });
  expect(response.status).toBe(200);
  return response.json();
}

const savedAnswers = async () =>
  (await env.DB.prepare('SELECT player, value FROM answers ORDER BY player').all()).results;

describe('POST /api/answer', () => {
  it('sends back what everybody answered', async () => {
    await answer(400, 1);
    await answer(600, 2);
    const everybody = await answer(604, 3);

    expect(everybody.players).toBe(3);
    expect(everybody.sum).toBe(400 + 600 + 604);
    expect(everybody.sumOfSquares).toBe(400 ** 2 + 600 ** 2 + 604 ** 2);
    expect(everybody.histogram).toHaveLength(101);
    expect(everybody.histogram[40]).toBe(1);
    expect(everybody.histogram[60]).toBe(2); // 600 and 604 are both 60%
  });

  it('counts a player once for each question, and the first answer stays', async () => {
    await answer(400, 1);
    const again = await answer(900, 1);
    expect(again).toMatchObject({ players: 1, sum: 400 });
    expect(await savedAnswers()).toEqual([{ player: playerCode(1), value: 400 }]);

    const otherQuestion = await answer(900, 1, 'egg');
    expect(otherQuestion).toMatchObject({ players: 1, sum: 900 });
  });

  it('uses the ready totals when there are many players', async () => {
    // With 5,000 players the totals are made new for 20 in 5,000 answers. Math.random() decides.
    await answer(500, 1);
    await env.DB.prepare('UPDATE totals SET players = 5000, sum = 2500000').run();

    vi.spyOn(Math, 'random').mockReturnValue(0.5);
    const everybody = await answer(700, 2);
    expect(everybody.players).toBe(5001);
    expect(everybody.sum).toBe(2_500_700);

    const sameAgain = await answer(700, 2);
    expect(sameAgain.players).toBe(5000); // already saved, so it is not added a second time
    vi.restoreAllMocks();
  });

  it('makes the totals new from the saved answers from time to time', async () => {
    for (let player = 1; player <= 25; player++) await answer(player * 10, player);
    await env.DB.prepare('UPDATE totals SET players = 21, sum = 0').run(); // old totals

    vi.spyOn(Math, 'random').mockReturnValue(0.99);
    const everybody = await answer(1000, 26);
    vi.restoreAllMocks();
    expect(everybody.players).toBe(26);
    expect(everybody.sum).toBe(10 * ((25 * 26) / 2) + 1000);

    const totals = await env.DB.prepare('SELECT players FROM totals').first();
    expect(totals.players).toBe(26);
  });

  it.each([
    ['an unknown question', { question: 'nothing', value: 1, player: playerCode(1) }],
    ['no question', { value: 1, player: playerCode(1) }],
    ['a value under 0', { question: 'egg', value: -1, player: playerCode(1) }],
    ['a value over 1000', { question: 'egg', value: 1001, player: playerCode(1) }],
    ['half a number', { question: 'egg', value: 0.5, player: playerCode(1) }],
    ['a value that is text', { question: 'egg', value: '500', player: playerCode(1) }],
    ['a player code that is too short', { question: 'egg', value: 1, player: 'me' }],
    ['SQL in the player code', { question: 'egg', value: 1, player: "'; DROP TABLE answers;" }],
    ['an empty body', ''],
    ['something that is not JSON', 'hello'],
    ['null', 'null'],
    ['a list', '[]'],
  ])('refuses %s', async (_, body) => {
    expect((await post(body)).status).toBe(400);
    expect(await savedAnswers()).toEqual([]);
  });

  it('refuses long bodies, other sites and other methods', async () => {
    const good = { question: 'egg', value: 1, player: playerCode(1) };
    expect((await post({ ...good, more: 'x'.repeat(300) })).status).toBe(413);
    expect((await post(good, { origin: 'https://other.test' })).status).toBe(403);

    const read = await send('/api/answer');
    expect(read.status).toBe(405);
    expect(read.headers.get('allow')).toBe('POST');
    expect(await savedAnswers()).toEqual([]);
  });

  it('slows down an address that sends too much', async () => {
    const headers = { 'cf-connecting-ip': '203.0.113.7' };
    const good = { question: 'egg', value: 1, player: playerCode(1) };
    const statuses = [];
    for (let i = 0; i < 301; i++) statuses.push((await post(good, headers)).status);
    expect(statuses.slice(0, 300).every((status) => status === 200)).toBe(true);
    expect(statuses.at(-1)).toBe(429);

    const otherAddress = await post(good, { 'cf-connecting-ip': '203.0.113.8' });
    expect(otherAddress.status).toBe(200);
  });

  it('says "try again" when the database does not work', async () => {
    await env.DB.prepare('DROP TABLE answers').run();
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    const response = await post({ question: 'egg', value: 1, player: playerCode(1) });
    expect(response.status).toBe(503);
    expect(log).toHaveBeenCalledOnce();
    log.mockRestore();
  });
});

describe('GET /f/...', () => {
  it('opens the game with other words for the link preview', async () => {
    const response = await send('/f/001dw2dw4dw6dw8dw');
    const html = await response.text();
    expect(response.status).toBe(200);
    expect(html).toContain('content="Can you guess your friend?"');
    expect(html).toContain(`content="${SITE}/f/001dw2dw4dw6dw8dw"`);
    expect(html).toContain('src="/game/main.js"');
  });
});

it('knows no other addresses under /api/', async () => {
  expect((await send('/api/secret')).status).toBe(404);
});
