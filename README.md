# Forma Studio

Forma Studio is a small, browser-based identity maker for new businesses. Explore a visual direction by changing a name, tone, logo mark, and colour palette, then take the first draft with you as an SVG.

## Features

- Live wordmark and business-card previews
- Three visual tones and three original SVG marks
- Four colour palettes, with a one-click copy action
- Downloadable SVG logo
- Responsive navigation and accessible FAQ
- No account, backend, or design API required

The identity maker is intentionally a lightweight starting point. Its marks are assembled from a small set of original vector shapes; the project does not use AI or generate custom artwork.

## Get started

Requires Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/Sunil-V-Shetty/Forma-Studio.git
cd Forma-Studio
npm install
npm run dev
```

Vite prints the local development URL. Create and preview a production build with:

```bash
npm run build
npm run preview
```

## Project structure

```text
index.html             Vite entry document and page metadata
src/
  main.jsx             React application entry point
  FormaStudio.jsx      Page content and interactive identity maker
  formastudio.css      Responsive visual system and component styles
  base.css             Global reset and keyboard focus styles
public/
  favicon.svg          Forma Studio icon
vite.config.js         Vite and React configuration
```

## Technology

- React 19
- Vite 8
- Plain CSS and inline SVG

Google Fonts load when a network connection is available; local system-font fallbacks are included.
