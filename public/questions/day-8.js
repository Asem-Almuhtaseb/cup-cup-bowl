import pictures from '../pictures/day-8.js';
import { INK } from '../pictures/kit.js';

export default [
  {
    id: 'crow',
    question: 'When does grey become black?',
    from: 'grey',
    to: 'black',
    button: "Now it's black",
    colors: ['#dff0ff', '#c2557f', INK, '#fff'],
    expected: 0.68,
    spread: 0.11,
    fact: 'One of the blackest materials ever made is called Vantablack. It takes in almost all light.',
    picture: pictures.crow,
  },
  {
    id: 'rat',
    question: 'When does a mouse become a rat?',
    from: 'mouse',
    to: 'rat',
    button: "Now it's a rat",
    colors: ['#fff0cf', '#3f5a96', INK, '#fff'],
    label: (t) => Math.round(6 + 24 * t) + ' cm long',
    expected: 0.46,
    spread: 0.11,
    fact: 'Rats laugh when they are tickled, but the sound is too high for people to hear.',
    picture: pictures.rat,
  },
  {
    id: 'raisin',
    question: 'When does a grape become a raisin?',
    from: 'grape',
    to: 'raisin',
    button: "Now it's a raisin",
    colors: ['#eaf6dc', '#2f6b4f', INK, '#fff'],
    label: (t) => {
      const n = Math.round(20 * t);
      return n + (n === 1 ? ' day' : ' days') + ' in the sun';
    },
    expected: 0.58,
    spread: 0.11,
    fact: 'You need about 4 kg of grapes to make 1 kg of raisins.',
    picture: pictures.raisin,
  },
  {
    id: 'pool',
    question: 'When does a bath become a pool?',
    from: 'bath',
    to: 'pool',
    button: "Now it's a pool",
    colors: ['#ffe3ec', '#1d5c63', INK, '#fff'],
    label: (t) => (1.5 * 12 ** t).toFixed(1) + ' m long',
    expected: 0.46,
    spread: 0.11,
    fact: 'An Olympic pool holds about as much water as 16,000 baths.',
    picture: pictures.pool,
  },
  {
    id: 'forest',
    question: 'When do some trees become a forest?',
    from: 'some trees',
    to: 'forest',
    button: "Now it's a forest",
    colors: ['#ffe9c2', '#2a3f80', INK, '#fff'],
    label: (t) => {
      const n = Math.round(1 + 69 * t ** 1.5);
      return n + (n > 1 ? ' trees' : ' tree');
    },
    expected: 0.52,
    spread: 0.11,
    fact: 'For the UN, the trees in a forest must be able to reach 5 metres.',
    picture: pictures.forest,
  },
  {
    id: 'stars',
    question: 'When is a restaurant good?',
    from: 'bad',
    to: 'good',
    button: "Now it's good",
    colors: ['#ffe0d2', '#21506b', INK, '#fff'],
    label: (t) => (1 + 4 * t).toFixed(1) + ' stars',
    expected: 0.7,
    spread: 0.08,
    fact: 'People buy most when a rating is between 4.2 and 4.5. A perfect 5 looks too good to be true.',
    picture: pictures.stars,
  },
  {
    id: 'jam',
    question: 'When does traffic become a traffic jam?',
    from: 'traffic',
    to: 'jam',
    button: "Now it's a jam",
    colors: ['#ffeedd', '#3c2a63', INK, '#fff'],
    label: (t) => 2 + Math.round(26 * t) + ' cars',
    expected: 0.52,
    spread: 0.11,
    fact: 'In 2010, a traffic jam near Beijing was 100 km long.',
    picture: pictures.jam,
  },
  {
    id: 'bald',
    question: 'When is a man bald?',
    from: 'has hair',
    to: 'bald',
    button: "Now he's bald",
    colors: ['#d8f6ee', '#8a3f2b', INK, '#fff'],
    label: (t) => {
      const h = 100000 * (1 - t) ** 2.2;
      const p = 10 ** Math.max(0, Math.floor(Math.log10(h || 1)) - 1);
      return (Math.round(h / p) * p).toLocaleString('en') + ' hairs';
    },
    expected: 0.62,
    spread: 0.11,
    fact: 'The ancient Greeks had a puzzle about this. It was called The Bald Man.',
    picture: pictures.bald,
  },
  {
    id: 'stare',
    question: 'When does looking become staring?',
    from: 'looking',
    to: 'staring',
    button: "Now it's staring",
    colors: ['#fff0d0', '#24416f', INK, '#fff'],
    label: (t) => {
      const n = Math.round(1 + 14 * t);
      return n + (n > 1 ? ' seconds' : ' second');
    },
    expected: 0.3,
    spread: 0.1,
    fact: 'In a London study, people liked eye contact that lasted about 3 seconds.',
    picture: pictures.stare,
  },
  {
    id: 'laundry',
    question: 'When do you have to do the laundry?',
    from: 'later',
    to: 'now',
    button: 'Do it now',
    colors: ['#e2f4ff', '#74411c', INK, '#fff'],
    label: (t) => {
      const n = 1 + Math.round(39 * t);
      return n + (n > 1 ? ' things' : ' thing');
    },
    expected: 0.5,
    spread: 0.12,
    fact: 'One sock will be missing at the end. Nobody knows why.',
    picture: pictures.laundry,
  },
];
