# Development

## Run locally

From the repository root run `npm install` once, then `npm run serve` and open `http://localhost:8081/`. The server serves the root with HTTP caching disabled. No build step is required for the checked-in production files. Localhost supports service workers; use HTTPS for remote deployment. Existing service-worker caches may still need clearing during development.

## Source layout

- `src/index.html`: editor markup and Alpine bindings.
- `src/style.css`: editor layout, responsive panels and visual styles.
- `src/script.js`: engine modules, editor state, drawing, timeline, rendering and export functions.
- `src/player.js`: reference copy of the native export player; the exporter embeds its own string. Keep both synchronized.
- `touchdrawer-kodeWeave.json`: editable mobile project with corresponding HTML, CSS and JavaScript.
- `manifest.json`, `sw.js`: PWA metadata and same-origin cache.
- `imgs/`, `svgs/`: artwork and icons.

## Maintenance

Keep KodeWeave JavaScript and CSS synchronized with the web source. Preserve Alpine attribute expressions, SVG text whitespace and embedded assets. Avoid changing runtime behavior during formatting-only edits. External fonts, libraries and media searches may require connectivity.

Run `npm run check` for JavaScript syntax validation. Test on a touch device and desktop browser, including drawing, undo/redo, timeline playback, dock scrolling, Bouncing Ball and Walk Cycle SMIL, Destruction native export, Sound Timing audio, Once/Loop and standalone HTML. Test service-worker updates on a fresh and existing installation.

See [export internals](EXPORTS.md) and [user guide](USER-GUIDE.md).

## Production build

On Termux, install `nodejs-lts` and `git` with `pkg install nodejs-lts git`, then run `bash build.sh` from the repository. On desktop, use Node.js and Bash. The script installs Acorn and PostCSS if unavailable, runs `scripts/build.cjs`, then checks the source and production JavaScript syntax. No native compiler is required. The first dependency installation needs internet access.

The build recreates `dist/` with compact CSS and JavaScript, generates the live root index.html from src/index.html, and updates the root service worker. Shared assets and manifest remain at the root. JavaScript compaction preserves token spelling and line breaks needed for automatic semicolon insertion; no identifiers are renamed because the UI resolves expressions dynamically. CSS compaction preserves values and selectors. HTML is deliberately not minified to preserve text and template bindings. The production service worker cache name is derived from the built content. Serve the repository root over HTTPS (localhost is suitable for desktop development). Configure GitHub Pages to publish the root; dist/ contains generated assets only.

The script synchronizes the readable KodeWeave HTML, CSS and JavaScript from the development source, preserving its existing audio-context timeline visibility variant. `json/` contains snapshots of the eight gallery projects, not the KodeWeave application bundle. Update these snapshots when the gallery changes; the build does not regenerate them automatically.

The build does not alter the animation algorithms. Large embedded assets dominate JavaScript size; compaction alone does not remove them. Browser export and PWA lifecycle tests are still required before publication.
