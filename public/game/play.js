// The screens before and during a game: the first screen, the questions, and what happens after each answer.

import pictures from '../pictures/day-1.js';
import { INK } from '../pictures/kit.js';
import { sendAnswer, sendLater, sendWaiting } from './api.js';
import { QUESTIONS_A_DAY } from './days.js';
import { climbingScore, startFall } from './fall.js';
import { friendPoints, FRIEND_QUESTIONS, POINTS_A_QUESTION, totalPoints } from './friend-game.js';
import { clamp } from './numbers.js';
import { makeCrowd, middleOfPlank, scoreOf, staysUp } from './score.js';
import {
  addText,
  calm,
  changeText,
  drawLine,
  find,
  fitPicture,
  layout,
  moveFriendLine,
  NUMBER,
  page,
  placeFriendTag,
  placeTag,
  setColors,
  setNumber,
  setPicture,
  setText,
  showLabel,
  showView,
  updateLayout,
  xOf,
} from './screen.js';
import { currentAnswers, currentQuestion, currentQuestions, state } from './state.js';
import { storage } from './storage.js';

export const plays = storage.get('plays') ?? {}; // day number: your answers on that day
export const crowdsSeen = storage.get('crowds') ?? {}; // question: everybody's answers when you answered
export const friendGuesses = storage.get('guesses') ?? {}; // friend link: your guesses

export const points = (number) => `${number}\u00a0${number === 1 ? 'point' : 'points'}`;
const vibrate = (pattern) => navigator.vibrate?.(pattern);

function setButton(words, enabled = true) {
  page.button.textContent = words;
  page.button.disabled = !enabled;
}

// ---------- The first screens ----------

const WELCOME = find('.half .text').innerHTML; // the words that are in index.html
const CUP_COLORS = ['#fff1dc', '#d4351e', INK, '#fff'];

export function showHome() {
  const done = state.answers.length;
  showView('home');
  setColors(CUP_COLORS);
  setPicture(pictures.vessel);
  setText(WELCOME, 'cup', 'bowl');
  page.yourTag.hidden = true;
  page.knob.classList.remove('waiting');
  setButton(done ? `Continue, ${done} of ${QUESTIONS_A_DAY} done` : "Play today's ten");
  updateLayout();
}

export function showFriendStart() {
  const { samePhone, answers } = state.friend;
  showView('friend-start');
  setColors(['#cfebdd', '#2454bd', INK, '#fff']);
  setPicture(pictures.vessel);
  setText(
    samePhone
      ? `<h1>Give the phone to your friend</h1>
         <p>You stopped the line on 5 pictures. Your friend guesses where. A closer guess gets more points.</p>`
      : `<h1>Guess your friend</h1>
         <p>Your friend stopped the line on 5 pictures. Guess where. A closer guess gets more points.</p>`,
    'you',
    'friend',
  );
  page.yourTag.hidden = true;
  setButton(answers.length ? 'Continue' : 'Start guessing');
  updateLayout();
}

// ---------- A question ----------

/** The small marks at the top: one for each question, full when you are still up. */
function progressMarks() {
  const answers = currentAnswers();
  const marks = currentQuestions().map((_, i) => {
    if (i >= answers.length) return '<i></i>';
    const up = state.friend || staysUp(state.crowds[i], answers[i]);
    return `<i class="${up ? 'up' : 'fell'}"></i>`;
  });
  return `<span class="marks">${marks.join('')}</span>`;
}

function resultSoFar() {
  if (!state.index) return '';
  if (state.friend) return points(totalPoints(state.friend));
  const scores = state.answers.map((answer, i) => scoreOf(state.crowds[i], answer));
  return `${Math.round(scores.reduce((a, b) => a + b, 0) / state.index)}% normal`;
}

let previewStart = 0; // when the line started to move by itself; 0 when it does not

