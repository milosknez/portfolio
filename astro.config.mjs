// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { existsSync } from 'node:fs';

// A case study is listed in the sitemap only once it is public (src/cases/<slug>.json exists).
/** @param {string} url */
const isPublicPage = (url) => {
  const match = new URL(url).pathname.match(/^\/work\/([^/]+)\/?$/);
  return !match || existsSync(new URL(`./src/cases/${match[1]}.json`, import.meta.url));
};

// Characters covered by the "latin" font files in src/assets/fonts.
const LATIN = [
  'U+0000-00FF', 'U+0131', 'U+0152-0153', 'U+02BB-02BC', 'U+02C6', 'U+02DA', 'U+02DC',
  'U+0304', 'U+0308', 'U+0329', 'U+2000-206F', 'U+20AC', 'U+2122', 'U+2191', 'U+2193',
  'U+2212', 'U+2215', 'U+FEFF', 'U+FFFD',
];

/** @param {string} file */
const latinVariant = (file) => ({
  src: /** @type {[string]} */ ([`./src/assets/fonts/${file}`]),
  weight: '100 900',
  style: /** @type {const} */ ('normal'),
  unicodeRange: /** @type {[string, ...string[]]} */ (LATIN),
});

export default defineConfig({
  site: 'https://milosknezevic.dev',
  integrations: [sitemap({ filter: isPublicPage })],
  build: {
    // One page, small stylesheet: inline it and save a render-blocking request.
    inlineStylesheets: 'always',
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-inter',
      fallbacks: ['sans-serif'],
      options: { variants: [latinVariant('inter-latin-wght-normal.woff2')] },
    },
    {
      provider: fontProviders.local(),
      name: 'Inter Tight',
      cssVariable: '--font-inter-tight',
      fallbacks: ['sans-serif'],
      options: { variants: [latinVariant('inter-tight-latin-wght-normal.woff2')] },
    },
  ],
});
