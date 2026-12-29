# Cup Cup Bowl

When does a cup become a bowl? Drag the line and stop where you think everybody else stops. The closer you are to the average, the more normal you are.

Every day there are ten new questions, the same for the whole world.

**Play it: https://play.cupcupbowl.workers.dev**

Built with JavaScript, Cloudflare Workers, D1 (SQLite), Vitest and Playwright.

<p align="center">
  <img src="docs/one-question.gif" width="280" alt="One question: the line moves, a cup becomes a bowl, and the floor falls where few people stopped" />
</p>

<p align="center">
  <img src="docs/screens.png" alt="Four screens: the start, a question, a player who fell, and the score at the end of the day" />
</p>

## How it is built

The game is a web page in plain JavaScript, without a framework and without a build step. The server is one small Cloudflare Worker with a D1 database (SQLite). There is no machine to look after, and it runs on the free plan.

```mermaid
flowchart LR
  player["Phone or computer"]

  subgraph cloudflare["Cloudflare"]
    files["Static files<br>page, pictures, questions"]
    worker["Worker<br>src/index.js"]
    database[("D1 database<br>answers and totals")]
  end

  player -- "open the game" --> files
  player -- "POST /api/answer" --> worker
  player -- "friend link /f/..." --> worker
  worker --> database
  worker --> files
```

What happens with one answer:

1. The browser sends the question, the answer (0 to 1000) and a random player code.
2. The Worker checks the site it comes from, the size, the speed (at most 300 answers a minute from one address) and every value.
3. It saves the answer and sends back what everybody answered.
4. The browser works out the score and lets the floor fall.

## The interesting parts

**One answer costs the same with 100 players and with 100,000.** Everybody wants to see everybody's answers, but reading all of them each time gets slower with every new player. So the sums of each question are kept ready in one row. That row is made new from the real answers only sometimes: with n players, the chance is 20 in n. So one answer reads about 20 rows, however many players there are. The price is that the sums can be a few percent behind, and nobody can see that. Code: [`src/answers.js`](src/answers.js)

**One answer for each player, without accounts.** The primary key of the table is the question and the player code together, so the database itself ignores a second answer. The code is random and says nothing about the person. Code: [`migrations/`](migrations/0001_answers_and_totals.sql)

**Friend links need no database.** A friend can guess where you stopped. Your five answers are packed into the link itself, in 17 characters. The Worker only changes the words that WhatsApp and other apps show next to the link. Code: [`public/game/friend-game.js`](public/game/friend-game.js)

**A bad connection is normal on a phone.** An answer that cannot be sent waits in the browser and is sent later. Code: [`public/game/api.js`](public/game/api.js)

**A new game has no players.** Until 30 people have answered a question, starter answers fill the gap. They are shown as pale people and named on the screen, so nobody is fooled. Code: [`public/game/score.js`](public/game/score.js)

**Every picture is a function.** `picture(0)` is a cup, `picture(1)` is a bowl, and it returns SVG as text. So the tests can draw all 100 pictures and look for mistakes. Code: [`public/pictures/`](public/pictures)

## What changed after people played it

| The problem                                                                  | What I changed                                        |
| ---------------------------------------------------------------------------- | ----------------------------------------------------- |
| Your finger covers the number while you drag.                                | The number is big and at the top.                     |
| The first version compared countries, with flags. It was hard to understand. | One average for everybody.                            |
| A friend said it was not fun.                                                | The floor falls, and a friend can guess your answers. |
| With only the falling floor, people did not get how well they did.           | One simple score: how normal you are, in percent.     |

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.19 or newer. You do not need a Cloudflare account.

```bash
npm install
npm run dev
```

Then open http://localhost:8787. The database is a local file.

There are two kinds of tests:

```bash
npm test
npm run test:browser
```

The first one checks the score, the friend links, all questions, and the server with a real local database. The second one plays the game in Chrome: a whole day, a friend link, no connection, and only the keyboard.

## Put your own copy online

```bash
npx wrangler login
npm run deploy
```

The first deploy makes the database too.

The free plan allows 100,000 Worker requests and 100,000 written rows a day. The page itself is free. One player sends ten answers a day, so there is room for a little under 10,000 players every day.

## Where is what

```
public/         everything the browser gets
  index.html
  style.css
  game/         rules, screens, falling floor
  questions/    ten questions for each day
  pictures/     one function for each picture
src/            the server
migrations/     the database tables
tests/
  game/         score, friend links, questions
  server/       the API with a real database
  browser/      a player in a real browser
wrangler.jsonc  the Cloudflare settings
```

This repository has the first ten days of questions. The live game has more.

## Next

- Run all tests on every push with GitHub Actions, and put the game online when they pass.

## Who made it

I made this game together with Claude, an AI assistant. Claude wrote the code and drew the pictures. I decided what the game should be, tried it with friends, and changed it until it worked. I use it to learn how a small cloud system is built, tested and put online.

You are welcome to read the code. Please ask me before you use the game, the questions or the drawings somewhere else.
