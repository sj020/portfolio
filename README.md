> ✨ **This site is fully vibe coded.** Every line was written with AI (Claude), from the design mockups to the code and the deployment setup.

# Sidhant Jain · Portfolio

My personal portfolio: who I am, where I've worked, what I've built and what I write about.

**Live site:** https://sj020.github.io/portfolio/

## Features

- **Pages:** About, Experience (timeline), Projects (with filters), Blog and Contact
- **Light and dark mode:** follows the visitor's system setting, with a toggle in the header that is remembered across pages
- **Subtle motion:** sections fade up on load and cards lift on hover; all of it switches off for visitors who prefer reduced motion
- **Responsive and accessible:** works on phones, keyboard friendly, with a skip link and good colour contrast in both themes
- **Fast:** static HTML with almost no JavaScript
- **Résumé download** in the header
- **Privacy-friendly analytics** with [GoatCounter](https://www.goatcounter.com) (no cookies, no banner)

## Tech stack

- [Astro](https://astro.build) static site generator
- Plain CSS with design tokens for both themes
- Google Fonts: Inter and Space Grotesk
- GitHub Pages, deployed with GitHub Actions

## Update the content

Everything on the site comes from one file: [`src/data/site.js`](src/data/site.js).

| To change | Edit in `site.js` |
| --- | --- |
| Headline, intro, contact links | `profile` |
| About text and the four stats | `about` |
| Jobs and education | `roles`, `education` |
| Projects and their links | `projects` (set `demo` to show a "Try live demo" button, `code` for a Code button) |
| Skills | `skills` |
| Blog posts | `blogs` (each needs `title`, `summary`, `date` as `YYYY-MM-DD` and `url`) |
| Analytics | `goatcounter` (your site code; empty turns it off) |

Files such as the résumé or a headshot go in [`public/`](public/). Set `resumeUrl` or `photo` in `profile` to their file names.

## Run locally

Needs Node.js 22 or newer.

```sh
npm install
npm run dev      # http://localhost:4321/portfolio/
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## Deployment

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes it to GitHub Pages. In the repository settings, Pages is set to deploy from **GitHub Actions**.

To use a custom domain later, set `site` in [`astro.config.mjs`](astro.config.mjs) to the domain, remove `base`, and add the domain under Settings › Pages.
