// A small drawing language for the pictures.
// Every picture is a function of t, from 0 (left) to 1 (right), that returns SVG as text.
// Nothing here touches the page, so all pictures can be tested without a browser.

import { clamp, lerp, seededRandom, smoothStep } from '../game/numbers.js';

export { clamp, lerp, seededRandom, smoothStep };

export const PI = Math.PI;

// ---------- Colours ----------

export const INK = '#1d1033';
export const SHADE = '#2a2466';
export const SKIN = ['#f4c7a1', '#dd9d6f', '#b5764a', '#875232'];
export const HAIR = ['#2a1820', '#6b3d22', '#d19a41', '#46305a'];
export const COLORS = [
  '#3d6bff',
  '#e8432e',
  '#ffc629',
  '#2fa36b',
  '#ff86ba',
  '#8e5bd0',
  '#ff7a1a',
  '#1fa3a3',
];

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** Mixes two colours: t = 0 gives the first, t = 1 gives the second. */
export function mixColors(from, to, t) {
  const target = channels(to);
  return `rgb(${channels(from).map((value, i) => Math.round(lerp(value, target[i], t)))})`;
}

/** The colour at t on a list of steps, for example [[0, '#ffffff'], [0.5, '#ff0000'], [1, '#000000']]. */
export function colorAt(t, steps) {
  for (let i = 1; i < steps.length; i++) {
    const [start, from] = steps[i - 1];
    const [end, to] = steps[i];
    if (t <= end) return mixColors(from, to, (t - start) / (end - start));
  }
  return steps[steps.length - 1][1];
}

// ---------- Basic shapes ----------

const round = (value) => (typeof value === 'number' ? Math.round(value * 100) / 100 : value);
const size = (value) => round(Math.max(0, value));

export const ellipse = (x, y, rx, ry, fill, extra = '') =>
  `<ellipse cx="${round(x)}" cy="${round(y)}" rx="${size(rx)}" ry="${size(ry)}" fill="${fill}" ${extra}/>`;

export const circle = (x, y, r, fill, extra) => ellipse(x, y, r, r, fill, extra);

/** A filled shape. `path` is an SVG path. */
export const shape = (path, fill, extra = '') => `<path d="${path}" fill="${fill}" ${extra}/>`;

/** A line with round ends. */
export const stroke = (path, color, width = 4, extra = '') =>
  `<path d="${path}" fill="none" stroke="${color}" stroke-width="${round(width)}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

export const box = (x, y, width, height, fill, radius = 0, extra = '') =>
  `<rect x="${round(x)}" y="${round(y)}" width="${size(width)}" height="${size(height)}" rx="${round(radius)}" fill="${fill}" ${extra}/>`;

/** Moves, turns and resizes everything in `content`. */
export const group = (content, x = 0, y = 0, scale = 1, turn = 0, extra = '') =>
  `<g transform="translate(${round(x)} ${round(y)}) rotate(${round(turn)}) scale(${scale})" ${extra}>${content}</g>`;

export const words = (text, x, y, fontSize, fill = INK, extra = '') =>
  `<text x="${round(x)}" y="${round(y)}" font-size="${round(fontSize)}" font-weight="800" text-anchor="middle" fill="${fill}" ${extra}>${text}</text>`;

export const opacity = (value) => `opacity="${round(clamp(value))}"`;

// ---------- Helpers ----------

/** Calls draw(0), draw(1), ... and joins the results. */
export const repeat = (count, draw) =>
  Array.from({ length: Math.max(0, Math.round(count)) }, (_, i) => draw(i)).join('');

/** The soft shadow on the ground under a thing. */
export const shadow = (x, width, y = 340) => ellipse(x, y, width, 9, INK, 'opacity=".22"');

/** Makes one side of a thing darker. */
export const shade = (path, strength = 0.2) => shape(path, SHADE, `opacity="${strength}"`);

/** An SVG path through a list of [x, y] points. */
export const pathThrough = (points) =>
  'M' + points.map((point) => `${round(point[0])} ${round(point[1])}`).join('L');

/** point(0), ..., point(1) in `count` equal steps. */
export const samples = (count, point) =>
  Array.from({ length: count + 1 }, (_, i) => point(i / count));

/** Fixed random numbers: scatter(7, 20) is always the same twenty [a, b, c, d]. */
export function scatter(seed, count) {
  const random = seededRandom(seed);
  return Array.from({ length: count }, () => [random(), random(), random(), random()]);
}

// ---------- Things ----------

export const GROUND =
  '<path d="M-1200 316H1600V354H-1200z" fill="#3f8f3a"/><path d="M-1200 352H1600V366H-1200z" fill="#6b4630"/>';

const placed = (x, y, scale, content) =>
  `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${scale.toFixed(3)})">${content}</g>`;

