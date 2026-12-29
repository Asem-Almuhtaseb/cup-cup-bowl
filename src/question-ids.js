// The ids of all questions, one line for each day. The server refuses answers to anything else.
// A test checks that this list and public/questions/ stay the same.

export const QUESTION_IDS = new Set(
  `
  egg vessel flock peak cake frame toast sofa battery voice
  night meal mansion late rich swan banana dress space tabs
  lake city hot hair dog tennis icecream brow ship lift
  round worm latte boot river alarm hug cloud tower newyear
  flamingo wool pizza sword tree essay lean bus cats secret
  chameleon frog glass shorts wave crack queue road beard guest
  moon tiger sugar hat farm walk movie jeans nap joke
  crow rat raisin pool forest stars jam bald stare laundry
  dot zebra loaf pencil wind famous rain cheese laugh mess
  octopus croc bag snowman call balloon fish robot paste loud
  `
    .trim()
    .split(/\s+/),
);
