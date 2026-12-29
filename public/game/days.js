// Every day has its own ten questions. Day 0 is 29 December 2026.

export const DAYS = 10; // files in the questions folder; after the last one the list starts again
export const QUESTIONS_A_DAY = 10;

const FIRST_DAY = Date.UTC(2026, 11, 29);
const ONE_DAY = 24 * 60 * 60 * 1000;

/** The number of a day, counted with the calendar of the player's own phone. */
export function dayNumber(date) {
  const midnight = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.max(0, Math.round((midnight - FIRST_DAY) / ONE_DAY));
}

/** The ten questions of a day. Only the file of that day is downloaded. */
export async function loadQuestions(day) {
  const number = (day % DAYS) + 1;
  const file = await import(`../questions/day-${number}.js`);
  return file.default;
}
