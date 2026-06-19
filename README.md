# Find Taru

Find Taru is a browser-playable hidden-object game prototype inspired by bright, dense mobile hidden-object games.

## Current Version

- One portrait hidden-object level
- 8 tappable hidden objects
- Bottom object tray
- Timer, progress, and coin UI
- Pause, restart, shop placeholder, hints, zoom, and pan
- Original generated raster scene and object icon assets
- Reproducible asset generation pipeline in `scripts/generate-assets.mjs`

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually:

```text
http://localhost:5173/
```

## Build

```bash
npm run build
```

The build runs `npm run assets` first, which regenerates the level scene and object icons under `public/assets/levels/taru-city/`.

## Notes

The art is original and does not copy assets from any existing hidden-object game. It follows the same broad production approach as mobile hidden-object games: a raster scene, separate tray icons, and coordinate-based hit zones.
