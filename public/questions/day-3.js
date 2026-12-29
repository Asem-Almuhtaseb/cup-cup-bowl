import { shortNumber, twoDigits } from '../game/numbers.js';
import pictures from '../pictures/day-3.js';
import { INK } from '../pictures/kit.js';

export default [
  {
    id: 'lake',
    question: 'When does a puddle become a lake?',
    from: 'puddle',
    to: 'lake',
    button: "Now it's a lake",
    colors: ['#ebcb93', '#12406f', INK, '#fff'],
    label: (t) => {
      const metres = 0.6 * 3500 ** t;
      if (metres < 10) return `${metres.toFixed(1)} m wide`;
      if (metres < 1000) return `${Math.round(twoDigits(metres))} m wide`;
      return `${(metres / 1000).toFixed(1)} km wide`;
    },
    expected: 0.64,
    spread: 0.11,
    fact: 'Finland counts any water over 500 square metres, so it has more than 160,000 lakes.',
    picture: pictures.lake,
  },
  {
    id: 'city',
    question: 'When does a village become a city?',
    from: 'village',
    to: 'city',
    button: "Now it's a city",
    colors: ['#c9e8ae', '#2f2559', INK, '#fff'],
    label: (t) => {
      const people = 100 * 1e5 ** t;
      const thousands = people >= 99500 && people < 995000;
      return `${thousands ? `${Math.round(twoDigits(people) / 1000)}K` : shortNumber(people)} people`;
    },
    expected: 0.58,
    spread: 0.1,
    fact: 'St Davids in Wales is officially a city, with fewer than 2,000 people.',
    picture: pictures.city,
  },
  {
    id: 'hot',
    question: 'When does warm weather become hot?',
    from: 'warm',
    to: 'hot',
    button: "Now it's hot",
    colors: ['#ffe39a', '#d93a22', INK, '#fff'],
    label: (t) => `${Math.round(15 + 35 * t)}°C`,
    expected: 0.44,
    spread: 0.1,
    fact: 'The hottest air ever recorded was 56.7°C, in Death Valley in 1913.',
    picture: pictures.hot,
  },
  {
    id: 'hair',
    question: 'When does short hair become long hair?',
    from: 'short',
    to: 'long',
    button: "Now it's long",
    colors: ['#ffb7d2', '#7d1f55', INK, '#fff'],
    label: (t) => `${Math.round(4 + 91 * t)} cm`,
    expected: 0.33,
    spread: 0.1,
    fact: 'Hair grows a little over 1 centimetre a month.',
    picture: pictures.hair,
  },
  {
    id: 'dog',
    question: 'When does a small dog become a big dog?',
    from: 'small',
    to: 'big',
    button: "Now it's big",
    colors: ['#cfebdd', '#2454bd', INK, '#fff'],
    label: (t) => `${Math.round(2 * 45 ** t)} kg`,
    expected: 0.6,
    spread: 0.11,
    fact: 'The tallest dog on record, Zeus, stood 111.8 centimetres at the shoulder.',
    picture: pictures.dog,
  },
  {
    id: 'tennis',
    question: 'When does green become yellow?',
    from: 'green',
    to: 'yellow',
    button: "Now it's yellow",
    colors: ['#ffe1cc', '#27306e', INK, '#fff'],
    expected: 0.5,
    spread: 0.13,
    fact: 'Tennis balls used to be white. Yellow ones came in 1972, because they were easier to see on TV.',
    picture: pictures.tennis,
  },
  {
    id: 'icecream',
    question: 'When does ice cream become a drink?',
    from: 'ice cream',
    to: 'drink',
    button: "Now it's a drink",
    colors: ['#ffd6e4', '#205f8c', INK, '#fff'],
    label: (t) => Math.round(40 * t) + ' min in the sun',
    expected: 0.52,
    spread: 0.12,
    fact: 'In some brands, half of the ice cream is just air.',
    picture: pictures.icecream,
  },
  {
    id: 'brow',
    question: 'When do two eyebrows become one?',
    from: 'two',
    to: 'one',
    button: "Now it's one",
    colors: ['#fff1dc', '#2c6b3f', INK, '#fff'],
    label: (t) => Math.round(40 - 40 * t) + ' mm apart',
    expected: 0.68,
    spread: 0.12,
    fact: 'The painter Frida Kahlo made hers famous.',
    picture: pictures.brow,
  },
  {
    id: 'ship',
    question: 'When does a boat become a ship?',
    from: 'boat',
    to: 'ship',
    button: "Now it's a ship",
    colors: ['#ffe2b0', '#0d3b66', INK, '#fff'],
    label: (t) => {
      const m = 3 * 80 ** t;
      return (m < 10 ? m.toFixed(1) : Math.round(m)) + ' m long';
    },
    expected: 0.55,
    spread: 0.11,
    fact: 'Sailors say a ship can carry a boat, but a boat cannot carry a ship.',
    picture: pictures.ship,
  },
  {
    id: 'lift',
    question: 'When is the elevator too full to get in?',
    from: 'get in',
    to: 'wait',
    button: "I'll wait",
    colors: ['#fde7c8', '#1f4a5c', INK, '#fff'],
    label: (t) => {
      const n = Math.round(15 * t);
      return n + (n === 1 ? ' person' : ' people');
    },
    expected: 0.52,
    spread: 0.12,
    fact: 'Everyone inside looks at the door and says nothing.',
    picture: pictures.lift,
  },
];
