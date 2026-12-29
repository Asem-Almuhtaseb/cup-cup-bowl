// Plays the game like a person: with a finger on the line and a tap on the button.

import { expect } from '@playwright/test';

export class Player {
  constructor(page) {
    this.page = page;
    this.button = page.locator('#action');
    this.words = page.locator('.half.left'); // everything is written twice, see screen.js
  }

  /** Opens the game and waits until the questions are there. */
  async open(path = '/') {
    // Keep the text that would go to the share menu of the phone.
    await this.page.addInitScript(() => {
      navigator.share = async ({ text }) => {
        window.sharedText = text;
      };
    });
    await this.page.goto(path);
    await expect(this.button).not.toHaveText('Loading…');
  }

  sharedText = () => this.page.evaluate(() => window.sharedText);

  /** Taps the big button. The game ignores two taps right after each other, so wait a moment first. */
  async tap() {
    await this.page.waitForTimeout(400);
    await this.button.click();
  }

  /** Drags the line to a place from 0 (left) to 1 (right). */
  async drag(place) {
    // The line first moves once by itself. After that it waits for you.
    await expect(this.page.locator('#knob')).toHaveClass('waiting');
    const { width, height } = this.page.viewportSize();
    await this.page.mouse.move(width * 0.2, height * 0.6);
    await this.page.mouse.down();
    await this.page.mouse.move(width * (0.05 + 0.9 * place), height * 0.6, { steps: 5 });
    await this.page.mouse.up();
  }

  async answer(place) {
    await this.drag(place);
    await this.tap();
    await expect(this.button).toHaveText(/^(Next|See my score)$/);
  }

  /** Answers all questions, one for each place in the list. */
  async answerAll(places) {
    for (const place of places) {
      await this.answer(place);
      await this.tap();
    }
  }
}
