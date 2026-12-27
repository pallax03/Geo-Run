# Geo-Run web application

The prototype uses React, Vite, Tailwind CSS, DaisyUI, Lucide and Leaflet. The interface is in Italian. Routes, obstacles and training data are simulated. Map tiles require a network connection.

## Development

Run these commands from this directory with Node.js 22.12 or later and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Settings and saved activities persist in local storage. Use the reset control in Settings to restore the demo data.

## Validation and deployment

```sh
npm run lint
npm run build
npm run preview
```

The build writes the static application to `dist/`. The relative base URL and hash routing support GitHub Pages under `/Geo-Run/`. The service worker runs in production builds.

The [Pages workflow](../.github/workflows/deploy.yml) runs on the temporary fork. Synchronising its main branch with app or workflow changes triggers deployment. Pull requests run validation only. A manual run on main can republish the current build.

## Source layout

- `src/views/` and `src/components/` contain screens and reusable controls.
- `src/data/` and `src/store/` contain demo data and persistent state.
- `src/i18n/it.json` contains interface text.
- `public/` contains the manifest and service worker.
