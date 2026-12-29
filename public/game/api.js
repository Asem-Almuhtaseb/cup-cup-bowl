// Talks to the server. Answers that could not be sent wait on the phone until there is a connection.

import { playerCode, storage } from './storage.js';

const TIMEOUT = 6000;

/**
 * Saves one answer (0 to 1000).
 * Returns everybody's answers to that question, {} when the server says the answer is wrong,
 * or null when there is no connection and it is worth trying again.
 */
export async function sendAnswer(question, value) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT);
  try {
    const response = await fetch('/api/answer', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ question, value, player: playerCode() }),
      signal: controller.signal,
      keepalive: true, // also finish when the player closes the page
    });
    if (response.ok) return await response.json();
    if (response.status === 400) return {};
  } catch {
    // No connection, or too slow.
  } finally {
    clearTimeout(timer);
  }
  return null;
}

const waiting = storage.get('waiting') ?? [];

export function sendLater(question, value) {
  waiting.push([question, value]);
  storage.set('waiting', waiting);
}

let busy = false; // two of these at the same time could throw away an answer

/** Sends the waiting answers, one after the other, until one fails. */
export async function sendWaiting() {
  if (busy) return;
  busy = true;
  while (waiting.length && (await sendAnswer(...waiting[0])) !== null) {
    waiting.shift();
    storage.set('waiting', waiting);
  }
  busy = false;
}
