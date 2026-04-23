# Global Connect

Front-end demo of a marketplace connecting freelancers and clients. The project is a portfolio showcase highlighting UI, integration and React architecture skills.

## Stack

- **React 19** + **React Router 7**
- **Vite 8** (dev server, build, HMR)
- **Tailwind CSS v4** via `@tailwindcss/vite`
- **Three.js** for the interactive globe in the hero section
- **react-scroll** for anchor navigation
- **lucide-react** for icons
- **ESLint 9** (flat config) with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh`

## Requirements

- Node.js ≥ 20
- npm ≥ 10

## Installation

```bash
npm install
```

## Scripts

| Command           | Purpose                                                |
| ----------------- | ------------------------------------------------------ |
| `npm run dev`     | Start the dev server (HMR, host `0.0.0.0`)             |
| `npm run build`   | Build the production bundle into `dist/`              |
| `npm run preview` | Serve the production build locally                     |
| `npm run lint`    | Run static analysis with ESLint                        |

The dev server is exposed on `0.0.0.0` so it is reachable from another device on the local network (handy for mobile testing).

## Project structure

```
.
├── index.html              # HTML entry point + SEO / Open Graph / JSON-LD
├── public/
│   └── textures/           # Static assets (globe texture, favicon)
├── src/
│   ├── main.jsx            # React bootstrap
│   ├── App.jsx             # Route definitions
│   ├── index.css           # Tailwind + global styles
│   ├── layout/
│   │   └── DefaultLayout.jsx
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── SearchBar.jsx
│   │   ├── InteractiveGlobe.jsx   # 3D globe (Three.js)
│   │   └── ui/             # UI primitives (Button, Card)
│   ├── pages/
│   │   ├── landing/        # Hero, Categories, Projects, JoinUs
│   │   ├── browse/         # Search page (disabled in App)
│   │   └── legal/          # Legal notice
│   └── mocks/              # Fake data (projects, activities)
├── vite.config.js
└── eslint.config.js
```

## Routes

| Path                | Page           |
| ------------------- | -------------- |
| `/`                 | Landing page   |
| `/mentions-legales` | Legal notice   |

The `/recherche` route (`BrowsePage`) exists in the code but is commented out in `src/App.jsx` — uncomment it to expose the search page.

## Data

The project is 100% front-end: no API calls are made. Displayed content (projects, activities) comes from mock data generators in `src/mocks/`.

## Production build

```bash
npm run build
npm run preview
```

The `dist/` folder contains static assets and can be deployed to any static host (Vercel, Netlify, GitHub Pages, etc.).

## Author

**BUJAUD Kilyann** — [portfolio-kilyannb.vercel.app](https://portfolio-kilyannb.vercel.app/)
