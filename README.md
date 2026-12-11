# milosknezevic.dev

Personal site of Milos Knezevic, Webflow developer. A static [Astro](https://astro.build) site, served by Cloudflare.

## Change text, links or projects

Everything a visitor reads lives in one file: `src/data/site.ts`.

- Edit the text there, commit, push to `main`. Cloudflare rebuilds and publishes the site in about a minute.
- To add a project, put a 1600x1100 screenshot in `src/assets/work/`, import it at the top of `site.ts` and add an entry to `projects`. The counter on the cards and the "Three builds" line update on their own.
- Card colors: `tone-1`, `tone-2`, `tone-3`, `tone-blue`. `tone-2` is free for the next project.
- The CV is `public/Milos-Knezevic-CV.pdf`. Replace the file to update it. The links stay the same.

## Case studies

Each project has a page at `/work/<slug>/`. The list of pages is in `src/data/cases.ts`.

A page is either locked or public:

- **Locked.** The page exists only as an encrypted file, `public/locked/<slug>.bin`. A visitor sees a password field. With the right password the file is decrypted in their browser. The text and pictures are not readable in this repository or on the server, search engines are told not to index the page, and it is left out of the sitemap.
- **Public.** The page content is in `src/cases/<slug>.json` and is printed as normal HTML.

To make a locked page public:

```sh
CASE_PASSWORD='the password' npm run case:open <slug>
git add -A && git commit -m "Open the <slug> case study" && git push
```

The homepage card for that project then shows "View case study" on its own. The password is never stored in this repository. `scripts/lock.mjs` explains the file format and can also lock a page again (`pack`) or read one (`unpack`).

## Run it locally

Needs Node 22.12 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the site to ./dist
npm run preview  # serves ./dist
```

## Where things are

```
src/data/site.ts        all copy, links and projects
src/data/cases.ts       the case study pages and which of them are public
src/cases/              content of the public case study pages
src/pages/work/         the case study page template
public/locked/          encrypted case study pages
scripts/lock.mjs        locks and unlocks a case study page
src/components/         one file per section, markup and styles together
src/styles/global.css   colors, type, buttons, shared utilities
src/layouts/Base.astro  <head>: meta tags, fonts, social image, structured data
src/pages/index.astro   the page, plus JSON-LD for search engines and AI assistants
src/pages/llms.txt.ts   /llms.txt, generated from site.ts
public/                 favicon, social image, robots.txt, _headers
```

## Hosting

Cloudflare Workers with static assets, connected to this repository (Workers Builds).

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- `wrangler.jsonc` tells Cloudflare to serve `./dist`. Its `name` must match the Worker name in the dashboard.

## Fonts

Inter and Inter Tight are self-hosted from `src/assets/fonts` under the SIL Open Font License. The license files sit next to the fonts.
