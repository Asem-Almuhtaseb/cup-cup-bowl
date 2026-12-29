import { describe, expect, it } from 'vitest';
import {
  fallingPlanks,
  makeCrowd,
  normality,
  otherPeople,
  percentBelow,
  plankOf,
  PLANKS,
  scoreOf,
  staysUp,
} from '../../public/game/score.js';

const question = { id: 'test', expected: 0.5, spread: 0.1 };

/** What the server would send when these people (0 to 1000) had answered. */
function savedFrom(values) {
  const histogram = Array(101).fill(0);
  for (const value of values) histogram[Math.round(value / 10)]++;
  return {
    players: values.length,
    sum: values.reduce((sum, value) => sum + value, 0),
    sumOfSquares: values.reduce((sum, value) => sum + value * value, 0),
    histogram,
  };
}

const steps = Array.from({ length: 101 }, (_, i) => i / 100);

describe('makeCrowd', () => {
  it('starts with 30 starter answers around the expected answer', () => {
    const crowd = makeCrowd(question);
    expect(crowd).toMatchObject({ players: 0, total: 30 });
    expect(crowd.starters).toHaveLength(30);
    expect(crowd.average).toBeGreaterThan(0.4);
    expect(crowd.average).toBeLessThan(0.6);
  });

  it('gives the same starter answers every time', () => {
    expect(makeCrowd(question)).toEqual(makeCrowd(question));
    expect(makeCrowd({ ...question, id: 'other' }).starters).not.toEqual(
      makeCrowd(question).starters,
    );
  });

  it('takes one starter answer away for each real player', () => {
    const crowd = makeCrowd(question, savedFrom([300, 310, 320]));
    expect(crowd).toMatchObject({ players: 3, total: 30 });
    expect(crowd.starters).toHaveLength(27);
  });

  it('uses only real answers from 30 players on', () => {
    const values = Array.from({ length: 40 }, (_, i) => 200 + i * 10);
    const crowd = makeCrowd(question, savedFrom(values));
    expect(crowd.starters).toHaveLength(0);
    expect(crowd.total).toBe(40);
    expect(crowd.average).toBeCloseTo(0.395, 10);
  });

  it('still works when everybody answers the same', () => {
    const crowd = makeCrowd(question, savedFrom(Array(50).fill(500)));
    expect(crowd.spread).toBe(0.04); // never 0, so nobody divides by zero
    expect(scoreOf(crowd, 0.5)).toBe(100);
  });
});

describe('the score', () => {
  const crowd = makeCrowd(question);

  it('is 100 on the average and gets lower on both sides', () => {
    expect(normality(crowd, crowd.average)).toBe(100);
    const left = steps.filter((answer) => answer < crowd.average);
    const right = steps.filter((answer) => answer > crowd.average);
    for (const side of [left.reverse(), right]) {
      const scores = side.map((answer) => normality(crowd, answer));
      expect(scores).toEqual([...scores].sort((a, b) => b - a));
    }
  });

  it('always fits what you see: 50 or more when you still stand', () => {
    for (const expected of [0.1, 0.3, 0.5, 0.7, 0.9]) {
      const someCrowd = makeCrowd({ id: `crowd ${expected}`, expected, spread: 0.12 });
      for (const answer of steps) {
        const score = scoreOf(someCrowd, answer);
        expect(score).toBeGreaterThanOrEqual(0);
        expect(score).toBeLessThanOrEqual(100);
        expect(score >= 50).toBe(staysUp(someCrowd, answer));
      }
    }
  });
});

describe('the floor', () => {
  const crowd = makeCrowd(question);

  it('lets the planks fall that are furthest from the average', () => {
    const { order, count } = fallingPlanks(crowd);
    expect(order).toHaveLength(PLANKS);
    expect(count).toBeGreaterThan(0);
    expect(count).toBeLessThan(PLANKS);
    for (const answer of steps)
      expect(order.indexOf(plankOf(answer)) < count).toBe(!staysUp(crowd, answer));
  });

  it('has a plank for every answer', () => {
    expect(plankOf(0)).toBe(0);
    expect(plankOf(1)).toBe(PLANKS - 1);
  });

  it('shows everybody except you while the crowd is small', () => {
    const answers = [300, 310, 320];
    const small = makeCrowd(question, savedFrom(answers));
    const others = otherPeople(small, 0.31);
    expect(others).toHaveLength(29);
    expect(others.filter((person) => !person.isStarter)).toHaveLength(2);
  });

  it('shows 99 other people when there are thousands', () => {
    const values = Array.from({ length: 5000 }, (_, i) => 300 + (i % 400));
    const others = otherPeople(makeCrowd(question, savedFrom(values)), 0.5);
    expect(others).toHaveLength(99);
    expect(others.some((person) => person.isStarter)).toBe(false);
  });
});

describe('percentBelow', () => {
  const crowds = Array.from({ length: 10 }, (_, i) => makeCrowd({ ...question, id: `q${i}` }));

  it('is high for a normal player and low for a weird one', () => {
    expect(percentBelow(crowds, 1000)).toBeGreaterThan(90);
    expect(percentBelow(crowds, 300)).toBeLessThan(10);
  });

  it('never says 0% or 100%', () => {
    expect(percentBelow(crowds, 0)).toBe(1);
    expect(percentBelow(crowds, 5000)).toBe(99);
  });
});
