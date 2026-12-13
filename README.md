# Sidhant Jain · Portfolio

Personal portfolio site built with [Astro](https://astro.build), deployed to GitHub Pages on every push to `main`.

## Edit content

All text, links and projects live in one file: [`src/data/site.js`](src/data/site.js).

- **Live demo links:** set `demo` on a project (e.g. News Genie) and the "Try live demo" button appears.
- **Résumé:** put the PDF in `public/` and set `resumeUrl` (e.g. `/portfolio/resume.pdf`).
- **Headshot:** put the image in `public/` and set `photo` (e.g. `/portfolio/headshot.jpg`).
- **Contact form:** set `formEndpoint` to a Formspree (or similar) URL; otherwise the form opens the visitor's email app.

## Run locally

```sh
npm install
npm run dev
```
