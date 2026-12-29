// Saves an answer in the database (Cloudflare D1, which is SQLite) and adds up what everybody answered.
//
// Everybody who answers wants to see all the answers. Reading all of them every time gets slower and more
// expensive with every new player, so the sums for each question are kept ready in one row of `totals`.
//
// That row is not updated with every answer. It is made new from the saved answers:
//   - always, while a question has at most 20 players
//   - after that only sometimes: with n players the chance is 20 in n
// Making it new means reading n rows, so one answer costs about 20 rows, with 100 players or with 100,000.
// The sums can be a few percent behind. They are always right again after the next time.

const REBUILD_ROWS = 20;
const STEPS = 101; // the histogram counts the answers per 1%: 0, 10, 20, ... 1000

export async function saveAnswer({ question, value, player }, db, ctx) {
  // Rebuild when there are fewer players than this. It is a random number, and it is above n
  // with a chance of 20 in n.
  const rebuildBelow = Math.min(1e9, Math.ceil(REBUILD_ROWS / (1 - Math.random())));

  // One batch is one trip to the database and one transaction.
  const [inserted, totals, answers] = await db.batch([
    // One player counts once for each question. The first answer stays.
    db
      .prepare(
        `INSERT OR IGNORE INTO answers (question, player, value, created_at)
         VALUES (?1, ?2, ?3, unixepoch())`,
      )
      .bind(question, player, value),
    db
      .prepare(
        `SELECT players, sum, sum_of_squares AS sumOfSquares, histogram
         FROM totals WHERE question = ?1`,
      )
      .bind(question),
    // Gives no rows when it is not time to rebuild.
    db
      .prepare(
        `SELECT value, COUNT(*) AS count FROM answers
         WHERE question = ?1
           AND COALESCE((SELECT players FROM totals WHERE question = ?1), 0) < ?2
         GROUP BY value`,
      )
      .bind(question, rebuildBelow),
  ]);

  if (answers.results.length) {
    const result = addUp(answers.results);
    ctx.waitUntil(saveTotals(question, result, db)); // the player does not have to wait for this
    return result;
  }

  const [saved] = totals.results;
  const result = { ...saved, histogram: JSON.parse(saved.histogram) };
  if (inserted.meta.changes) addAnswers(result, value, 1);
  return result;
}

function addUp(rows) {
  const result = { players: 0, sum: 0, sumOfSquares: 0, histogram: Array(STEPS).fill(0) };
  for (const { value, count } of rows) addAnswers(result, value, count);
  return result;
}

function addAnswers(result, value, count) {
  result.players += count;
  result.sum += value * count;
  result.sumOfSquares += value * value * count;
  result.histogram[Math.round(value / 10)] += count;
}

/** Two requests can do this at the same time, so an older result never replaces a newer one. */
const saveTotals = (question, { players, sum, sumOfSquares, histogram }, db) =>
  db
    .prepare(
      `INSERT INTO totals (question, players, sum, sum_of_squares, histogram)
       VALUES (?1, ?2, ?3, ?4, ?5)
       ON CONFLICT (question) DO UPDATE SET
         players = excluded.players,
         sum = excluded.sum,
         sum_of_squares = excluded.sum_of_squares,
         histogram = excluded.histogram
       WHERE excluded.players > totals.players`,
    )
    .bind(question, players, sum, sumOfSquares, JSON.stringify(histogram))
    .run();
