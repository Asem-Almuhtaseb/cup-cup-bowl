import { expect, test } from '@playwright/test';
import { Player } from './player.js';

const PLACES = [0.5, 0.4, 0.3, 0.6, 0.7, 0.2, 0.9, 0.5, 0.45, 0.1];

test('one answer with everything moving', async ({ page }) => {
  const player = new Player(page);
  await player.open();
  await expect(player.words).toContainText('How normal are you?');

  await player.tap();
  await expect(player.button).toBeDisabled(); // first move the line
  await player.answer(0.5);
  await expect(player.words).toContainText(/\d+%\s*normal/);
  await expect(player.words).toContainText(/players?|You/);
});

test.describe('without movement, because that is faster', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('a whole day, and the score is still there after a reload', async ({ page }) => {
    const player = new Player(page);
    await player.open();
    await player.tap();
    await player.answerAll(PLACES);

    const title = page.locator('#result-title');
    await expect(title).toHaveText(/^You are \d+% normal$/);
    await expect(page.locator('#comparison figure')).toHaveCount(20);
    await expect(page.locator('#countdown')).toContainText('Ten new questions in');

    await page.locator('#share').click();
    expect(await player.sharedText()).toMatch(/Cup Cup Bowl #\d+\nI'm \d+% normal today\n/);

    const score = await title.textContent();
    await page.reload();
    await expect(title).toHaveText(score);
  });

  test('a day can be stopped and continued', async ({ page }) => {
    const player = new Player(page);
    await player.open();
    await player.tap();
    await player.answerAll(PLACES.slice(0, 3));
    await page.reload();
    await expect(player.button).toHaveText('Continue, 3 of 10 done');
    await player.tap();
    await expect(player.words).toContainText('4 of 10');
  });

  test('a friend who guesses everything right gets 100 points', async ({ page, browser }) => {
    const player = new Player(page);
    await player.open();
    await player.tap();
    await player.answerAll(PLACES);
    await page.locator('#friend-button').click();
    await page.locator('#send-link').click();
    const link = (await player.sharedText()).split('\n').at(-1);
    expect(link).toMatch(/\/f\/[0-9a-z]{17}$/);

    // Reads the five answers out of the link, like a friend who knows you very well.
    const parts = link.slice(-15).match(/.{3}/g);
    const truth = parts.map((part) => parseInt(part.slice(1), 36) / 1000);

    const friendPage = await browser.newPage();
    const friend = new Player(friendPage);
    await friend.open(link);
    await expect(friend.words).toContainText('Guess your friend');
    await friend.tap();
    await friend.answerAll(truth);
    await expect(friendPage.locator('#result-title')).toHaveText(/^(9\d|100)of 100 points$/);
    await friendPage.close();
  });

  test('an answer without a connection is sent later', async ({ page }) => {
    const player = new Player(page);
    const waiting = () => page.evaluate(() => localStorage.getItem('cup-cup-bowl.waiting'));

    await player.open();
    await player.tap();
    await page.route('/api/answer', (route) => route.abort());
    await player.answer(0.5);
    await expect(player.words).toContainText('No connection, so starter answers only');
    expect(JSON.parse(await waiting())).toHaveLength(1);

    await page.unroute('/api/answer');
    await page.evaluate(() => dispatchEvent(new Event('online')));
    await expect.poll(waiting).toBe('[]');
  });

  test('works with the keyboard only', async ({ page }) => {
    const player = new Player(page);
    await player.open();
    await player.button.press('Enter');
    await expect(page.locator('#knob')).toHaveClass('waiting');
    await page.locator('#slider').focus();
    for (let i = 0; i < 40; i++) await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Tab'); // to the button
    await page.waitForTimeout(400);
    await page.keyboard.press('Enter');
    await expect(player.words).toContainText(/\d+%\s*normal/);
  });
});

test('every day has other questions', async ({ page }) => {
  const player = new Player(page);
  const questions = new Set();
  for (const day of ['2027-01-10', '2027-01-11', '2027-01-12']) {
    await page.clock.setFixedTime(new Date(`${day}T12:00:00`));
    await player.open();
    await player.tap();
    questions.add(await player.words.locator('h1').textContent());
  }
  expect(questions.size).toBe(3);
});
