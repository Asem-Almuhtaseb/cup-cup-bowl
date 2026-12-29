// How normal is an answer? This file is only maths, so it is easy to test.
// Answers go from 0 (the line is on the left) to 1 (on the right).

import { bellCurve, clamp, seededRandom } from './numbers.js';

/** Until this many people have answered a question, starter answers fill the gap. */
export const ENOUGH_PEOPLE = 30;

/** The floor is made of this many planks. Each one covers 2% of the line. */
export const PLANKS = 50;

/** Below this score the plank falls. */
const SAFE = 50;

/** At most this many other people stand on the floor. */
const MOST_PEOPLE = 99;

const STEPS = 101; // the histogram counts the answers per 1%: 0.00, 0.01, ... 1.00

/** Turns a name into a number, so every question has its own fixed random numbers. */
const seedOf = (name) =>
  [...name].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) | 0, 7);

/**
 * Everybody's answers to one question.
 *
 * `saved` comes from the server: { players, sum, sumOfSquares, histogram }, with answers from 0 to 1000.
 * With fewer than 30 players, starter answers are added. They are spread around `question.expected`,
 * and they are the same on every phone because their random numbers are fixed.
 */
export function makeCrowd(question, saved) {
  const players = saved?.players ?? 0;
  const histogram = saved ? [...saved.histogram] : Array(STEPS).fill(0);
  let sum = (saved?.sum ?? 0) / 1000;
  let sumOfSquares = (saved?.sumOfSquares ?? 0) / 1_000_000;

  const random = seededRandom(seedOf(question.id));
  const starters = [];
  for (let i = 0; i < ENOUGH_PEOPLE; i++) {
    // 1.3: the first real players stood that much further apart than the guess in the question file.
    const answer = clamp(question.expected + bellCurve(random) * question.spread * 1.3, 0.02, 0.98);
    if (i >= ENOUGH_PEOPLE - players) continue;
    starters.push(answer);
    histogram[Math.round(answer * 100)]++;
    sum += answer;
    sumOfSquares += answer * answer;
  }

  const total = players + starters.length;
  const average = sum / total;
  const variance = Math.max(0, sumOfSquares / total - average * average);
  return {
    players,
    starters,
    total,
    histogram,
    average,
    spread: Math.max(0.04, Math.sqrt(variance)), // how far apart people are (standard deviation)
  };
}

/** 100 on the average, and less the further away: a bell curve. */
export const normality = (crowd, answer) =>
  100 * Math.exp(-(((answer - crowd.average) / (1.3 * crowd.spread)) ** 2) / 2);

export const plankOf = (answer) => Math.min(PLANKS - 1, Math.round(answer * 100) >> 1);
export const middleOfPlank = (plank) => (2 * plank + 0.5) / 100;
export const plankScore = (crowd, plank) => normality(crowd, middleOfPlank(plank));

/** All planks, the least normal first, and how many of them fall. */
export function fallingPlanks(crowd) {
  const order = [...Array(PLANKS).keys()].sort(
    (a, b) => plankScore(crowd, a) - plankScore(crowd, b) || a - b,
  );
  return { order, count: order.filter((plank) => plankScore(crowd, plank) < SAFE).length };
}

export const staysUp = (crowd, answer) => plankScore(crowd, plankOf(answer)) >= SAFE;

/** Your score, from 0 to 100. It always fits what you see: whoever still stands has 50 or more. */
export function scoreOf(crowd, answer) {
  const score = Math.round(normality(crowd, answer));
  return staysUp(crowd, answer) ? Math.max(SAFE, score) : Math.min(SAFE - 1, score);
}

/** The other people on the floor, at most 99. A big crowd is made smaller, but keeps its form. */
export function otherPeople(crowd, answer) {
  const histogram = [...crowd.histogram];
  const startersLeft = Array(STEPS).fill(0);
  for (const starter of crowd.starters) startersLeft[Math.round(starter * 100)]++;

  // Your own answer is already in the saved ones. You are drawn separately.
  const yours = Math.round(answer * 100);
  if (crowd.players && histogram[yours] > startersLeft[yours]) histogram[yours]--;

  const total = histogram.reduce((sum, count) => sum + count, 0);
  const share = Math.min(1, MOST_PEOPLE / total);
  const people = [];
  let soFar = 0;
  histogram.forEach((count, step) => {
    soFar += count * share;
    for (let i = 0; people.length < Math.round(soFar); i++)
      people.push({ plank: plankOf(step / 100), isStarter: i < startersLeft[step] });
  });
  return people;
}

/**
 * About how many percent of the people have a lower total than `sum`.
 * Nobody's total is saved, so it is worked out from how the answers to each question are spread.
 */
export function percentBelow(crowds, sum) {
  let mean = 0;
  let variance = 0;
  for (const crowd of crowds) {
    let scores = 0;
    let squares = 0;
    crowd.histogram.forEach((count, step) => {
      if (!count) return;
      const score = scoreOf(crowd, step / 100);
      scores += count * score;
      squares += count * score * score;
    });
    const average = scores / crowd.total;
    mean += average;
    variance += squares / crowd.total - average * average;
  }
  const distance = (sum - mean) / Math.sqrt(variance || 1);
  return clamp(Math.round(100 / (1 + Math.exp(-1.7 * distance))), 1, 99);
}
