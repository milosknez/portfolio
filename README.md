# milosknezevic.dev

Personal site of Milos Knezevic, Webflow developer. A static [Astro](https://astro.build) site, served by Cloudflare.

## Change text, links or projects

Everything a visitor reads lives in one file: `src/data/site.ts`.

- Edit the text there, commit, push to `main`. Cloudflare rebuilds and publishes the site in about a minute.
- To add a project, put a 1600x1100 screenshot in `src/assets/work/`, import it at the top of `site.ts` and add an entry to `projects`. The counter on the cards and the "Three builds" line update on their own.
- Card colors: `tone-1`, `tone-2`, `tone-3`, `tone-blue`. `tone-2` is free for the next project.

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
