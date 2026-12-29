// Draws the floor, the pit and all the little people on a canvas, about 60 times a second.

import { INK } from '../pictures/kit.js';
import { clamp } from './numbers.js';
import { hasFallen, lyingDepth, plankWidth, plankX } from './fall.js';
import { middleOfPlank, PLANKS } from './score.js';
import { calm, layout, MARGIN, page, placeTag, xOf } from './screen.js';
import { currentQuestion, state } from './state.js';

const YOU = '#3d6bff';
const GOLD = '#ffb400';
const FONT = 'Anybody, system-ui, sans-serif';
const pen = page.floor.getContext('2d');

/** One little person with the feet at x, y. `turn` is in radians. */
export function drawPerson(context, { x, y, scale, color, turn = 0, armsUp = false }) {
  const dot = (cx, cy, r) => {
    context.beginPath();
    context.arc(cx, cy, r, 0, 7);
  };
  context.save();
  context.translate(x, y);
  context.rotate(turn);
  context.scale(scale, scale);
  context.lineCap = 'round';

  if (armsUp) {
    // A wide dark line with a thin coloured line on top looks like an arm with an outline.
    for (const [width, armColor] of [
      [3.6, INK],
      [1.8, color],
    ]) {
      context.lineWidth = width;
      context.strokeStyle = armColor;
      context.beginPath();
      context.moveTo(-2.5, -7);
      context.lineTo(-7, -13.5);
      context.moveTo(2.5, -7);
      context.lineTo(7, -13.5);
      context.stroke();
    }
  }

  context.lineWidth = 1.3;
  context.strokeStyle = INK;
  context.fillStyle = color;
  context.beginPath();
  context.ellipse(0, -5, 3.5, 5.2, 0, 0, 7); // body
  context.fill();
  context.stroke();
  dot(0, -13, 3.9); // head
  context.fill();
  context.stroke();

  context.fillStyle = INK;
  dot(-1.4, -13.4, 0.75); // eyes
  context.fill();
  dot(1.4, -13.4, 0.75);
  context.fill();
  if (armsUp) {
    dot(0, -11.2, 0.9); // an open mouth
    context.fill();
  }
  context.restore();
}

// ---------- Falling ----------
// Everything falls with the same speed. People make a small hop first.

const gravity = () => 0.45 * layout.scale;
const hop = () => 0.13 * layout.scale;

const plankDrop = (time) => (gravity() * time * time) / 1000;
const personDrop = (time) => plankDrop(time) - hop() * time;

/** How long a person needs to reach the ground (the positive answer of a quadratic equation). */
function fallingTime(person) {
  const depth = person.lieY - layout.floorY;
  return (
    (hop() + Math.sqrt(hop() ** 2 + ((4 * gravity()) / 1000) * depth)) / ((2 * gravity()) / 1000)
  );
}

/** Where a falling person is, `time` milliseconds after the plank broke. */
function fallingPosition(person, time) {
  const progress = clamp(time / fallingTime(person));
  return {
    x: person.x + person.drift * progress,
    y: Math.min(person.lieY, layout.floorY + personDrop(time)),
    turn: person.turn * progress,
    armsUp: progress < 1,
  };
}

// ---------- The whole floor ----------

export function drawFloor(now) {
  pen.clearRect(0, 0, layout.width, layout.height);
  if (state.friend) return;

  pen.fillStyle = INK;
  pen.fillRect(0, layout.floorY, layout.width, layout.height - layout.floorY);

  const fall = state.view === 'reveal' ? state.fall : null;
  drawPlanks(fall);
  if (fall) {
    drawSides(fall);
    drawOthers(fall);
    drawAverage(fall);
  }

  const you = fall ? yourPosition(fall) : yourWaitingPosition(now);
  drawPerson(pen, { ...you, scale: 1.8 * layout.scale, color: YOU });
  moveYourTag(you);
}

function drawPlanks(fall) {
  const { scale, floorY, height, width } = layout;
  const wide = plankWidth();
  const extra = Math.ceil((width * MARGIN) / wide); // planks outside the line, up to the edges
  const goldPlank = fall && fall.clock > fall.end ? Math.floor(fall.average * PLANKS) : null;

  for (let plank = -extra; plank < PLANKS + extra; plank++) {
    const time = fall ? fall.clock - breakingTime(fall, plank, extra) : 0;
    const drop = time > 0 ? plankDrop(time) : 0;
    if (drop > height - floorY) continue;

    // The first plank that does not fall shakes for a moment.
    const shakes =
      fall &&
      plank === fall.lastPlank &&
      fall.clock > fall.end - 580 &&
      fall.clock < fall.end - 160;
    const shake = shakes ? Math.sin(fall.clock / 14) * 1.8 : 0;

    pen.save();
    pen.translate(plankX(plank), floorY + 5 * scale + drop + Math.abs(shake));
    pen.rotate(time > 0 ? time * (plank % 2 ? 0.003 : -0.003) : shake * 0.05);
    pen.fillStyle = plank === goldPlank ? GOLD : '#fff';
    pen.fillRect(-wide / 2 + 0.5, -5 * scale, wide - 1, 10 * scale);
    pen.restore();
  }
}

