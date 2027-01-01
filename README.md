# NightWind Ops website

The company website: Home, STRATA-Books, STRATA-Pulse, Cyber Security, AI & Apps and Contact.
Built with React, Vite and Tailwind CSS.

## Run it locally

Needs Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Run it with Docker

```sh
docker build -t nightwindops-website .
docker run --rm -p 8080:8080 nightwindops-website
```

Open http://localhost:8080. The container serves plain files with nginx and needs no environment variables.

## Checks

```sh
npm run lint    # type check
npm run build   # production build in dist/
```

## Where things are

| Path | What it holds |
|---|---|
| `src/data/site.ts` | Contact details, menu, clients, features and services |
| `src/pages/` | One file per page |
| `src/components/` | Shared sections and the scroll transitions |
| `src/motion.ts`, `src/router.ts` | Entrance animations and page changes |
| `public/` | Logo, wallpaper and product screenshots (demo data) |
| `index.html`, `*/index.html` | Title and description for each page |

To add a page: create its folder with an `index.html`, add it to `vite.config.ts`, and add it to `PAGES` in `src/App.tsx`.

The contact form opens the visitor's email app. It does not send anything to a server.
