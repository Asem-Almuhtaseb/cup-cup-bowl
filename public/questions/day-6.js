import pictures from '../pictures/day-6.js';
import { INK } from '../pictures/kit.js';

export default [
  {
    id: 'chameleon',
    question: 'When does blue become green?',
    from: 'blue',
    to: 'green',
    button: "Now it's green",
    colors: ['#ffe6c7', '#4a2a63', INK, '#fff'],
    expected: 0.48,
    spread: 0.12,
    fact: 'Some languages, like Vietnamese, use one word for both colours.',
    picture: pictures.chameleon,
  },
  {
    id: 'frog',
    question: 'When does a tadpole become a frog?',
    from: 'tadpole',
    to: 'frog',
    button: "Now it's a frog",
    colors: ['#ffefc2', '#5b2a6e', INK, '#fff'],
    label: (t) => {
      const n = Math.round(1 + 15 * t);
      return n + (n > 1 ? ' weeks' : ' week');
    },
    expected: 0.62,
    spread: 0.11,
    fact: 'Frogs do not drink with their mouths. They drink through their skin.',
    picture: pictures.frog,
  },
  {
    id: 'glass',
    question: 'When is a glass full?',
    from: 'not full',
    to: 'full',
    button: "Now it's full",
    colors: ['#fff0b3', '#1f4f8f', INK, '#fff'],
    label: (t) => Math.round(100 * t) + '%',
    expected: 0.84,
    spread: 0.07,
    fact: 'An engineer would say the glass is too big.',
    picture: pictures.glass,
  },
  {
    id: 'shorts',
    question: 'When do shorts become trousers?',
    from: 'shorts',
    to: 'trousers',
    button: 'Now they are trousers',
    colors: ['#e4f4ff', '#8a3a1f', INK, '#fff'],
    label: (t) => Math.round(25 + 80 * t) + ' cm long',
    expected: 0.55,
    spread: 0.11,
    fact: 'There are names for the middle too: Bermudas, capris and three-quarters.',
    picture: pictures.shorts,
  },
  {
    id: 'wave',
    question: 'When is a wave too big to swim?',
    from: 'swim',
    to: 'no way',
    button: 'No way',
    colors: ['#ffe9c9', '#4a2a5e', INK, '#fff'],
    label: (t) => {
      const m = 0.2 * 60 ** t;
      return (m < 10 ? m.toFixed(1) : Math.round(m)) + ' m high';
    },
    expected: 0.52,
    spread: 0.11,
    fact: 'In 2020 a man surfed a 26-metre wave in Portugal.',
    picture: pictures.wave,
  },
  {
    id: 'crack',
    question: 'When do you need a new phone?',
    from: 'fine',
    to: 'new phone',
    button: 'I need a new one',
    colors: ['#e0f7ea', '#4b1f5c', INK, '#fff'],
    label: (t) => {
      const n = Math.round(24 * t);
      return n + (n === 1 ? ' crack' : ' cracks');
    },
    expected: 0.5,
    spread: 0.13,
    fact: 'It always falls on the side with the glass.',
    picture: pictures.crack,
  },
  {
    id: 'queue',
    question: 'How many people in front of you is too many?',
    from: 'wait',
    to: 'leave',
    button: "That's too many",
    colors: ['#fff3cf', '#2b5f7a', INK, '#fff'],
    label: (t) => {
      const n = 1 + Math.round(29 * t ** 1.2);
      return n + (n > 1 ? ' people' : ' person');
    },
    expected: 0.42,
    spread: 0.11,
    fact: 'The other queue always moves faster.',
    picture: pictures.queue,
  },
  {
    id: 'road',
    question: 'When does a road become a highway?',
    from: 'road',
    to: 'highway',
    button: "Now it's a highway",
    colors: ['#ffe4d1', '#26315f', INK, '#fff'],
    label: (t) => {
      const n = 1 + Math.round(11 * t);
      return n + (n > 1 ? ' lanes' : ' lane');
    },
    expected: 0.38,
    spread: 0.1,
    fact: 'The Katy Freeway in Texas is 26 lanes wide in some places.',
    picture: pictures.road,
  },
  {
    id: 'beard',
    question: 'When does stubble become a beard?',
    from: 'stubble',
    to: 'beard',
    button: "Now it's a beard",
    colors: ['#d9ecff', '#6a3a1c', INK, '#fff'],
    label: (t) => {
      const n = Math.round(60 * t);
      return n + (n === 1 ? ' day' : ' days');
    },
    expected: 0.36,
    spread: 0.1,
    fact: 'A beard grows about 1 cm a month.',
    picture: pictures.beard,
  },
  {
    id: 'guest',
    question: 'When has a guest stayed too long?',
    from: 'welcome',
    to: 'go home',
    button: 'Go home now',
    colors: ['#ffe0e0', '#1e4d4a', INK, '#fff'],
    label: (t) => {
      const n = Math.round(1 + 11 * t);
      return n + (n > 1 ? ' hours' : ' hour');
    },
    expected: 0.47,
    spread: 0.12,
    fact: 'Benjamin Franklin wrote that guests are like fish. After three days they smell.',
    picture: pictures.guest,
  },
];
