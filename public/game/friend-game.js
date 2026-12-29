// The friend game: you guess where a friend stopped the line on five pictures.
// The five answers are inside the link itself, so the server has nothing to save.
//
//   /f/0a5dw6b1...
//      0a    the day file (2 characters)
//        5dw   question 5, answer dw: 500 of 1000 (1 + 2 characters, five times)
//
// All numbers are in base 36 (0-9 and a-z), so the link stays short.

import { DAYS, QUESTIONS_A_DAY } from './days.js';

export const FRIEND_QUESTIONS = 5;
export const POINTS_A_QUESTION = 20;

const twoCharacters = (number) => number.toString(36).padStart(2, '0');

/** The five questions where you were furthest from everybody: they say the most about you. */
export const mostUnusual = (answers, crowds) =>
  answers
    .map((answer, index) => {
      const { average, spread } = crowds[index];
      return { index, distance: Math.abs(answer - average) / spread };
    })
    .sort((a, b) => b.distance - a.distance)
    .slice(0, FRIEND_QUESTIONS)
    .map((item) => item.index)
    .sort((a, b) => a - b);

export const makeLinkPath = (day, answers, picks) =>
  `/f/${twoCharacters(day % DAYS)}${picks
    .map((index) => index.toString(36) + twoCharacters(Math.round(answers[index] * 1000)))
    .join('')}`;

/** Reads a friend link. Gives null when the link is broken. */
export function readLinkPath(path) {
  const match = /^\/f\/([0-9a-z]{2})((?:[0-9a-z]{3}){5})\/?$/.exec(path);
  if (!match) return null;

  const day = parseInt(match[1], 36);
  const picks = [];
  const truth = [];
  for (const part of match[2].match(/.{3}/g)) {
    picks.push(parseInt(part[0], 36));
    truth.push(parseInt(part.slice(1), 36) / 1000);
  }

  const works =
    day < DAYS &&
    picks.every((index) => index < QUESTIONS_A_DAY) &&
    truth.every((answer) => answer <= 1) &&
    new Set(picks).size === FRIEND_QUESTIONS;
  return works ? { code: match[1] + match[2], day, picks, truth } : null;
}

/** 20 points for a perfect guess, and fewer the further away. */
export const friendPoints = (question, guess, truth) =>
  Math.round(
    POINTS_A_QUESTION * Math.exp(-(((guess - truth) / (question.spread * 1.15)) ** 2) / 2),
  );

/** All points so far. `friend` is state.friend. */
export const totalPoints = (friend) =>
  friend.answers.reduce(
    (sum, guess, i) => sum + friendPoints(friend.questions[i], guess, friend.truth[i]),
    0,
  );