/** The planks at the very edge have no answers. They go first. */
function breakingTime(fall, plank, extra) {
  if (plank >= 0 && plank < PLANKS) return fall.fallsAt[plank];
  const fromEdge = plank < 0 ? plank + extra : PLANKS + extra - 1 - plank;
  return 40 + 25 * fromEdge;
}

const font = () => `700 ${Math.round(14 * Math.min(1.25, layout.scale))}px ${FONT}`;

/** "too early" on the left and "too late" on the right, where there is room. */
function drawSides(fall) {
  const { width, height, footer, floorY, scale } = layout;
  const average = xOf(fall.average);
  const youWereEarly = middleOfPlank(fall.yourPlank) < fall.average;
  const littleRoom = !fall.youStay && height - footer - floorY < 50 * scale + 38; // you will lie there
  const y = floorY + 30 * scale;

  pen.globalAlpha = clamp((fall.clock - 500) / 400);
  pen.font = font();
  pen.fillStyle = '#b9aee0';
  if (average > width * 0.36 && !(littleRoom && youWereEarly)) {
    pen.textAlign = 'left';
    pen.fillText('too early', 12, y);
  }
  if (average < width * 0.66 && !(littleRoom && !youWereEarly)) {
    pen.textAlign = 'right';
    pen.fillText('too late', width - 12, y);
  }
  pen.globalAlpha = 1;
}

function drawOthers(fall) {
  const { floorY, scale } = layout;
  const others = fall.people.filter((person) => !person.isYou);

  for (const person of others) {
    const time = fall.clock - fall.fallsAt[person.plank];
    if (time > 0) drawPerson(pen, { ...fallingPosition(person, time), scale, color: person.color });
  }

  // When it is over, the ones who stayed jump up. People on the same plank stand on each other.
  const onPlank = {};
  const standing = others.filter((person) => !hasFallen(person));
  for (const person of standing) {
    onPlank[person.plank] = (onPlank[person.plank] || 0) + 1;
    person.floor = onPlank[person.plank] - 1;
  }
  standing.sort((a, b) => b.floor - a.floor);
  for (const person of standing) {
    const jump = clamp((fall.clock - fall.end - person.jumpDelay) / 260);
    if (!jump) continue;
    drawPerson(pen, {
      x: person.x,
      y: floorY - person.floor * 4.4 * scale - Math.sin(jump * Math.PI) * 14 * scale,
      scale: scale * jump,
      color: person.color,
      armsUp: jump < 1,
    });
  }
}

/** A small arrow under the average, with its value. */
function drawAverage(fall) {
  if (fall.clock <= fall.end + 150) return;
  const { width, height, footer, floorY, scale } = layout;
  const x = xOf(fall.average);

  pen.fillStyle = '#fff';
  pen.beginPath();
  pen.moveTo(x, floorY + 14 * scale);
  pen.lineTo(x - 7 * scale, floorY + 25 * scale);
  pen.lineTo(x + 7 * scale, floorY + 25 * scale);
  pen.fill();

  const { label } = currentQuestion();
  const lines = label ? ['average', label(fall.average)] : ['average'];
  pen.font = font();
  pen.textAlign = 'center';
  const half = Math.max(...lines.map((line) => pen.measureText(line).width)) / 2 + 6;

  // Do not write behind your tag.
  const you = fall.people.find((person) => person.isYou);
  const yourX = you.x + you.drift;
  const needed = page.yourTag.offsetWidth / 2 + half + 2;
  const hidden = !fall.youStay && Math.abs(yourX - x) < needed;
  const textX = clamp(hidden ? yourX + (yourX > x ? -needed : needed) : x, half, width - half);

  const depth = height - footer - floorY;
  if (depth > 66 || lines.length < 2)
    lines.forEach((line, i) => pen.fillText(line, textX, floorY + 41 * scale + i * 16 * scale));
  else pen.fillText(lines[1], textX, floorY + 40 * scale);
}

