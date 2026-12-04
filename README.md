# kevinharder.com

Personal site built with Astro 7 as a static site.

## Stack

- Astro 7
- TypeScript 6 (required by the current Astro checker)
- `@astrojs/sitemap`
- Astro Fonts API for self-hosted Google Fonts
- `astro:assets` for optimized content images

There are currently no UI framework integrations or hydrated islands in the app. The site is mostly static HTML/CSS with one bundled client script for theme controls, scroll spy, reveal effects, copy-to-clipboard, and the starfield canvas.

## Requirements

- Node 22.23.4 or newer (CI uses Node 24)
- npm 10.8.2 or newer

## Scripts

- `npm run dev` - start local development server
- `npm run build` - produce static output in `dist/`
- `npm run preview` - preview production build locally
- `npm run check` - run Astro and TypeScript checks
- `npm run format` - format project files
- `npm run format:check` - verify formatting

## Architecture

- [`src/pages/index.astro`](./src/pages/index.astro) contains the homepage. [`src/pages/projects/`](./src/pages/projects/) and [`src/pages/blog/`](./src/pages/blog/) contain their section indexes and detail routes.
- [`src/layouts/BaseLayout.astro`](./src/layouts/BaseLayout.astro) owns metadata, JSON-LD, GTM, navigation, and the bundled site enhancement script.
- [`src/content/`](./src/content) contains typed data modules for profile, family, career, and navigation. The [Astro collections](./src/content.config.ts) read Markdown from [`src/content/projects/`](./src/content/projects/) and [`src/content/blog/`](./src/content/blog/).
- [`src/assets/images/`](./src/assets/images) contains images that should be processed by Astro's asset pipeline.
- [`public/`](./public) is reserved for passthrough assets that should keep stable URLs, such as favicons, verification files, social icons, and the hero background image.
- [`src/scripts/site-enhancements.ts`](./src/scripts/site-enhancements.ts) is imported from a script in `BaseLayout.astro` and bundled by Astro.
- [`src/styles/global.css`](./src/styles/global.css) contains the site-wide visual system and layout styling.

## Astro Notes

- Add a Markdown file to `src/content/projects/` to publish a project. Its filename becomes the URL slug. Frontmatter controls order, links, and whether the card appears on the homepage.
- Add a Markdown file to `src/content/blog/` with a title, summary, and `published` date in `YYYY-MM-DD` format. Use `draft: true` to keep it out of the homepage, blog index, generated routes, and [RSS feed](./src/pages/rss.xml.ts).
- [`astro.config.mjs`](./astro.config.mjs) configures Orbitron, Space Grotesk, and Space Mono. The shared layout registers the fonts with Astro's `<Font />` component, and browsers load the font files from the site’s own origin.
- Content images are imported from `src/assets/images` and rendered with `astro:assets`, which gives hashed URLs, dimensions, and optimized output during build.
- The old unused Preact island code was removed during the Astro 6 upgrade. If interactivity is added later, prefer plain Astro or vanilla client scripts unless a framework dependency is clearly justified.
- Astro 7 uses Vite 8 and Rolldown for builds. Use `npm run build -- --timings` to see where the build spends its time as the site grows.

## Verification

Before shipping changes, run:

- `npm run check`
- `npm run build`
- `npm run preview`

`npm audit` includes development dependencies such as the Astro checker and language server.
