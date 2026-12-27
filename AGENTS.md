# AGENTS.md

## Scope
AI is used **only** to implement the Assignment 5 High-Fidelity Prototype.
**Never touch `A1/`–`A5/` folders.**

## Stack
- **Core:** Vite + React (JSX, no TypeScript) + Tailwind CSS + DaisyUI + Lucide Icons + Leaflet.js (OpenStreetMap).
- **PWA:** `app/public/manifest.json` + minimal service worker for fullscreen mobile testing.
- **Language:**
  - source code MUST be in **English**.
  - UI text MUST be in **Italian** localized in a i18n JSON file (see `app/src/i18n/it.json`).

## Structure
- `app/`: `package.json`, `vite.config.js` (GitHub Pages `base` path), `index.html`. Run npm commands here. The deploy workflow stays in `.github/workflows/`.
- `app/src/index.css`: Tailwind + DaisyUI theme/CSS variables (single source of truth for colors/fonts).
- `app/src/data/mockData.js`: All pre-stored routes, fountains, illumination %, badges, and copy (keep beginner-friendly).
- `app/src/store/useAppStore.js`: Persistent state via `localStorage` (versioned key + `try/catch` fallback + `resetDemoData()`).
- `app/src/components/`: Small, reusable UI blocks (`MobileShell`, `RouteMap`, `ErrorBoundary`, etc.).
- `app/src/views/`: Screens covering all 3 tasks.

## Core Tasks (End-to-End)
1. **Simple:** Post-run badge notification → share with granular privacy (Public/Friends/Private + toggle to hide pace/HR while sharing route/POIs) → visual confirmation.
2. **Moderate:** Today's suggested route (too long by default) → adjust sliders (distance, lighting %, fountains, sidewalk) → regenerate updates map & stats → start/finish/save run.
3. **Complex:** Pre-work setup (available time, lighting %, fountains) → glanceable high-contrast Active Run HUD → proactive AI obstacle alert after ~6s (+ discreet manual "Simulate Obstacle" trigger) → 1-tap accept safe detour → finish & save.

## Hard Constraints
- Mobile-first (`max-w-[430px]` centered on desktop, fullscreen on mobile), touch targets ≥ 44px, high contrast.
- All user edits persist across reloads (`localStorage`).
- Discreet **"Reset Demo Data"** button in Profile/Settings.
- Keep components clean and modular so non-expert teammates can edit text/styles/data easily.