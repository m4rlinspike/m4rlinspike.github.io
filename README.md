# Archive / 01

A static, monochrome archive built from HTML, CSS, and vanilla JavaScript. The pages make no third-party requests and use no analytics, remote fonts, or runtime framework.

## Pages

- `index.html` — the surface archive
- `public/about.html` — direct About page
- `public/vault.html` — the numbered story index
- `public/404.html` — the missing-record page
- `public/assets/archive.css` — local styles, including the CSS puzzle clue
- `public/assets/archive.js` — local puzzle and reveal behavior
- `public/robots.txt` and `public/humans.txt` — public discovery trails
- `docs/archive-walkthrough.md` — complete story and puzzle solutions

The GitHub Pages workflow builds with Vite and publishes `dist/`; Vite copies the pages and assets from `public/` without bundling a client framework. The About page is also available at the root URL.

## Local preview

Run `npm run dev` and open the local Vite URL. Run `npm run build` to generate the deployable static pages under `dist/`.