export function askQuestion() {
  const question = currentQuestion();
  showView('play');
  setColors(question.colors);
  setPicture(question.picture);
  state.fall = null;
  state.touched = false;
  state.line = state.target = 0;

  setText(
    `<div class="top">
       ${progressMarks()}<span>${state.index + 1} of ${currentQuestions().length}</span>
       <span class="so-far">${resultSoFar()}</span>
     </div>
     <h1>${question.question}</h1>${question.label ? NUMBER : ''}`,
    question.from,
    question.to,
  );
  page.yourTag.textContent = state.friend ? 'Your friend' : 'You';
  page.yourTag.hidden = !state.friend;
  page.slider.value = 0;
  page.slider.setAttribute('aria-label', `Drag from ${question.from} to ${question.to}`);
  page.knob.classList.remove('waiting');
  setButton('Drag the line', false);
  showLabel(0);
  updateLayout();

  // First the line goes once to the right and back, so you see the whole change.
  previewStart = calm ? 0 : performance.now() + 250;
  if (calm) waitForDrag();
}

function waitForDrag() {
  page.knob.classList.add('waiting');
  page.yourTag.hidden = false;
  page.yourTag.textContent = state.friend ? 'Where did they stop?' : 'Drag me';
}

/** The finger, the mouse or the keyboard moves the line. */
export function moveLine(answer) {
  if (state.sending) return;
  previewStart = 0;
  state.target = clamp(answer);
  page.slider.value = Math.round(state.target * 1000);
  if (state.touched) return;

  state.touched = true;
  page.knob.classList.remove('waiting');
  page.yourTag.textContent = state.friend ? 'Your friend' : 'You';
  page.yourTag.hidden = !state.friend;
  setButton(state.friend ? 'My friend stopped here' : currentQuestion().button);
}

/** The button under the picture: this is my answer. */
export function lockAnswer() {
  const thousandths = Math.round(state.target * 1000);
  const answer = thousandths / 1000;
  state.line = state.target = answer;
  vibrate(12);
  if (state.friend) lockGuess(answer);
  else lockDailyAnswer(answer, thousandths);
}

// ---------- After an answer in the daily game ----------

async function lockDailyAnswer(answer, thousandths) {
  const { index } = state;
  const question = currentQuestion();
  state.answers[index] = answer;
  plays[state.day] = state.answers;
  storage.set('plays', plays);

  state.sending = true;
  state.fall = null;
  showView('reveal');
  page.yourTag.hidden = false;
  page.button.style.visibility = 'hidden';
  if (!question.label) addText(NUMBER);
  setNumber('…', '');
  fitPicture();

  const saved = await sendAnswer(question.id, thousandths);
  state.sending = false;
  if (saved?.players) {
    crowdsSeen[question.id] = saved;
    storage.set('crowds', crowdsSeen);
    sendWaiting();
  } else if (saved === null) {
    sendLater(question.id, thousandths);
  }

  const crowd = makeCrowd(question, crowdsSeen[question.id]);
  state.crowds[index] = crowd;
  changeText('.top', whoIsPlaying(crowd, saved === null));
  startFall(crowd, answer, scoreOf(crowd, answer));
  shownScore = -1;
}

function whoIsPlaying({ players, starters }, offline) {
  if (offline) return 'No connection, so starter answers only';
  if (starters.length)
    return `${players > 1 ? `${players} players` : 'You'} + ${starters.length} starter answers`;
  if (players > 100)
    return `${players.toLocaleString('en')} players, about ${Math.round(players / 100)} for each person here`;
  return `${players} players`;
}

let shownScore = -1;

/** One step of the falling floor. `gap` is the time since the last step. */
function runFall(gap) {
  const { fall } = state;
  if (!fall) return;
  fall.clock += gap * fall.speed;
  if (fall.done) return;

  const score = climbingScore();
  if (score !== shownScore) {
    shownScore = score;
    setNumber(`${score}%`, 'normal');
  }
  if (fall.clock > fall.end + (fall.youStay ? 700 : 420)) finishFall();
}

function finishFall() {
  const { fall, index } = state;
  const question = currentQuestion();
  fall.done = true;
  setColors(question.colorsAfter ?? question.colors);
  changeText('h1', verdict(fall));
  setNumber(`${fall.score}%`, 'normal');
  addText(`<p>${question.fact}</p>`);
  setButton(index < QUESTIONS_A_DAY - 1 ? 'Next' : 'See my score');
  page.button.style.visibility = '';
  fitPicture();
  vibrate(fall.youStay ? [15, 60, 15] : 80);
}

