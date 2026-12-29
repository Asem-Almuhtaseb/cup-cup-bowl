import pictures from '../pictures/day-7.js';
import { INK } from '../pictures/kit.js';

export default [
  {
    id: 'moon',
    question: 'When does a half moon become a full moon?',
    from: 'half',
    to: 'full',
    button: "Now it's full",
    colors: ['#4353b0', '#141a4a', '#fff', '#fff'],
    label: (t) => Math.round(50 + 50 * t) + '% lit',
    expected: 0.76,
    spread: 0.1,
    fact: 'In between, the moon has a funny name: gibbous.',
    picture: pictures.moon,
  },
  {
    id: 'tiger',
    question: 'When does a cat become a tiger?',
    from: 'cat',
    to: 'tiger',
    button: "Now it's a tiger",
    colors: ['#dff5e0', '#7b2f4a', INK, '#fff'],
    label: (t) => Math.round(4 * 50 ** t) + ' kg',
    expected: 0.55,
    spread: 0.11,
    fact: 'The DNA of a cat and a tiger is about 95% the same.',
    picture: pictures.tiger,
  },
  {
    id: 'sugar',
    question: 'How many sugars in your tea are too many?',
    from: 'sweet',
    to: 'too sweet',
    button: "That's too sweet",
    colors: ['#ffeccc', '#7a1f3d', INK, '#fff'],
    label: (t) => {
      const n = Math.round(10 * t);
      return n + (n === 1 ? ' sugar' : ' sugars');
    },
    expected: 0.4,
    spread: 0.11,
    fact: 'A can of cola has about 9 sugar cubes in it.',
    picture: pictures.sugar,
  },
  {
    id: 'hat',
    question: 'When does a hat become an umbrella?',
    from: 'hat',
    to: 'umbrella',
    button: "Now it's an umbrella",
    colors: ['#cfeaff', '#3f5f2a', INK, '#fff'],
    label: (t) => Math.round(25 + 125 * t) + ' cm wide',
    expected: 0.48,
    spread: 0.11,
    fact: 'The words sombrero and umbrella both come from old words for shade.',
    picture: pictures.hat,
  },
  {
    id: 'farm',
    question: 'When does a garden become a farm?',
    from: 'garden',
    to: 'farm',
    button: "Now it's a farm",
    colors: ['#fff0bf', '#6b2e52', INK, '#fff'],
    label: (t) => {
      const v = 20 * 1000 ** t;
      const p = 10 ** (Math.floor(Math.log10(v)) - 1);
      return (Math.round(v / p) * p).toLocaleString('en') + ' m²';
    },
    expected: 0.52,
    spread: 0.11,
    fact: 'More than 8 in 10 farms in the world are smaller than 3 football pitches.',
    picture: pictures.farm,
  },
  {
    id: 'walk',
    question: 'When is the shop too far to walk?',
    from: 'walk',
    to: 'drive',
    button: 'Too far to walk',
    colors: ['#e3f6dc', '#57307a', INK, '#fff'],
    label: (t) => {
      const k = 0.2 * 50 ** t;
      return k < 0.95 ? Math.round(k * 20) * 50 + ' m' : k.toFixed(1) + ' km';
    },
    expected: 0.58,
    spread: 0.1,
    fact: 'Most people walk about 5 km in an hour.',
    picture: pictures.walk,
  },
  {
    id: 'movie',
    question: 'When is a movie too long?',
    from: 'fine',
    to: 'too long',
    button: "That's too long",
    colors: ['#ffd9d9', '#23234f', INK, '#fff'],
    label: (t) => {
      const m = 60 + 5 * Math.round(42 * t);
      return Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60) + ' min' : '');
    },
    expected: 0.5,
    spread: 0.1,
    fact: 'Titanic lasts 3 hours and 14 minutes.',
    picture: pictures.movie,
  },
  {
    id: 'jeans',
    question: 'When are ripped jeans just broken?',
    from: 'fashion',
    to: 'broken',
    button: "Now they're broken",
    colors: ['#fbe3c5', '#5a2350', INK, '#fff'],
    label: (t) => {
      const n = Math.round(14 * t);
      return n + (n === 1 ? ' hole' : ' holes');
    },
    expected: 0.52,
    spread: 0.12,
    fact: 'Some shops charge more when the holes are already there.',
    picture: pictures.jeans,
  },
  {
    id: 'nap',
    question: 'When does a nap become sleep?',
    from: 'nap',
    to: 'sleep',
    button: "Now it's sleep",
    colors: ['#fff1c4', '#1e2558', INK, '#fff'],
    label: (t) => {
      const m = 5 + 5 * Math.round(47 * t);
      return m < 60
        ? m + ' min'
        : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60) + ' min' : '');
    },
    expected: 0.42,
    spread: 0.11,
    fact: 'NASA found that pilots were more alert after a nap of 26 minutes.',
    picture: pictures.nap,
  },
  {
    id: 'joke',
    question: 'How many times is the same joke funny?',
    from: 'funny',
    to: 'not funny',
    button: 'Not funny now',
    colors: ['#e7ffd9', '#7a2b1f', INK, '#fff'],
    label: (t) => {
      const n = 1 + Math.round(11 * t);
      return n + (n > 1 ? ' times' : ' time');
    },
    expected: 0.32,
    spread: 0.1,
    fact: 'The oldest joke we know is almost 4,000 years old. It is about a fart.',
    picture: pictures.joke,
  },
];
