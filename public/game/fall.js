// What happens after you stop the line in the daily game: the planks far from the average fall,
// one after the other, and the people on them fall too. This file decides who falls and when.
// floor.js draws it.

import { clamp, lerp, seededRandom } from './numbers.js';
import { fallingPlanks, otherPeople, plankOf, PLANKS, plankScore } from './score.js';
import { calm, layout, MARGIN, xOf } from './screen.js';
import { state } from './state.js';

const NEVER = 1e9;
const REAL_PEOPLE = ['#ffb400', '#ff5fa2', '#2f9bf0', '#25b36b', '#ff6a2b', '#9a5cf0'];
const STARTERS = ['#ffe08a', '#ffc2dc', '#b4def8', '#bfeccf', '#ffc7a6', '#dcc8f8']; // pale

export const plankWidth = () => (layout.width * (1 - 2 * MARGIN)) / PLANKS;
export const plankX = (plank) => xOf(0) + (plank + 0.5) * plankWidth();

/** How far a person reaches below the feet when turned this much. */
export const lyingDepth = (turn) => 4.6 - 13 * Math.min(0.1, Math.cos(turn));

/**
 * Prepares the whole fall and puts it in state.fall. All times are in milliseconds.
 * The random numbers are fixed by the day and the question.
 */
export function startFall(crowd, answer, score) {
  const random = seededRandom(state.index * 31 + state.day + 5);
  const { order, count } = fallingPlanks(crowd);
  const yourPlank = plankOf(answer);

  // The least normal planks fall first. The last ones take their time.
  const fallsAt = Array(PLANKS).fill(NEVER);
  let time = 260;
  order.slice(0, count).forEach((plank, i) => {
    fallsAt[plank] = time;
    time += 14 + 200 * (i / count) ** 4;
  });

  const people = otherPeople(crowd, answer).map(({ plank, isStarter }, i) => ({
    plank,
    color: (isStarter ? STARTERS : REAL_PEOPLE)[i % REAL_PEOPLE.length],
  }));
  people.push({ plank: yourPlank, isYou: true });
  people.sort((a, b) => fallsAt[a.plank] - fallsAt[b.plank]);
  placePeople(people, answer, random);

  state.fall = {
    people,
    order,
    count,
    fallsAt,
    score,
    average: crowd.average,
    yourPlank,
    youStay: fallsAt[yourPlank] === NEVER,
    lastPlank: order[count], // it shakes, but it stays
    end: time + 620, // when it is clear who stays
    clock: calm ? 1e6 : 0,
    speed: 1, // 5 after a tap
    done: false,
  };
}

/** Decides where everybody stands, and where they will lie at the bottom. */
function placePeople(people, answer, random) {
  const { width, height, footer, scale } = layout;
  const ground = height - footer - 2;
  const pile = {}; // how many people already lie in each place

  people.forEach((person, i) => {
    person.x = person.isYou ? xOf(answer) : plankX(person.plank) + ((random() - 0.5) * width) / 60;
    person.turn = (random() < 0.5 ? -1 : 1) * (1.3 + random() * 0.5);
    person.drift = clamp((random() - 0.5) * 80 * scale, 14 - person.x, width - 14 - person.x);
    person.jumpDelay = (i * 7) % 170;

    const place = Math.round((person.x + person.drift) / (15 * scale));
    pile[place] = (pile[place] || 0) + 1;
    const depth = lyingDepth(person.turn);
    person.lieY = person.isYou
      ? ground - depth * 1.8 * scale
      : ground - (depth + ((pile[place] - 1) % 4) * 5) * scale;
  });
}

export const hasFallen = (person) => state.fall.fallsAt[person.plank] !== NEVER;

/** The score on the screen: it climbs to 50 with the falling floor, and then on to your own score. */
export function climbingScore() {
  const { clock, end, score, youStay, fallsAt, yourPlank, order, count } = state.fall;
  if (!youStay && clock >= fallsAt[yourPlank]) return score;
  if (clock >= end) {
    const progress = 1 - (1 - clamp((clock - end) / 600)) ** 3;
    return Math.round(lerp(50, score, progress));
  }
  const fallen = order.slice(0, count).filter((plank) => fallsAt[plank] <= clock);
  const reached = fallen.length ? plankScore(state.crowds[state.index], fallen.at(-1)) : 0;
  return Math.min(Math.round(reached), youStay ? 50 : score);
}

/** After a change of the window size everybody moves along with the floor. */
export function moveFall(oldWidth, oldGround) {
  for (const person of state.fall.people) {
    person.x *= layout.width / oldWidth;
    person.lieY += layout.height - layout.footer - oldGround;
  }
}
