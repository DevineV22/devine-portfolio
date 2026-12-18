# CLAUDE.md

Notes for AI coding assistants working in this repo. See `README.md` for what the project is and where content lives.

- All front-end code is in `web/`; run npm commands there. Paths below are relative to `web/`.
- Checks: `npm run typecheck`, `npm run lint`, `npm run build`. There are no tests; verify visually with `npm run dev`.
- Architecture: `src/App.tsx` renders a fixed `<Canvas>` (3D background, `src/scene/Scene.tsx`) plus the scrolling HTML: hero → `src/ui/Resume.tsx` → `src/ui/Works.tsx`.
- `Scene.tsx` loads `public/models/me.glb` and scrubs its `CameraAction` clip with scroll. Résumé entries map in order to `FOCUS_POINTS` in `src/data/focusPoints.ts`; keep the entry count and the focus list in sync.
- Tunables (colours, lights, camera, depth of field) are plain constants at the top of each component in `Scene.tsx`.
- The site is English-only; there is no i18n layer.
- `vite.config.ts` uses `base: './'`; reference public assets via `import.meta.env.BASE_URL`.
- TypeScript is strict; the imperative Three.js code in `Scene.tsx` uses a few `any`s on purpose.
