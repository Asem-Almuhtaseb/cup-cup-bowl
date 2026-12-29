// Small maths helpers. Nothing here touches the page.

/** Keeps a value between `low` and `high`. */
export const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

/** A value on the way from `from` (t = 0) to `to` (t = 1). */
export const lerp = (from, to, t) => from + (to - from) * t;

/** 0 before `start`, 1 after `end`, and a soft curve in between. */
export function smoothStep(start, end, value) {
  const t = clamp((value - start) / (end - start));
  return t * t * (3 - 2 * t);
}

/** Random numbers from 0 to 1 that are the same every time for the same seed (mulberry32). */
export function seededRandom(seed) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A random number around 0. Most are small, a few are big (a bell curve). */
export const bellCurve = (random) =>
  Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(6.2832 * random());

/** Rounds to two digits: 1234 becomes 1200. */
export function twoDigits(value) {
  const step = 10 ** (Math.floor(Math.log10(value)) - 1);
  return Math.round(value / step) * step;
}

/** 45000 becomes "45,000" and 2300000 becomes "2.3M". */
export const shortNumber = (value) =>
  value < 1e6
    ? Math.round(twoDigits(value)).toLocaleString('en')
    : `${Number((twoDigits(value) / 1e6).toFixed(1))}M`;
