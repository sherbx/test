# Abdelrahman Mousa (`@sherbx`) — Static Portfolio

A dependency-free static developer portfolio website built with vanilla HTML5, CSS, and JavaScript, hosted on GitHub Pages.

- **Live Site:** https://sherbx.github.io/test/
- **Repository:** https://github.com/sherbx/test

## Features

- **Zero Build Pipeline:** Pure HTML5, CSS custom properties (HSL light/dark theme tokens), and vanilla JavaScript.
- **Interactive AutoPR Architecture Explorer:** 5-stage ARIA-accessible walkthrough (`Triage` → `Hybrid Retrieval` → `Plan & Patch` → `Sandbox Verify` → `Self-Repair / PR`) with keyboard navigation and retry-loop state feedback.
- **Repository Index & Filters:** Filter public GitHub repositories by origin (`All`, `Original`, `Forks`).
- **Light & Dark Theme:** Persistent theme preference stored in `localStorage` with pre-paint initialization.
- **Responsive & Accessible:** Mobile navigation drawer, skip-to-content link, reduced-motion support, and custom `404.html`.

## File Structure

```text
.
├── .nojekyll               # Bypass Jekyll processing on GitHub Pages
├── 404.html                # Custom self-contained 404 page
├── README.md               # Project documentation
├── index.html              # Semantic portfolio document
├── script.js               # Interactive controls and progressive enhancement
├── styles.css              # Design tokens, typography, layout, and responsive styles
└── assets/
    ├── autopr-visual.png   # Editorial architectural illustration
    ├── avatar-fallback.svg # Offline fallback monogram portrait
    └── favicon.svg         # Geometric AM monogram icon
```

## Local Preview

Serve the directory with any static HTTP server:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173/` in your browser.
