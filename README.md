# edTuned Website

A React-based landing page for the edTuned concept: personalized education supported by AI and adaptive learning.

This repository contains the public-facing concept website, not the underlying learning-agent or assessment engine. The project originated as capstone and startup exploration.

## Technology

React, Vite, Tailwind CSS, Lucide icons and ESLint.

## Development

Install Node.js and run the following from the repository root:

```bash
npm ci
npm run dev
```

Vite prints the local preview address. Additional commands:

- `npm run lint`: run ESLint.
- `npm run build`: generate the static production site in `dist/`.
- `npm run preview`: preview the built site locally.

## Project structure

- [src/App.jsx](src/App.jsx): main landing page and interactions.
- [src/index.css](src/index.css): base styles.
- `vite.config.js` and Tailwind configuration: build and styling setup.
- `.github/`: repository automation configuration.

**Project case study:** [edTuned](https://chaudharysk.github.io/projects/edtuned.html).
