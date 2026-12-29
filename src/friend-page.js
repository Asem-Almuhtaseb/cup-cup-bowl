// A friend link (/f/...) opens the same page as always; the game itself reads the link.
// Only the words that chat apps show next to the link are different.

const TITLE = 'Can you guess your friend?';
const DESCRIPTION =
  'Your friend stopped the line on 5 pictures. Guess where, and see how well you know them.';

const setContent = (words) => ({
  element: (element) => {
    element.setAttribute('content', words);
  },
});

export async function friendPage(url, env) {
  const page = await env.ASSETS.fetch(new URL('/', url));
  return new HTMLRewriter()
    .on('meta[property="og:title"]', setContent(TITLE))
    .on('meta[property="og:description"]', setContent(DESCRIPTION))
    .on('meta[property="og:url"]', setContent(url.origin + url.pathname))
    .transform(page);
}
