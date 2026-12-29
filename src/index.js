// The server: a Cloudflare Worker.
//
// The page, the pictures and the questions are plain files. Cloudflare sends them without running this code.
// Only two kinds of addresses come here (see "run_worker_first" in wrangler.jsonc):
//
//   POST /api/answer   saves one answer and sends back what everybody answered
//   GET  /f/...        a friend link

import { saveAnswer } from './answers.js';
import { friendPage } from './friend-page.js';
import { QUESTION_IDS } from './question-ids.js';

const LARGEST_BODY = 300; // bytes; a real answer has about 70

const json = (body, status = 200, headers = {}) =>
  Response.json(body, { status, headers: { 'cache-control': 'no-store', ...headers } });

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const isRead = request.method === 'GET' || request.method === 'HEAD';

    if (url.pathname.startsWith('/f/') && isRead) return friendPage(url, env);
    if (url.pathname === '/api/answer') return handleAnswer(request, url, env, ctx);
    return json({ error: 'not found' }, 404);
  },
};

async function handleAnswer(request, url, env, ctx) {
  const { headers, method } = request;
  if (method !== 'POST') return json({ error: 'use POST' }, 405, { allow: 'POST' });

  // Browsers say which site a POST comes from. Pages of other sites may not send answers.
  const origin = headers.get('origin');
  if (origin && origin !== url.origin) return json({ error: 'wrong site' }, 403);

  // Look at the size before reading the body.
  const size = Number(headers.get('content-length') ?? Infinity);
  if (!(size <= LARGEST_BODY)) return json({ error: 'too long' }, 413);

  const address = headers.get('cf-connecting-ip') ?? 'unknown';
  const { success } = await env.LIMIT.limit({ key: address });
  if (!success) return json({ error: 'slow down' }, 429);

  const answer = await readAnswer(request);
  if (!answer) return json({ error: 'bad answer' }, 400);

  try {
    return json(await saveAnswer(answer, env.DB, ctx));
  } catch (error) {
    console.error(
      JSON.stringify({
        message: 'answer not saved',
        question: answer.question,
        error: error instanceof Error ? error.message : String(error),
      }),
    );
    return json({ error: 'try again' }, 503); // the game keeps the answer and sends it again later
  }
}

/** Checks everything that comes from outside. Gives null when something is wrong. */
async function readAnswer(request) {
  const body = await request.json().catch(() => null);
  const { question, value, player } = body ?? {};

  const isGood =
    QUESTION_IDS.has(question) &&
    Number.isInteger(value) &&
    value >= 0 &&
    value <= 1000 &&
    typeof player === 'string' &&
    /^[\w-]{22}$/.test(player);
  return isGood ? { question, value, player } : null;
}
