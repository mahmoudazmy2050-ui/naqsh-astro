# Naqsh (Astro build)
Static Astro site, two pre-rendered pages: `/` (Arabic, RTL) and `/en/` (English, LTR) with hreflang.
Language switch uses a cross-document View Transition (`@view-transition`), no JS reload hack.
Lite mode, GSAP/Lenis motion and the Lottie star load only in full mode.
Build: `npm ci && npm run build`. Deploy: GitHub Pages via Actions (Settings > Pages > Source: GitHub Actions) or publish `dist/`.
Base path: `/naqsh-astro`. Change it in `astro.config.mjs` and `src/data/render.mjs` (BASE, ORIGIN) if the repo name changes.
