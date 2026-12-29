-- One row for each answer. The primary key makes sure that a player counts once for each question.
CREATE TABLE answers (
  question TEXT NOT NULL,
  player TEXT NOT NULL,        -- a random code made by the browser, not a name
  value INTEGER NOT NULL,      -- 0 (the line is on the left) to 1000 (on the right)
  created_at INTEGER NOT NULL, -- seconds since 1970
  PRIMARY KEY (question, player)
) WITHOUT ROWID;

-- One row for each question: the sums, ready to use. src/answers.js says when they are made new.
CREATE TABLE totals (
  question TEXT NOT NULL PRIMARY KEY,
  players INTEGER NOT NULL,
  sum INTEGER NOT NULL,
  sum_of_squares INTEGER NOT NULL,
  histogram TEXT NOT NULL      -- JSON: 101 numbers, the count of answers for each percent
) WITHOUT ROWID;
