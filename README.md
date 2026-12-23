# Tanmay Vishe | The Computer Room

A React 19 portfolio set in a Mumbai study at dusk. The desktop is a live HTML interface with a six-project explorer, résumé, contact links, terminal and memory game. No external asset requests or API keys are needed.

## Run locally

Use Node.js 22.12 or newer. On Windows, extract the project, open its folder and double-click **Start Portfolio.cmd**. The launcher installs locked dependencies if needed and opens a local Vite server. It does not publish anything.

Alternatively, run these commands in the project folder.

```sh
npm ci
npm run dev
```

Use `npm test` for layout and content checks, `npm run build` for the production bundle and `npm run preview` to serve that bundle locally. Host the resulting `dist/` directory on a static web server.

## Explore

- Click the monitor or keyboard to move in. Use Escape to close a window, then again to return.
- Toggle the lamp and string lights separately. The eye button labels objects. Swipe horizontally on a phone to move around the room.
- Try the cassette player, racing poster, cube, photos, books, notebook, mug and tower.
- Use Quick view to skip the room. Direct links include `#resume`, `#projects`, `#contact` and `#terminal`.

## Edit

| Path | Purpose |
| --- | --- |
| src/App.jsx | Room actions, navigation, audio and quick view |
| src/scene/ | Camera, WebGL material, lighting, hotspots and fallback |
| src/desktop/ | Desktop shell, SVG icons, windows and apps |
| src/audio/ | Original Web Audio music sequences and rain |
| src/data.js | Portfolio content, email, links and project summaries |
| public/room/ | Original generated room and landscape textures |
| public/documents/ | Downloadable résumé |
| tests/ | Node test runner checks |

## Rendering notes

The room uses one original image mapped onto a depth mesh in Three.js. A perspective camera provides subtle pointer parallax. HTML shares the same projection for the CRT. Without WebGL2, CSS handles the push-in and light switches. The scene supports a fixed viewpoint with limited movement. It is not a full walkable Blender room.

The concept was inspired by [Kayzee XP](https://github.com/lefotugrapher/kayzee-xp). No assets or source code were copied from that repository. Caveat is licensed under the SIL Open Font License in public/fonts.
