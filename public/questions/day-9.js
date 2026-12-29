import pictures from '../pictures/day-9.js';
import { INK } from '../pictures/kit.js';

export default [
  {
    id: 'dot',
    question: 'When does a dot become a circle?',
    from: 'dot',
    to: 'circle',
    button: "Now it's a circle",
    colors: ['#fff8e6', '#e0567a', INK, '#fff'],
    label: (t) => Math.round(1 + 59 * t * t) + ' mm wide',
    expected: 0.42,
    spread: 0.12,
    fact: 'The sun is just a dot too, if you go far enough away.',
    picture: pictures.dot,
  },
  {
    id: 'zebra',
    question: 'When does a horse become a zebra?',
    from: 'horse',
    to: 'zebra',
    button: "Now it's a zebra",
    colors: ['#fff2c2', '#6a3d7d', INK, '#fff'],
    label: (t) => {
      const n = Math.round(30 * t);
      return n + (n === 1 ? ' stripe' : ' stripes');
    },
    expected: 0.44,
    spread: 0.12,
    fact: 'No two zebras have the same stripes.',
    picture: pictures.zebra,
  },
  {
    id: 'loaf',
    question: 'When does a slice of bread become a loaf?',
    from: 'slice',
    to: 'loaf',
    button: "Now it's a loaf",
    colors: ['#dff3e4', '#8c3b2a', INK, '#fff'],
    label: (t) => Math.round(1 + 29 * t) + ' cm thick',
    expected: 0.38,
    spread: 0.12,
    fact: 'Sliced bread was first sold in 1928.',
    picture: pictures.loaf,
  },
  {
    id: 'pencil',
    question: 'When is a pencil too short?',
    from: 'fine',
    to: 'too short',
    button: "Now it's too short",
    colors: ['#e7e4ff', '#b5532a', INK, '#fff'],
    label: (t) => (18 - 16.5 * t).toFixed(1) + ' cm left',
    expected: 0.74,
    spread: 0.09,
    fact: 'People say that one pencil can draw a line 56 km long.',
    picture: pictures.pencil,
  },
  {
    id: 'wind',
    question: 'When does a breeze become a storm?',
    from: 'breeze',
    to: 'storm',
    button: "Now it's a storm",
    colors: ['#d9f3ff', '#4a3f63', INK, '#fff'],
    label: (t) => Math.round(5 + 115 * t) + ' km/h',
    expected: 0.55,
    spread: 0.1,
    fact: 'Sailors call it a storm when the wind reaches 89 km/h.',
    picture: pictures.wind,
  },
  {
    id: 'famous',
    question: 'When does a person become famous?',
    from: 'unknown',
    to: 'famous',
    button: "Now they're famous",
    colors: ['#e8dcff', '#1c1c4a', INK, '#fff'],
    label: (t) => {
      const v = 100 * 1000000 ** t;
      const f = (x, s) => (x < 10 ? x.toFixed(1) : Math.round(x)) + s;
      return (
        (v < 1000 ? Math.round(v) : v < 999500 ? f(v / 1000, 'K') : f(v / 1000000, 'M')) +
        ' followers'
      );
    },
    expected: 0.58,
    spread: 0.1,
    fact: 'Your mother says you already are.',
    picture: pictures.famous,
  },
  {
    id: 'rain',
    question: 'How much rain before you open the umbrella?',
    from: 'not yet',
    to: 'open it',
    button: 'Open it now',
    colors: ['#e6f0f7', '#2f4470', INK, '#fff'],
    label: (t) => {
      const n = Math.round(80 * t ** 1.4);
      return n + (n === 1 ? ' drop' : ' drops');
    },
    expected: 0.36,
    spread: 0.11,
    fact: 'In Seattle, people joke that only tourists use umbrellas.',
    picture: pictures.rain,
  },
  {
    id: 'cheese',
    question: 'When does cheese have too many holes?',
    from: 'cheese',
    to: 'holes',
    button: "Now it's just holes",
    colors: ['#d9ecff', '#7a2f4a', INK, '#fff'],
    label: (t) => Math.round(85 * t) + '% holes',
    expected: 0.58,
    spread: 0.12,
    fact: 'Cheese makers have a name for the holes. They call them eyes.',
    picture: pictures.cheese,
  },
  {
    id: 'laugh',
    question: 'When does a smile become a laugh?',
    from: 'smile',
    to: 'laugh',
    button: "Now it's a laugh",
    colors: ['#fff1a8', '#d1456b', INK, '#fff'],
    expected: 0.48,
    spread: 0.12,
    fact: 'People laugh about 30 times more often with others than when they are alone.',
    picture: pictures.laugh,
  },
  {
    id: 'mess',
    question: 'How many things on the floor make a room messy?',
    from: 'tidy',
    to: 'messy',
    button: "Now it's messy",
    colors: ['#e3f8e6', '#5a3a7a', INK, '#fff'],
    label: (t) => {
      const n = Math.round(30 * t);
      return n + (n === 1 ? ' thing' : ' things');
    },
    expected: 0.34,
    spread: 0.11,
    fact: 'One study found that people had more creative ideas in a messy room.',
    picture: pictures.mess,
  },
];