function verdict({ youStay, score, yourPlank, average }) {
  if (!youStay) return `You fell. Too ${middleOfPlank(yourPlank) < average ? 'early' : 'late'}.`;
  if (score > 96) return 'Right in the middle!';
  if (score < 60) return 'That was close!';
  const inARow = questionsUpInARow();
  return inARow > 2 ? `Still up! ${inARow} in a row.` : "You're still up!";
}

function questionsUpInARow() {
  let count = 0;
  for (let i = state.index; i >= 0 && staysUp(state.crowds[i], state.answers[i]); i--) count++;
  return count;
}

// ---------- After a guess in the friend game ----------

let guessTime = 0;
let guessPoints = 0;

function lockGuess(guess) {
  const { friend, index } = state;
  const question = currentQuestion();
  const truth = friend.truth[index];
  friend.answers[index] = guess;
  if (!friend.samePhone) {
    friendGuesses[friend.code] = friend.answers;
    storage.set('guesses', friendGuesses);
  }
  guessPoints = friendPoints(question, guess, truth);

  showView('reveal');
  setColors(question.colorsAfter ?? question.colors);
  setText(
    `<div class="top">${progressMarks()}<span>${index + 1} of ${FRIEND_QUESTIONS}</span></div>
     <div class="number"><b>${calm ? guessPoints : 0}</b><small>of ${POINTS_A_QUESTION} points</small></div>
     <p class="verdict">${friendVerdict(guessPoints)}</p>`,
    question.from,
    question.to,
  );
  const value = (answer) => (question.label ? `, ${question.label(answer)}` : '');
  page.yourTag.textContent = `Your guess${value(guess)}`;
  page.friendTag.textContent =
    friend.samePhone && question.label ? `Friend${value(truth)}` : `Your friend${value(truth)}`;
  setButton(index < FRIEND_QUESTIONS - 1 ? 'Next' : 'See my score');
  fitPicture(46);
  placeFriendTag();
  setPicture(question.picture); // draw again, the words at the sides have more room now
  guessTime = performance.now();
}

function friendVerdict(score) {
  if (score > 18) return 'You know your friend!';
  if (score > 13) return 'Very close.';
  return score > 6 ? 'Not bad.' : 'Far away.';
}

function runFriendScreen(now) {
  const x = xOf(state.line);
  if (!page.yourTag.hidden) placeTag(page.yourTag, x, layout.height - layout.wordsBottom - 96);
  if (state.view !== 'reveal') return;

  if (!calm && now - guessTime < 1200) {
    const progress = 1 - (1 - clamp((now - guessTime - 150) / 750)) ** 3;
    changeText('.number b', Math.round(guessPoints * progress));
  }
  const friendX = xOf(state.friend.truth[state.index]);
  moveFriendLine(friendX, friendX < x ? '--left-ink' : '--right-ink');
}

// ---------- Movement ----------

/** Where the line is now. */
function moveTheLine(now) {
  const { view, line, target } = state;
  if (view === 'home' || view === 'friend-start') {
    state.line = calm ? 0.35 : 0.5 - 0.42 * Math.cos(now / 1500);
  } else if (view === 'play' && previewStart) {
    const progress = clamp((now - previewStart) / 1700);
    state.line = Math.sin(progress * Math.PI) ** 1.25 * 0.98;
    if (progress === 1) {
      previewStart = 0;
      state.line = state.target = 0;
      waitForDrag();
    }
  } else if (calm || Math.abs(target - line) < 0.0006) {
    state.line = target;
  } else {
    state.line += (target - line) * 0.34; // glide
  }
}

/** One frame of every screen, except the last one. */
export function runScreen(now, gap) {
  moveTheLine(now);
  drawLine();
  if (state.friend) runFriendScreen(now);
  else if (state.view === 'reveal') runFall(gap);
}
