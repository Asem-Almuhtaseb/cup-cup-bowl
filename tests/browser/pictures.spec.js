import { expect, test } from '@playwright/test';

const DAYS = Array.from({ length: 10 }, (_, i) => i + 1);

// A browser forgives mistakes in SVG inside a page, but not in SVG that is used as an <img>.
for (const day of DAYS) {
  test(`all pictures of day ${day} are valid SVG`, async ({ page }) => {
    await page.goto('/robots.txt'); // any small page of the site
    const mistakes = await page.evaluate(async (number) => {
      const { default: questions } = await import(`/questions/day-${number}.js`);
      const found = [];
      for (const { id, picture } of questions) {
        for (let t = 0; t <= 1; t += 0.1) {
          const svg = `<svg xmlns="http://www.w3.org/2000/svg">${picture(t)}</svg>`;
          const document = new DOMParser().parseFromString(svg, 'image/svg+xml');
          const error = document.querySelector('parsererror');
          if (error) found.push(`${id} at ${t.toFixed(1)}: ${error.textContent}`);
        }
      }
      return found;
    }, day);
    expect(mistakes).toEqual([]);
  });
}
