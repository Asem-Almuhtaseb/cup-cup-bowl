// The parts of the page, where they stand, and the words on them.
//
// One line divides the screen. Everything written on it exists twice, once in each colour:
// the left copy is only visible left of the line and the right copy only right of it (see style.css).

import { clamp } from './numbers.js';
import { currentQuestion, state } from './state.js';

export const find = (selector) => document.querySelector(selector);
export const findAll = (selector) => [...document.querySelectorAll(selector)];

export const page = {
  game: find('#game'),
  picture: find('#picture'),
  floor: find('#floor'),
  footer: find('#footer'),
  button: find('#action'),
  knob: find('#knob'),
  slider: find('#slider'),
  leftWord: find('.word.from'),
  rightWord: find('.word.to'),
  yourTag: find('#your-tag'),
  friendTag: find('#friend-tag'),
  friendLine: find('#friend-line'),
  end: find('#end'),
};

/** True when the phone asks for less movement. Then nothing falls or slides. */
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Sizes ----------

export const layout = {
  width: 0,
  height: 0,
  footer: 0, // height of the button area
  floorY: 0, // where the floor is, from the top
  wordsBottom: 0, // where the two side words are, from the bottom
  pictureTop: 0,
  scale: 1, // bigger screens get bigger people
  sideways: false, // a phone held sideways: the picture stands next to the words
};

/** The line does not go all the way to the edges. */
export const MARGIN = 0.05;

/** Where an answer from 0 to 1 is on the screen, in pixels from the left. */
export const xOf = (answer) => layout.width * (MARGIN + (1 - 2 * MARGIN) * answer);

/** The answer that belongs to a place on the screen. */
export const answerAt = (x) => (x / layout.width - MARGIN) / (1 - 2 * MARGIN);

const setVariable = (name, value) => page.game.style.setProperty(name, value);

/** The bottom of the words at the top of the screen. */
export const textBottom = () =>
  find('.half .text').lastElementChild.getBoundingClientRect().bottom -
  page.game.getBoundingClientRect().top;

/** How deep the pit under the floor is. The friend game has no floor. */
function pitDepth() {
  if (state.friend) return 0;
  const [share, low, high] = state.view === 'home' ? [0.05, 20, 44] : [0.13, 44, 124];
  return Math.round(clamp(layout.height * share, low, high));
}

let drawnLine = -1; // where the line was when it was drawn the last time; -1 means: draw it again

/** Measures the screen. Called for every new screen and when the size changes. */
export function updateLayout() {
  layout.width = page.game.clientWidth;
  layout.height = page.game.clientHeight;
  layout.sideways = layout.width > layout.height * 1.25 && layout.height < 560;
  page.game.classList.toggle('sideways', layout.sideways);

  layout.footer = page.footer.offsetHeight;
  const pit = pitDepth();
  layout.floorY = layout.height - layout.footer - pit;
  layout.wordsBottom = layout.footer + pit + (state.friend ? 12 : 8);
  layout.pictureTop = layout.sideways ? 8 : Math.round(textBottom() + 14);
  layout.scale = clamp(Math.min(layout.width / 390, layout.height / 680), 0.8, 1.9);
  setVariable('--picture-top', `${layout.pictureTop}px`);
  setVariable('--words-bottom', `${layout.wordsBottom}px`);
  page.picture.style.transform = '';

  const sharpness = pixelRatio();
  page.floor.width = layout.width * sharpness;
  page.floor.height = layout.height * sharpness;
  page.floor.getContext('2d').setTransform(sharpness, 0, 0, sharpness, 0, 0);

  measureSideWords();
  drawnLine = -1;
}

/** Canvas pixels for each screen pixel. More than 2 only costs time. */
export const pixelRatio = () => Math.min(2, devicePixelRatio || 1);

/** When the words need more room, the picture gets smaller but keeps standing on the same spot. */
export function fitPicture(space = 8) {
  if (layout.sideways) return;
  const bottom = layout.height - layout.wordsBottom - 74;
  const scale = clamp((bottom - textBottom() - space) / (bottom - layout.pictureTop), 0.25, 1);
  page.picture.style.transform = scale < 1 ? `scale(${scale.toFixed(3)})` : '';
}

let friendTagY = 0;

/** Puts the friend's tag under the words, and its dotted line under the tag. */
export function placeFriendTag() {
  friendTagY = Math.round(textBottom() + 8);
  setVariable('--friend-line-top', `${friendTagY + 20}px`);
}

/** Moves a tag to x, y, but never over the edge of the screen. */
export function placeTag(tag, x, y) {
  const width = tag.offsetWidth;
  tag.style.transform = `translate(${clamp(x - width / 2, 8, layout.width - width - 8)}px,${y}px)`;
}