export const cottage = (x, y, scale, roof = '#e8432e') =>
  placed(
    x,
    y,
    scale,
    `<path d="M-22-30H22V0H-22z" fill="#fff6e6"/><path d="M6-30H22V0H6z" fill="${SHADE}" opacity=".16"/><path d="M-30-28 0-54 30-28Z" fill="${roof}"/><path d="M0-54 30-28H6Z" fill="${SHADE}" opacity=".3"/><path d="M-14-16h11V0h-11z" fill="#5b3a78"/>`,
  );

export const firTree = (x, y, scale) =>
  placed(
    x,
    y,
    scale,
    '<path d="M-3-8h6V4h-6z" fill="#5a3a2a"/><path d="M0-62 20-6H-20Z" fill="#1f6b3a"/><path d="M0-62 20-6H0Z" fill="#154d33"/>',
  );

/** Fixed places for 46 trees. */
export const TREES = (() => {
  const random = seededRandom(5);
  return Array.from({ length: 46 }, () => ({
    x: (random() - 0.5) * 2600,
    y: random(),
    s: 0.8 + random() * 0.5,
  }))
    .filter((tree) => Math.abs(tree.x) > 62)
    .sort((a, b) => a.y - b.y);
})();

export const cloud = (x, y, scale, fill = '#fff', extra = '') =>
  group(
    shape('M-62 24a27 27 0 0 1 4-54 42 42 0 0 1 78-10 31 31 0 0 1 44 30 18 18 0 0 1-2 34Z', fill),
    x,
    y,
    scale,
    0,
    extra,
  );

export const sun = (x, y, r, fill = '#ffc629') =>
  repeat(12, (i) =>
    stroke(
      `M0 ${-r * 1.22}V${-r * 1.5}`,
      fill,
      r * 0.13,
      `transform="translate(${x} ${y}) rotate(${i * 30})"`,
    ),
  ) + circle(x, y, r, fill);

export const phone = (x, y, width, height, screen, content = '') =>
  box(x, y, width, height, INK, width * 0.13) +
  box(x + width * 0.05, y + width * 0.05, width * 0.9, height - width * 0.1, screen, width * 0.09) +
  content;

export const waterDrop = (x, y, scale, fill = '#6cc4f5') =>
  group(shape('M0-14C8-3 10 2 10 6A10 10 0 0 1-10 6C-10 2-8-3 0-14Z', fill), x, y, scale);

/** One eye. open: 1 open, 0 closed, -1 closed because of laughing. side: -1 left, 1 right. */
function eye(side, { open, look, up, big }) {
  if (open < 0) return stroke(`M${side * 37 - 17} 4Q${side * 37}-20 ${side * 37 + 17} 4`, INK, 9);
  if (open < 0.3) return stroke(`M${side * 36 - 15} 0Q${side * 36} 12 ${side * 36 + 15} 0`, INK, 7);
  if (!big) return ellipse(side * 36 + look * 9, -2 + up * 9, 8.5, 10 * open, INK);
  return (
    ellipse(side * 38, -4, 22, 24 * open, '#fff') +
    circle(side * 38 + look * 9, -4 + up * 9, 10, INK) +
    circle(side * 38 + look * 9 + 3, -8 + up * 9, 3.4, '#fff')
  );
}

/** A mouth from -1 (sad) to 1 (happy), and up to 2 (laughing). */
function mouth(mood) {
  if (mood <= 1)
    return stroke(
      `M-30 ${round(54 - mood * 8)}Q0 ${round(54 + mood * 26)} 30 ${round(54 - mood * 8)}`,
      INK,
      8,
    );
  return (
    shape(`M-42 42H42Q38 ${round(46 + mood * 29)} 0 ${round(46 + mood * 29)}T-42 42Z`, '#5a1026') +
    shape(`M-34 42H34V54H-34Z`, '#fff') +
    ellipse(0, 42 + mood * 24, 18, mood * 6, '#ff7a8a')
  );
}