/** You, while the floor is falling. */
function yourPosition(fall) {
  const { floorY, scale } = layout;
  const you = fall.people.find((person) => person.isYou);
  const time = fall.clock - fall.fallsAt[you.plank];
  if (time > 0) return fallingPosition(you, time);

  const position = { x: you.x, y: floorY };
  if (fall.clock < fall.end) {
    // Shake with raised arms as soon as the floor breaks close to you.
    const danger = fall.fallsAt.some(
      (breaks, plank) => breaks < fall.clock && Math.abs(plank - you.plank) < 6,
    );
    if (danger) {
      position.x += Math.sin(fall.clock / 17) * 1.2;
      position.armsUp = true;
    }
  } else if (fall.clock < fall.end + 780) {
    position.y -= Math.abs(Math.sin((fall.clock - fall.end) / 130)) * 12 * scale; // happy jumps
  }
  return position;
}

/** You, on the line: before the floor falls. */
function yourWaitingPosition(now) {
  const { floorY, scale } = layout;
  const position = { x: xOf(state.line), y: floorY };
  if (state.view === 'reveal') {
    position.x += Math.sin(now / 17) * 1.1;
    position.armsUp = true;
  } else if (state.view === 'play' && page.knob.classList.contains('waiting') && !calm) {
    position.y -= Math.abs(Math.sin(now / 260)) * 7 * scale;
    drawArrows(position.x, now);
  }
  return position;
}

/** Two arrows next to you that say: drag me. */
function drawArrows(x, now) {
  const { floorY, scale } = layout;
  const distance = (20 + 3 * Math.sin(now / 260)) * scale;
  pen.strokeStyle = YOU;
  pen.lineWidth = 3.4 * scale;
  pen.lineCap = pen.lineJoin = 'round';
  for (const side of [-1, 1]) {
    if (side < 0 && x < 34 * scale) continue; // no room at the edge
    pen.beginPath();
    pen.moveTo(x + side * distance, floorY - 24 * scale);
    pen.lineTo(x + side * (distance + 7 * scale), floorY - 17 * scale);
    pen.lineTo(x + side * distance, floorY - 10 * scale);
    pen.stroke();
  }
}

/** The tag "You" stays above your head, also when you fall. */
function moveYourTag({ x, y, turn = 0 }) {
  if (page.yourTag.hidden) return;
  const { height, footer, floorY, scale } = layout;
  const tagHeight = page.yourTag.offsetHeight;
  if (state.view === 'play') return placeTag(page.yourTag, x, floorY - 72 - tagHeight);
  const above = (Math.abs(turn) > 1 ? 12 : 35) * scale;
  placeTag(
    page.yourTag,
    x,
    Math.min(y - above - tagHeight, height - footer - tagHeight - 24 * scale),
  );
}

/** The ten little floors at the end of a day: one for each question. Draws on the canvas in #banner. */
export function drawResultFloors(canvas, stayed, time) {
  const { clientWidth: width, clientHeight: height } = canvas.parentElement;
  const context = canvas.getContext('2d');
  const sharpness = canvas.width / width;
  const floorWidth = width / stayed.length;
  const scale = Math.min(2.6, floorWidth / 18);
  const floorY = height * 0.55;

  context.setTransform(sharpness, 0, 0, sharpness, 0, 0);
  context.fillStyle = '#ffd21f';
  context.fillRect(0, 0, width, floorY);
  context.fillStyle = INK;
  context.fillRect(0, floorY, width, height - floorY);

  stayed.forEach((standing, i) => {
    const x = (i + 0.5) * floorWidth;
    const seconds = standing ? 0 : Math.max(0, (time - 450 - i * 130) / 1000);
    const drop = 450 * seconds * seconds;

    if (!seconds || drop < height) {
      context.save();
      context.translate(x, floorY + 5 + drop);
      context.rotate(seconds * 3);
      context.fillStyle = '#fff';
      context.fillRect(1.5 - floorWidth / 2, -5, floorWidth - 3, 10);
      context.restore();
    }

    if (standing) {
      const jump = clamp((time - 1900 - i * 70) / 420);
      const y = floorY - Math.sin(jump * Math.PI) * 16;
      drawPerson(context, { x, y, scale, color: YOU, armsUp: jump > 0 && jump < 1 });
    } else {
      const progress = clamp(seconds / 0.5);
      const ground = height - 3 - lyingDepth(1.5) * scale * 0.9;
      const y = floorY - 130 * seconds + drop + (progress === 1 ? height : 0);
      drawPerson(context, {
        x,
        y: seconds ? Math.min(ground, y) : floorY,
        scale: scale * 0.9,
        color: YOU,
        turn: (i % 2 ? 1 : -1) * 1.5 * progress,
        armsUp: seconds > 0 && progress < 1,
      });
    }
  });
}
