// Starts the game and connects the buttons, the finger and the clock to the screens.

import { sendWaiting } from './api.js';
import { dayNumber, loadQuestions, QUESTIONS_A_DAY } from './days.js';
import { moveFall } from './fall.js';
import { drawFloor } from './floor.js';
import { readLinkPath } from './friend-game.js';
import {
  askQuestion,
  crowdsSeen,
  friendGuesses,
  lockAnswer,
  moveLine,
  plays,
  runScreen,
  showFriendStart,
  showHome,
} from './play.js';
import {
  friendPicks,
  invitation,
  resultText,
  runResult,
  share,
  showDailyResult,
  showFriendResult,
  todayIsDone,
  updateCountdown,
} from './result.js';
import { makeCrowd } from './score.js';
import {
  answerAt,
  find,
  fitPicture,
  layout,
  page,
  placeFriendTag,
  updateLayout,
} from './screen.js';
import { currentAnswers, currentQuestions, state } from './state.js';

// ---------- Days ----------

async function openDay(day) {
  const questions = await loadQuestions(day);
  state.day = day;
  state.questions = questions;
  state.crowds = questions.map((question) => makeCrowd(question, crowdsSeen[question.id]));
  state.answers = [...(plays[day] ?? [])];
  state.friend = null;
}

const dayHasChanged = () => dayNumber(new Date()) !== state.today;

function continueDay() {
  if (state.answers.length >= QUESTIONS_A_DAY) return showDailyResult();
  state.index = state.answers.length;
  askQuestion();
}

// ---------- The friend game ----------

async function openFriendLink(link) {
  const questions = await loadQuestions(link.day);
  state.friend = {
    code: link.code,
    samePhone: false,
    questions: link.picks.map((index) => questions[index]),
    truth: link.truth,
    answers: [...(friendGuesses[link.code] ?? [])],
  };
  if (state.friend.answers.length === link.picks.length) showFriendResult();
  else showFriendStart();
}

/** Your friend is next to you and guesses on your phone. */
function playOnSamePhone() {
  const picks = friendPicks();
  state.friend = {
    samePhone: true,
    questions: picks.map((index) => state.questions[index]),
    truth: picks.map((index) => state.answers[index]),
    answers: [],
  };
  state.index = 0;
  showFriendStart();
}

function leaveFriendGame() {
  state.friend = null;
  if (location.pathname !== '/') history.replaceState(null, '', '/');
}

// ---------- The big button ----------

function next() {
  state.index++;
  if (state.index < currentQuestions().length) askQuestion();
  else if (state.friend) showFriendResult();
  else showDailyResult();
}

let lastPress = -1000;

function pressButton() {
  const now = performance.now();
  const { button } = page;
  if (state.sending || button.disabled || button.style.visibility || now - lastPress < 350) return;
  lastPress = now;

  if (!state.questions.length) return location.reload(); // there was no connection at the start
  if (state.view === 'home' || state.view === 'friend-start') {
    state.index = currentAnswers().length;
    askQuestion();
  } else if (state.view === 'play') lockAnswer();
  else if (state.view === 'reveal') next();
}

page.button.addEventListener('click', pressButton);

// A quick tap straight after dragging does not always count as a click, so listen for the finger too.
page.button.addEventListener('pointerup', (event) => {
  const { left, right, top, bottom } = page.button.getBoundingClientRect();
  const { clientX: x, clientY: y, pointerType } = event;
  if (pointerType === 'touch' && x > left && x < right && y > top && y < bottom) pressButton();
});

// ---------- Dragging ----------

let dragging = false;
const dragTo = (event) =>
  moveLine(answerAt(event.clientX - page.game.getBoundingClientRect().left));