/** A face, `radius` big. `back` is drawn behind it and `over` on top of it. */
export function head(
  x,
  y,
  radius,
  {
    skin = SKIN[0],
    hairColor = HAIR[0],
    hair = 1,
    mood = 0.6,
    eye: open = 1,
    look = 0,
    up = 0,
    big = 0,
    red = 0,
    ears = 1,
    nose = 1,
    back = '',
    over = '',
  } = {},
) {
  const eyes = { open, look, up, big };
  return group(
    back +
      (ears ? circle(-97, 6, 19, skin) + circle(97, 6, 19, skin) : '') +
      shape('M-100 0C-100-70-56-106 0-106S100-70 100 0C100 66 56 108 0 108S-100 66-100 0Z', skin) +
      shade(
        'M42-96C80-80 100-48 100 0 100 66 56 108 0 108-8 108-14 107-22 106 38 92 64 50 64 0 64-40 58-72 42-96Z',
        0.13,
      ) +
      (red
        ? circle(-62, 34, 24, '#ff5a4e', opacity(red * 0.55)) +
          circle(62, 34, 24, '#ff5a4e', opacity(red * 0.55))
        : '') +
      (hair
        ? shape(
            'M-106-4C-114-82-64-126 0-126S114-82 106-4C98-32 86-46 66-56 30-44-30-44-62-62-86-46-100-32-106-4Z',
            hairColor,
          )
        : '') +
      eye(-1, eyes) +
      eye(1, eyes) +
      (nose ? stroke('M-5 24Q0 30 6 24', INK, 6, 'opacity=".55"') : '') +
      mouth(mood) +
      over,
    x,
    y,
    radius / 100,
  );
}

/** One arm. angle: 0 hangs down, 90 points out, 180 points up. */
function arm(angle, side, shirt, skin) {
  const radians = (angle * PI) / 180;
  const shoulder = side * 24;
  const across = side * Math.sin(radians);
  const down = Math.cos(radians);
  return (
    stroke(
      `M${shoulder}-92L${round(shoulder + across * 38)} ${round(-92 + down * 38)}`,
      shirt,
      15,
    ) + circle(shoulder + across * 47, -92 + down * 47, 8, skin)
  );
}

/** A whole person who stands at x, y and is about 160 tall. arms: the angles of the two arms. */
export function person(
  x,
  y,
  scale = 1,
  {
    shirt = COLORS[0],
    trousers = SHADE,
    skin = SKIN[0],
    arms = [12, 12],
    turn = 0,
    legs = 1,
    front = '',
    extra = '',
    ...face
  } = {},
) {
  return group(
    (legs
      ? box(-21, -48, 18, 46, trousers, 5) +
        box(3, -48, 18, 46, trousers, 5) +
        ellipse(-14, -2, 13, 6, INK) +
        ellipse(14, -2, 13, 6, INK)
      : '') +
      arm(arms[0], -1, shirt, skin) +
      arm(arms[1], 1, shirt, skin) +
      shape('M-30-42V-84Q-30-107-8-107H8Q30-107 30-84V-42Z', shirt) +
      shade('M9-107Q30-106 30-84V-42H13Z') +
      box(-7, -116, 14, 14, skin) +
      head(0, -136, 26, { skin, ...face }) +
      front,
    x,
    y,
    scale,
    turn,
    extra,
  );
}

/** A sitting cat, about 90 tall. */
export function cat(x, y, scale = 1, fur = '#ff9d3b', { turn = 0, eye: open = 1, flip = 1 } = {}) {
  const body =
    stroke('M20-8C52-6 50-44 36-46', fur, 11) +
    shape('M-27 0C-34-36-14-54 0-54S34-36 27 0Z', fur) +
    shade('M4-54C18-52 33-34 27 0H12C18-24 14-42 4-54Z');
  const eyes =
    open < 0.3
      ? stroke('M-14-5q4 4 8 0M6-5q4 4 8 0', INK, 2.6)
      : ellipse(-10, -6, 3.4, 4.6, INK) + ellipse(10, -6, 3.4, 4.6, INK);
  const face =
    shape('M-22-6-25-36-6-21ZM22-6 25-36 6-21Z', fur) +
    shape('M-20-15-21-28-11-21ZM20-15 21-28 11-21Z', '#ffb3c7') +
    ellipse(0, -4, 25, 21, fur) +
    shade('M6-25C20-22 25-14 25-4 25 8 14 17 0 17 14 8 17-10 6-25Z') +
    eyes +
    shape('M-3 1h6l-3 4z', '#ff7a8a') +
    stroke('M-6 8q3 3 6 0 3 3 6 0', INK, 2) +
    stroke('M-16 2-32-1M-16 6-31 9M16 2 32-1M16 6 31 9', INK, 1.4, 'opacity=".6"');
  return group(body + group(face, 0, -62, 1, turn), x, y, flip < 0 ? `${-scale} ${scale}` : scale);
}
