# Devine Cossie — 3D résumé

A scroll-driven 3D portfolio. A stickered 3D avatar sits behind the page; as you scroll, the camera moves from sticker to sticker, one per chapter of the résumé, then the works gallery slides in.

Built with React, TypeScript, React Three Fiber and framer-motion.

## Run it

```bash
cd web
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to web/dist
```

Pushing to `main` deploys to GitHub Pages (`.github/workflows/deploy.yml`).

## Where things live

| What | File |
| --- | --- |
| Landing text and corner labels | `web/src/App.tsx` |
| Résumé timeline | `web/src/ui/Resume.tsx` |
| Works gallery content | `web/src/data/works.ts` |
| Works gallery covers | `web/public/works/covers/` |
| Background colour, lights, camera | `web/src/scene/Scene.tsx` (constants at the top of each component) |
| Styles | `web/src/styles.css` |
| 3D avatar (exported) | `web/public/models/me.glb` |
| 3D avatar (Blender source) | `blender/devine.blend` |

## Updating the avatar

Edit `blender/devine.blend`, then export a GLB to `web/public/models/me.glb`. The site finds objects by name, so keep these:

- `Camera` with an animation clip named `CameraAction` (frame 0 = landing, frame 50·k = résumé stop k, last frame = works)
- `focus-0` (landing) and `focus-1` … `focus-5` (one per résumé entry, listed in `web/src/data/focusPoints.ts`)
- `focus-works` (works section)
- `eye1` / `eye2`: anything with "eye" in its name follows the cursor, so don't use "eye" in other object names

## License

The scene code is based on an MIT-licensed template (see `LICENSE`). The avatar, résumé content, logos and images are Devine Cossie's own.
