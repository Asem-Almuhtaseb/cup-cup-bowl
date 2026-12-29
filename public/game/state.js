// Everything the game has to remember while the page is open. The other files read and change this one object.

export const state = {
  view: 'home', // 'home', 'friend-start', 'play', 'reveal' or 'end'

  // The daily game
  today: 0, // number of today: 0 is 29 December 2026
  day: 0, // the day on the screen: today, or yesterday
  questions: [], // its ten questions
  crowds: [], // everybody's answers to each question, see makeCrowd() in score.js
  answers: [], // your answers so far, from 0 (left) to 1 (right)

  // The friend game that is being played, or null:
  // { code, samePhone, questions, truth: the friend's answers, answers: your guesses }
  friend: null,

  // The question on the screen
  index: 0,
  line: 0.3, // where the line is now
  target: 0.3, // where your finger wants the line; it glides there
  touched: false, // have you moved the line yet?
  sending: false, // your answer is on its way to the server
  fall: null, // the falling floor, see startFall() in fall.js
};

/** The questions of the game that is being played. */
export const currentQuestions = () => (state.friend ? state.friend.questions : state.questions);

/** Your answers in the game that is being played. */
export const currentAnswers = () => (state.friend ? state.friend.answers : state.answers);

export const currentQuestion = () => currentQuestions()[state.index];
