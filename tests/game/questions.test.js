import { describe, expect, it } from 'vitest';
import { DAYS, loadQuestions, QUESTIONS_A_DAY } from '../../public/game/days.js';
import { QUESTION_IDS } from '../../src/question-ids.js';

const days = await Promise.all(Array.from({ length: DAYS }, (_, day) => loadQuestions(day)));
const all = days.flat();
const steps = Array.from({ length: 41 }, (_, i) => i / 40);

it('has ten questions for every day', () => {
  for (const questions of days) expect(questions).toHaveLength(QUESTIONS_A_DAY);
});

it('has the same ids in the game and on the server', () => {
  expect(all.map((question) => question.id)).toEqual([...QUESTION_IDS]);
});

describe.each(all.map((question) => [question.id, question]))('%s', (_, question) => {
  it('has everything a question needs', () => {
    for (const words of ['question', 'from', 'to', 'button', 'fact'])
      expect(question[words].trim().length).toBeGreaterThan(1);
    expect(question.question).toMatch(/\?$/);
    expect(question.colors).toHaveLength(4);
    if (question.colorsAfter) expect(question.colorsAfter).toHaveLength(4);
    expect(question.expected).toBeGreaterThan(0);
    expect(question.expected).toBeLessThan(1);
    expect(question.spread).toBeGreaterThan(0);
    expect(question.spread).toBeLessThan(0.3);
  });

  it('draws a picture that changes with the line', () => {
    const pictures = steps.map(question.picture);
    for (const svg of pictures) expect(svg).not.toMatch(/NaN|undefined|null|Infinity/);
    expect(new Set(pictures).size).toBeGreaterThan(5);
  });

  it('has a good label at every place', () => {
    if (!question.label) return;
    for (const label of steps.map(question.label))
      expect(label).not.toMatch(/NaN|undefined|null|Infinity|\.\d{3}/);
  });
});
