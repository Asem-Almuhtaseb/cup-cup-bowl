// The last screen: your score, the list with all questions, and the buttons to share.

import { dayNumber, QUESTIONS_A_DAY } from './days.js';
import { drawResultFloors } from './floor.js';
import { friendPoints, makeLinkPath, mostUnusual, totalPoints } from './friend-game.js';
import { plays, points } from './play.js';
import { percentBelow, scoreOf, staysUp } from './score.js';
import {
  calm,
  find,
  findAll,
  narrowLongWords,
  pixelRatio,
  showView,
  splitLabel,
} from './screen.js';
import { state } from './state.js';

const parts = {
  screen: find('#end'),
  banner: find('#banner'),
  title: find('#result-title'),
  text: find('#result-text'),
  mainButtons: find('#main-buttons'),
  friendOptions: find('#friend-options'),
  share: find('#share'),
  friend: find('#friend-button'),
  more: find('#more-button'),
  countdown: find('#countdown'),
  list: find('#comparison'),
  note: find('#note'),
};

let shareText = '';

// ---------- The list ----------

/** A picture of a question at one moment, as an address that an <img> can show. */
function stillPicture(question, answer) {
  const viewBox = question.stillBox ?? '-14 -8 428 378';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="428" height="378">
    <style>text{font-family:system-ui,sans-serif}</style>${question.picture(answer)}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function listCell(question, answer) {
  const [big, small] = question.label ? splitLabel(question.label(answer)) : ['', ''];
  return `<figure>
    <img alt="" loading="lazy" src="${stillPicture(question, answer)}" style="background:${question.colors[0]}">
    <span>${big}<small>${small}</small></span>
  </figure>`;
}

function showList({ questions, left, right, leftTitle, rightTitle, note }) {
  const rows = questions.map(
    (question, i) => `<div>
      <span>${question.to}<small>${note(i)}</small></span>
      ${listCell(question, left[i])}${listCell(question, right[i])}
    </div>`,
  );
  parts.list.innerHTML = `<div class="head">
      <span></span><span>${leftTitle}</span><span>${rightTitle}</span>
    </div>${rows.join('')}`;
}

function showEnd() {
  showView('end');
  narrowLongWords(findAll('#comparison > div:not(.head) > span, #comparison figure > span'));
}

/** The words on the three buttons. Without words for the third one it is hidden. */
function showButtons(shareLabel, friendLabel, moreLabel) {
  parts.mainButtons.hidden = false;
  parts.friendOptions.hidden = true;
  parts.share.textContent = shareLabel;
  parts.friend.textContent = friendLabel;
  parts.more.textContent = moreLabel;
  parts.more.hidden = !moreLabel;
  updateCountdown();
}

// ---------- The daily game ----------

const dayIsDone = (day) => (plays[day] ?? []).length === QUESTIONS_A_DAY;
export const todayIsDone = () => dayIsDone(state.today);

/** True while at least one question still needs starter answers, see makeCrowd() in score.js. */
const usesStarters = () => state.crowds.some((crowd) => crowd.starters.length > 0);

/** `again` is true when the same result is only drawn again, for a new window size. */
export function showDailyResult(again = false) {
  const { questions, answers, crowds, day } = state;
  const scores = answers.map((answer, i) => scoreOf(crowds[i], answer));
  const stayed = answers.map((answer, i) => staysUp(crowds[i], answer));
  const sum = scores.reduce((a, b) => a + b, 0);
  const score = Math.round(sum / QUESTIONS_A_DAY);

  showList({
    questions,
    left: answers,
    right: crowds.map((crowd) => crowd.average),
    leftTitle: 'You',
    rightTitle: 'Average',
    note: (i) => `${scores[i]}% normal`,
  });
  showEnd();
  if (!again) parts.screen.scrollTop = 0;

  const best = questions[scores.indexOf(Math.max(...scores))].to;
  const worst = questions[scores.indexOf(Math.min(...scores))].to;
  parts.title.textContent = `You are ${score}% normal`;
  parts.text.textContent = `${describe(score)} ${compare(percentBelow(crowds, sum))} Most normal: “${best}”. Weirdest: “${worst}”.`;
  parts.note.textContent = `${aboutTheAnswers()} Answers are saved without your name.`;
  showBanner(stayed, again);

  shareText = [
    `Cup Cup Bowl #${day + 1}`,
    `I'm ${score}% normal today`,
    `${stayed.map((up) => (up ? '🧍' : '🕳️')).join('')}\n`,
    'How normal are you?',
    location.origin,
  ].join('\n');
  showButtons('Share my score', 'Can a friend guess you?', otherDay());
}

function describe(score) {
  if (score > 89) return 'You could be the average person.';
  if (score > 79) return 'Very normal. No surprises here.';
  if (score > 69) return 'Mostly normal, a little weird.';
  return score > 59 ? 'Half normal, half weird.' : 'Weird. We love it.';
}

function compare(percent) {
  const others = usesStarters() ? 'the answers so far' : 'players';
  return percent >= 50
    ? `More normal than about ${percent}% of ${others}.`
    : `Weirder than about ${100 - percent}% of ${others}.`;
}

function aboutTheAnswers() {
  if (usesStarters())
    return 'Not many people have played yet, so starter answers (our own guesses, shown as pale people) fill in. They go away once 30 people have answered.';
  const fewest = Math.min(...state.crowds.map((crowd) => crowd.players));
  return `Compared with ${fewest.toLocaleString('en')} real players.`;
}

/** The words on the third button: the other day that you can play, if there is one. */
function otherDay() {
  if (state.day !== state.today) return "Back to today's ten";
  const missedYesterday = state.today > 0 && !dayIsDone(state.today - 1);
  return missedYesterday ? "Play yesterday's ten" : '';
}

// ---------- The ten little floors above the score ----------

const banner = { stayed: [], start: 0, drawnSize: '' };

function showBanner(stayed, again) {
  parts.banner.className = '';
  banner.stayed = stayed;
  banner.drawnSize = '';
  const isThere = parts.banner.querySelector('canvas');
  if (again && isThere) {
    banner.start = 0; // show the end at once
    return;
  }
  parts.banner.innerHTML = '<canvas aria-hidden="true"></canvas>';
  banner.start = performance.now();
}

/** One frame of the last screen. */
export function runResult(now) {
  const canvas = parts.banner.querySelector('canvas');
  if (!canvas) return;
  const time = calm ? 1e6 : now - banner.start;
  const { clientWidth, clientHeight } = parts.banner;
  const size = `${clientWidth} ${clientHeight}`;
  if (time > 4000 && banner.drawnSize === size) return; // nothing moves any more

  const width = Math.round(clientWidth * pixelRatio());
  const height = Math.round(clientHeight * pixelRatio());
  if (canvas.width !== width || canvas.height !== height) Object.assign(canvas, { width, height });
  drawResultFloors(canvas, banner.stayed, time);
  if (time > 4000) banner.drawnSize = size;
}

// ---------- The friend game ----------

export function showFriendResult() {
  const { friend } = state;
  const { questions, answers, truth, samePhone } = friend;
  const score = totalPoints(friend);
  const distances = answers.map((answer, i) => Math.abs(answer - truth[i]) / questions[i].spread);
  const surprise = distances.indexOf(Math.max(...distances));
  const question = questions[surprise];

  const half = (answer, name, color) => `<div class="half-picture" style="background:${color}">
      <img alt="" src="${stillPicture(question, answer)}">
      <div class="tag">${name}${question.label ? `, ${question.label(answer)}` : ''}</div>
    </div>`;
  parts.banner.className = 'two';
  parts.banner.innerHTML =
    half(answers[surprise], 'Your guess', question.colors[0]) +
    half(truth[surprise], 'Your friend', question.colors[1]);

  showList({
    questions,
    left: answers,
    right: truth,
    leftTitle: 'You',
    rightTitle: 'Friend',
    note: (i) => points(friendPoints(questions[i], answers[i], truth[i])),
  });
  showEnd();
  parts.screen.scrollTop = 0;
  parts.title.innerHTML = `<span class="number"><b>${score}</b><small>of 100 points</small></span>`;
  parts.text.textContent = `${describeFriend(score)} Your biggest surprise: ${question.question}`;
  parts.note.textContent = 'Your guesses here are not saved in the daily averages.';

  if (samePhone) {
    shareText = `Cup Cup Bowl\nMy friend knows me ${score} of 100\n\n${location.origin}`;
    showButtons('Share the score', 'Another friend, same phone', 'Back to my score');
  } else {
    const back = todayIsDone() ? `Now guess me:\n${friendLink()}` : location.origin;
    shareText = `Cup Cup Bowl\nI know you ${score} of 100.\n${back}`;
    showButtons(
      'Send my score to my friend',
      todayIsDone() ? 'Let them guess you' : "Play today's ten",
      todayIsDone() ? 'Back to my score' : '',
    );
  }
}

function describeFriend(score) {
  if (score > 84) return 'You know your friend very well.';
  if (score > 64) return 'You know your friend well.';
  return score > 44 ? 'You know your friend a little.' : 'Is this really your friend?';
}

// ---------- Sharing ----------

/** The five questions that go into a friend link. */
export const friendPicks = () => mostUnusual(state.answers, state.crowds);
const friendLink = () => location.origin + makeLinkPath(state.day, state.answers, friendPicks());
export const invitation = () =>
  `I stopped the line on 5 pictures. Can you guess where?\n${friendLink()}`;
export const resultText = () => shareText;

/**
 * Opens the share menu of the phone. Where there is none, the text is copied.
 * Browsers inside other apps often allow neither, so there is an old way to copy too.
 */
export async function share(button, text) {
  const label = (button.dataset.label ||= button.textContent);
  const answer = (words) => {
    button.textContent = words;
    setTimeout(() => {
      if (button.textContent === words) button.textContent = label;
      delete button.dataset.label;
    }, 1800);
  };

  if (navigator.share && matchMedia('(pointer: coarse)').matches) {
    try {
      await navigator.share({ text });
      return;
    } catch (error) {
      if (error.name === 'AbortError') return; // the player closed the menu
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    answer('Copied, now paste it');
  } catch {
    answer(copyTheOldWay(text) ? 'Copied, now paste it' : 'Take a screenshot instead');
  }
}

function copyTheOldWay(text) {
  const area = document.createElement('textarea');
  area.value = text;
  area.style.cssText = 'position:fixed;top:0;opacity:0';
  document.body.append(area);
  area.select();
  area.setSelectionRange(0, text.length);
  const worked = document.execCommand('copy');
  area.remove();
  return worked;
}

// ---------- The next day ----------

export function updateCountdown() {
  if (state.view !== 'end') return;
  if (state.friend) {
    parts.countdown.textContent = '';
    return;
  }
  const now = new Date();
  if (dayNumber(now) !== state.today) {
    parts.countdown.textContent = 'Ten new questions are ready.';
    parts.more.hidden = false;
    parts.more.textContent = "Play today's ten";
    return;
  }
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  if (dayNumber(midnight) === state.today) midnight.setDate(midnight.getDate() + 1); // before day 0
  const minutes = Math.ceil((midnight - now) / 60000);
  const hours = Math.floor(minutes / 60);
  parts.countdown.textContent = `Ten new questions in ${hours ? `${hours} h ` : ''}${minutes % 60} min.`;
}