page.game.addEventListener('pointerdown', (event) => {
  if (event.target === page.button) return;
  if (state.view === 'reveal' && state.fall && !state.fall.done) state.fall.speed = 5; // go faster
  if (state.view !== 'play' || state.sending) return;
  dragging = true;
  page.game.setPointerCapture(event.pointerId);
  dragTo(event);
});
page.game.addEventListener('pointermove', (event) => {
  if (dragging && state.view === 'play') dragTo(event);
});
for (const name of ['pointerup', 'pointercancel'])
  page.game.addEventListener(name, () => (dragging = false));

// The slider is invisible, but it makes the game work with a keyboard and a screen reader.
page.slider.addEventListener('input', () => {
  if (state.view === 'play') moveLine(page.slider.value / 1000);
});

// ---------- The buttons on the last screen ----------

const mainButtons = find('#main-buttons');
const friendOptions = find('#friend-options');
const showFriendOptions = (show) => {
  mainButtons.hidden = show;
  friendOptions.hidden = !show;
};

find('#share').onclick = (event) => share(event.currentTarget, resultText());
find('#send-link').onclick = (event) => share(event.currentTarget, invitation());
find('#same-phone').onclick = playOnSamePhone;
find('#back').onclick = () => showFriendOptions(false);

find('#friend-button').onclick = (event) => {
  if (!state.friend) {
    showFriendOptions(true);
  } else if (state.friend.samePhone) {
    leaveFriendGame();
    playOnSamePhone();
  } else if (todayIsDone()) {
    share(event.currentTarget, invitation());
  } else {
    leaveFriendGame();
    showHome();
  }
};

find('#more-button').onclick = async () => {
  if (state.friend) {
    leaveFriendGame();
    showDailyResult();
    return;
  }
  if (dayHasChanged()) return location.reload();
  try {
    await openDay(state.day === state.today ? state.today - 1 : state.today);
  } catch {
    return location.reload();
  }
  continueDay();
};

// ---------- Time, connection and window size ----------

let lastFrame = 0;

function everyFrame(now) {
  requestAnimationFrame(everyFrame);
  const gap = Math.min(60, now - lastFrame);
  lastFrame = now;
  if (state.view !== 'end') {
    runScreen(now, gap);
    drawFloor(now);
  } else if (!state.friend) runResult(now);
}

setInterval(updateCountdown, 20_000);
addEventListener('online', sendWaiting);

document.addEventListener('visibilitychange', () => {
  const canReload = state.view === 'home' || state.view === 'end';
  if (!document.hidden && !state.friend && canReload && dayHasChanged()) location.reload();
});

let lastWidth = innerWidth;

addEventListener('resize', () => {
  const widthChanged = innerWidth !== lastWidth;
  lastWidth = innerWidth;

  if (state.view === 'end') {
    // On phones only the address bar changes the height. That needs no new drawing.
    if (widthChanged) state.friend ? showFriendResult() : showDailyResult(true);
    return;
  }

  const { fall, view, friend } = state;
  const oldWidth = layout.width;
  const oldGround = layout.height - layout.footer;
  if (fall && !fall.done && widthChanged) fall.clock = fall.end + 421; // turned: skip to the end
  updateLayout();
  if (fall) moveFall(oldWidth, oldGround);
  if (view === 'reveal') {
    if (friend) placeFriendTag();
    fitPicture(friend ? 46 : 8);
  }
});

// ---------- Start ----------

async function start() {
  showHome();
  page.button.disabled = true;
  page.button.textContent = 'Loading…';
  requestAnimationFrame(everyFrame);

  state.today = dayNumber(new Date());
  try {
    await openDay(state.today);
    const link = readLinkPath(location.pathname);
    if (link) {
      await openFriendLink(link);
    } else {
      leaveFriendGame(); // a broken link becomes the normal address
      if (todayIsDone()) showDailyResult();
      else showHome();
    }
    sendWaiting();
  } catch (error) {
    console.error(error);
    page.button.disabled = false;
    page.button.textContent = 'No connection. Try again';
  }
}

start();

// The letters can change the sizes when they arrive.
document.fonts?.ready.then(() => {
  if (state.view === 'end') return;
  updateLayout();
  if (state.view === 'reveal') fitPicture();
});