export function moveFriendLine(x, ink) {
  page.friendLine.style.transform = `translateX(${x}px)`;
  page.friendLine.style.color = `var(${ink})`;
  placeTag(page.friendTag, x, friendTagY);
}

// ---------- Words and colours ----------

export function showView(view) {
  state.view = view;
  const game = state.friend ? 'friend-game' : 'daily-game';
  page.game.className = `${view} ${game}${layout.sideways ? ' sideways' : ''}`;
  page.game.hidden = view === 'end';
  page.end.hidden = view !== 'end';
  page.button.style.visibility = '';
}

/** colors: left background, right background, left text, right text. */
export function setColors(colors) {
  const names = ['--left-color', '--right-color', '--left-ink', '--right-ink'];
  names.forEach((name, i) => document.documentElement.style.setProperty(name, colors[i]));
}

/** The words at the top, and the two words at the sides. */
export function setText(html, from, to) {
  for (const half of findAll('.half')) half.innerHTML = `<div class="text">${html}</div>`;
  page.leftWord.textContent = from;
  page.rightWord.textContent = to;
}

export function addText(html) {
  for (const text of findAll('.half .text')) text.insertAdjacentHTML('beforeend', html);
}

export function changeText(selector, words) {
  for (const element of findAll(`.half ${selector}`)) element.textContent = words;
}

export const NUMBER = '<div class="number"><b></b><small></small></div>';

export function setNumber(big, small) {
  changeText('.number b', big);
  changeText('.number small', small);
}

/** "17 cm wide" is shown as a big 17 and a small "cm wide". */
export function splitLabel(label) {
  const space = label.indexOf(' ');
  return space < 0 ? [label, ''] : [label.slice(0, space), label.slice(space + 1)];
}

/** Shows what the answer means, for example "17 cm wide". Some questions have no number. */
export function showLabel(answer) {
  const { label } = currentQuestion();
  if (!label) return;
  setNumber(...splitLabel(label(answer)));
  page.slider.setAttribute('aria-valuetext', label(answer));
}

// ---------- The line ----------

let picture = null; // the function that draws the picture
let drawnPicture = '';

/** Chooses the picture. It is drawn with the line, in drawLine(). */
export function setPicture(draw) {
  picture = draw;
  drawnLine = -1;
}

/** Draws everything that follows the line: the colours, the knob, the picture and the number. */
export function drawLine() {
  if (Math.abs(state.line - drawnLine) <= 0.0004) return;
  drawnLine = state.line;

  const x = xOf(state.line);
  document.documentElement.style.setProperty('--line-x', `${x.toFixed(1)}px`);
  page.knob.style.transform = `translateX(${x.toFixed(1)}px)`;
  stretchSideWords(x);

  const svg = picture(state.line);
  if (svg !== drawnPicture) page.picture.innerHTML = drawnPicture = svg;
  if (state.view === 'play') showLabel(state.line);
}

// ---------- The two side words ----------
// The letters get wider or narrower, so that each word always fills its side of the line.

const NARROWEST = 50;
const WIDEST = 150;
const widths = new Map(); // word: [its width with narrow letters, its width with wide letters]

const setLetterWidth = (element, width) => {
  element.style.fontVariationSettings = `"wdth" ${width}`;
};

function measureSideWords() {
  for (const word of [page.leftWord, page.rightWord]) {
    word.style.transform = '';
    widths.set(
      word,
      [NARROWEST, WIDEST].map((width) => {
        setLetterWidth(word, width);
        return word.offsetWidth;
      }),
    );
  }
}

/** Free space between a word and the line, for the knob or the arrows. */
function spaceAtLine() {
  if (state.view === 'reveal') return 20;
  if (state.friend) return 38;
  if (state.view === 'play' && !state.touched) return 34 * layout.scale + 4;
  return 26;
}

function stretchSideWords(x) {
  const edge = Math.max(16, layout.width * 0.04);
  for (const word of [page.leftWord, page.rightWord]) {
    const [narrow, wide] = widths.get(word);
    const side = word === page.leftWord ? x : layout.width - x;
    const room = side - edge - spaceAtLine();
    const stretch = clamp((room - narrow) / (wide - narrow || 1));
    setLetterWidth(word, (NARROWEST + (WIDEST - NARROWEST) * stretch).toFixed(1));

    // Not even narrow letters fit: make the word smaller, and in the end hide it.
    const scale = Math.min(1, room / narrow);
    word.style.transform = scale < 1 ? `scale(${scale.toFixed(3)})` : '';
    word.style.opacity = scale < 0.42 ? 0 : 1;
  }
}

/** Gives long words in the result list narrower letters, until they fit in their place. */
export function narrowLongWords(elements) {
  for (const element of elements) {
    element.style.fontVariationSettings = '';
    for (let width = 86; width > 49 && element.scrollWidth > element.clientWidth; width -= 6)
      setLetterWidth(element, width);
  }
}
