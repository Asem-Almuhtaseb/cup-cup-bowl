import { expect, it } from 'vitest';
import { dayNumber, DAYS, loadQuestions } from '../../public/game/days.js';

it('counts the days from 29 December 2026', () => {
  expect(dayNumber(new Date(2026, 11, 29, 0, 0))).toBe(0);
  expect(dayNumber(new Date(2026, 11, 29, 23, 59))).toBe(0);
  expect(dayNumber(new Date(2026, 11, 30, 0, 0))).toBe(1);
  expect(dayNumber(new Date(2027, 11, 29, 12, 0))).toBe(365);
});

it('is never less than 0, also when the clock of the phone is wrong', () => {
  expect(dayNumber(new Date(2020, 0, 1))).toBe(0);
});

it('starts again after the last file', async () => {
  expect(await loadQuestions(DAYS)).toBe(await loadQuestions(0));
  expect(await loadQuestions(1)).not.toBe(await loadQuestions(0));
});
