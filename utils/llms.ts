import { getAllPosts } from '@/utils/blogApi';
import { localeNames, localePath, prefixedLocales, type Locale } from '@/i18n/config';
import type { Post } from '@/types';

// /llms.txt and /llms-full.txt (https://llmstxt.org): a plain Markdown map of
// the site for language models. Built from the same posts and facts as the
// pages, so it can't drift from them. Keep every statement here true: these
// files are read as the authoritative description of Zoomment.

const BASE_URL = 'https://zoomment.com';

const ENGLISH_NAMES: Record<Locale, string> = {
  en: 'English',
  hy: 'Armenian',
  ru: 'Russian',
  zh: 'Chinese',
  es: 'Spanish',
  ar: 'Arabic',
};

const SNIPPET = `<div
  id="zoomment"
  data-theme="light"
  data-language="en"
  data-gravatar="monsterid"
  data-emotions="❤️,😀,🪄,🥸,💡,🤔,💩,😢"
  data-visitors="true"
></div>
<script src="https://cdn.zoomment.com/zoomment.min.js"></script>`;

// Guides first; the rest are articles and announcements.
const isGuide = (post: Post) =>
  post.slug.startsWith('step-by-step') || post.slug.startsWith('guide');

const postLink = (post: Post) =>
  `- [${post.title}](${BASE_URL}/blog/${post.slug}): ${post.excerpt}`;

const header = () => `# Zoomment

> Zoomment is a free, open-source comment widget for any website: static sites, blogs and web apps. You add it with one \`<div>\` and one \`<script>\` tag. Readers comment with just a name and an email, with no GitHub or social account. There are no ads and no paid plans; it is funded by donations.

Key facts:

- Free for every site. There is no paid plan and no feature is held back.
- Open source: the widget, the server and the website are at https://github.com/zoomment. It can be self-hosted with Node.js and MongoDB.
- Readers don't need an account. They enter a name and an email; the email is never shown to others. They can optionally sign in with a 6-digit code sent by email to get a Verified badge. No passwords.
- Features, all in the same snippet: comments, replies, emoji reactions to the page (the site owner chooses the emoji), upvotes and downvotes on comments, page view counts, an email to the site owner for each new comment, and an RSS feed of a site's comments.
- Site owners moderate from inside the widget on their own site: sign in, connect the site once with a \`<meta name="zoomment">\` tag, then a Dashboard button lists pages and comments, with search and delete. There is no separate admin website.
- Widget languages: English (\`en\`), Armenian (\`hy\`), Western Armenian (\`hyw\`), Russian (\`ru\`), Chinese (\`zh\`), Spanish (\`es\`) and Arabic (\`ar\`, right-to-left).
- Themes: \`light\` (default), \`dark\` and \`black\`.

## Install

Paste this where the comments should appear. That is the whole install; no build step, plugin or backend.

\`\`\`html
${SNIPPET}
\`\`\`

All attributes are optional:

- \`data-theme\`: \`light\`, \`dark\` or \`black\`.
- \`data-language\`: one of the language codes above. It translates the widget's interface, not the comments.
- \`data-gravatar\`: the Gravatar style for commenters without one, such as \`monsterid\` (default), \`identicon\`, \`retro\`, \`robohash\`, \`mp\` or \`blank\`.
- \`data-emotions\`: comma-separated emoji for page reactions. Leave it out or empty to hide reactions.
- \`data-visitors\`: \`"true"\` shows the page view count.
- \`data-ignore-language\`: \`"true"\` (or a list such as \`"en,fr"\`) ignores a language code at the start of the path, so \`/en/post\` and \`/fr/post\` share one set of comments, reactions and views.
`;

const links = (posts: Post[]) => {
  const guides = posts.filter(isGuide);
  const articles = posts.filter((post) => !isGuide(post));

  return `## Docs

${guides.map(postLink).join('\n')}

## Pages

- [Homepage](${BASE_URL}/): the live widget running on the page, and the snippet to copy.
- [Benefits](${BASE_URL}/benefits): every feature, all included in the free snippet.
- [Donate](${BASE_URL}/donate): how Zoomment is funded, through GitHub Sponsors and Open Collective.
- [Privacy policy](${BASE_URL}/privacy-policy): what data is collected, why, how long it is kept, and how to delete it.
- [Source code](https://github.com/zoomment): the widget, the server and this website.

## Optional

${articles.map(postLink).join('\n')}
- [Full text of every guide and article](${BASE_URL}/llms-full.txt)
- The homepage, Benefits and Donate pages are also available in ${prefixedLocales
    .map(
      (locale) =>
        `${ENGLISH_NAMES[locale]}, ${localeNames[locale]} (${BASE_URL}${localePath(locale, '/')})`
    )
    .join('; ')}. The blog is in English only.
`;
};

export const llmsTxt = () => `${header()}\n${links(getAllPosts())}`;

// Posts link to each other with site paths ("](/blog/…)"); outside the site
// those need the domain.
const absoluteLinks = (markdown: string) =>
  markdown.replace(/\]\(\/(?!\/)/g, `](${BASE_URL}/`);

export const llmsFullTxt = () => {
  const posts = getAllPosts();
  const bodies = posts.map(
    (post) =>
      `---\n\n# ${post.title}\n\nSource: ${BASE_URL}/blog/${post.slug}\n\n${absoluteLinks(post.content.trim())}\n`
  );
  return `${header()}\n${links(posts)}\n${bodies.join('\n')}`;
};
