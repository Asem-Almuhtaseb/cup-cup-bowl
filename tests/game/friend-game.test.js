import { describe, expect, it } from 'vitest';
import {
  friendPoints,
  makeLinkPath,
  mostUnusual,
  readLinkPath,
  totalPoints,
} from '../../public/game/friend-game.js';

describe('a friend link', () => {
  const answers = [0, 0.123, 0.5, 0.777, 1, 0.31, 0.42, 0.53, 0.64, 0.75];

  it('can be read again', () => {
    const picks = [0, 1, 4, 7, 9];
    const path = makeLinkPath(3, answers, picks);
    expect(path).toMatch(/^\/f\/[0-9a-z]{17}$/);
    expect(readLinkPath(path)).toEqual({
      code: path.slice(3),
      day: 3,
      picks,
      truth: [0, 0.123, 1, 0.53, 0.75],
    });
  });

  it('works for every answer', () => {
    for (let value = 0; value <= 1000; value++) {
      const path = makeLinkPath(0, Array(10).fill(value / 1000), [0, 1, 2, 3, 4]);
      expect(readLinkPath(path).truth).toEqual(Array(5).fill(value / 1000));
    }
  });

  it('uses the number of the question file, because the days start again after the last one', () => {
    expect(makeLinkPath(13, answers, [0, 1, 2, 3, 4])).toBe(
      makeLinkPath(3, answers, [0, 1, 2, 3, 4]),
    );
  });

  it.each([
    ['the first page', '/'],
    ['a link that is too short', '/f/001dw2dw'],
    ['a link that is too long', '/f/001dw2dw4dw6dw8dw00'],
    ['a day that does not exist', '/f/zz1dw2dw4dw6dw8dw'],
    ['a question that does not exist', '/f/00zdw2dw4dw6dw8dw'],
    ['an answer over 1000', '/f/001zz2dw4dw6dw8dw'],
    ['the same question twice', '/f/001dw1dw4dw6dw8dw'],
    ['capital letters', '/f/001DW2DW4DW6DW8DW'],
  ])('gives nothing for %s', (_, path) => {
    expect(readLinkPath(path)).toBeNull();
  });
});

it('asks about the five answers that say the most about you', () => {
  const crowds = Array(10).fill({ average: 0.5, spread: 0.1 });
  const answers = [0.5, 0.9, 0.5, 0.1, 0.52, 0.8, 0.48, 0.7, 0.35, 0.5];
  expect(mostUnusual(answers, crowds)).toEqual([1, 3, 5, 7, 8]);
});

it('gives 20 points for a perfect guess and none for a very wrong one', () => {
  const question = { spread: 0.12 };
  expect(friendPoints(question, 0.4, 0.4)).toBe(20);
  expect(friendPoints(question, 0.5, 0.4)).toBeLessThan(20);
  expect(friendPoints(question, 1, 0.2)).toBe(0);

  const friend = { questions: Array(5).fill(question), truth: Array(5).fill(0.4) };
  expect(totalPoints({ ...friend, answers: Array(5).fill(0.4) })).toBe(100);
  expect(totalPoints({ ...friend, answers: [] })).toBe(0);
});
