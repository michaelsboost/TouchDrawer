# Development

## Run locally

From the repository root run `npm install` once, then `npm run serve` and open `http://localhost:8081/`. The server serves the root with HTTP caching disabled. No build step is required for the checked-in production files. Localhost supports service workers; use HTTPS for remote deployment. Existing service-worker caches may still need clearing during development.

## Source layout

- `src/index.html`: editor markup and native expression bindings.
- `src/style.css`: editor layout, responsive panels and visual styles.
- `src/script.js`: engine modules, editor state, drawing, timeline, rendering and export functions.
- `src/player.js`: reference copy of the native export player; the exporter embeds its own string. Keep both synchronized.
- `touchdrawer-kodeWeave.json`: editable mobile project with corresponding HTML, CSS and JavaScript.
- `manifest.json`, `sw.js`: PWA metadata and same-origin cache.
- `imgs/`, `svgs/`: artwork and icons.

## Maintenance

Keep KodeWeave JavaScript and CSS synchronized with the web source. Preserve x-* and event-binding expressions, SVG text whitespace and embedded assets. Avoid changing runtime behavior during formatting-only edits. External fonts, libraries and media searches may require connectivity.

Run `npm run check` for JavaScript syntax validation. Test on a touch device and desktop browser, including drawing, undo/redo, timeline playback, dock scrolling, Bouncing Ball and Walk Cycle SMIL, Destruction native export, Sound Timing audio, Once/Loop and standalone HTML. Test service-worker updates on a fresh and existing installation.

See [export internals](EXPORTS.md) and [user guide](USER-GUIDE.md).

## Production build

On Termux, install `nodejs-lts` and `git` with `pkg install nodejs-lts git`, then run `bash build-termux.sh` from the repository. On desktop, use Node.js and Bash. The script installs Acorn and PostCSS if unavailable, runs `scripts/build.cjs`, then checks the source and production JavaScript syntax. No native compiler is required. The first dependency installation needs internet access.

The build recreates `dist/` with compact CSS and JavaScript, generates the live root index.html from src/index.html, and updates the root service worker. Shared assets and manifest remain at the root. JavaScript compaction preserves token spelling and line breaks needed for automatic semicolon insertion; no identifiers are renamed because the UI resolves expressions dynamically. CSS compaction preserves values and selectors. HTML is deliberately not minified to preserve text and template bindings. The production service worker cache name is derived from the built content. Serve the repository root over HTTPS (localhost is suitable for desktop development). Configure GitHub Pages to publish the root; dist/ contains generated assets only.

The script synchronizes the readable KodeWeave HTML, CSS and JavaScript from the development source, preserving intentional project-specific behavior where supported. `json/` contains snapshots of the gallery projects, not the KodeWeave application bundle. Update these snapshots when the gallery changes; the build does not regenerate them automatically.

The build does not alter the animation algorithms. Large embedded assets dominate JavaScript size; compaction alone does not remove them. Browser export and PWA lifecycle tests are still required before publication.

## TouchDrawer 2.2 maintenance

The editable kodeWeave project includes the application HTML, CSS and JavaScript. Keep these synchronized with the repository source before generating production assets. Use readable formatting and comments for module responsibilities, data flow, timing assumptions and non-obvious compatibility constraints. Historical internal names do not represent the public release version; do not rename them solely to match 2.2.

The MP4/WebM exporter loads pinned mp4-muxer 5.2.2 and webm-muxer 5.1.4 scripts from jsDelivr and uses browser WebCodecs and Web Audio APIs. Test both successful dependency loading and actionable errors when dependencies or codecs are unavailable. See [architecture](ARCHITECTURE.md) and [exports](EXPORTS.md).

### Regression checklist

- Open existing project files and check media references, save/reload and undo/redo.
- Test video import, trim, split, framing gestures, playback speed, mute and volume on mobile and desktop.
- Test timeline track controls, counters, gallery previews and existing drawing and animation demos.
- Verify fullscreen enter/exit, instant overlay visibility, start/end controls, looping and return to the editor without losing the current playhead.
- Export MP4 and WebM with source audio enabled and disabled; verify the actual files in an independent player, including duration, frame timing, framing and audio synchronization. Test cancellation and unsupported codecs.
- Verify standalone audio in native web exports separately; do not assume MP4/WebM includes standalone audio tracks.
- Check the public app name, 2.2 launch branding, page title and description, generated assets and service-worker cache updates before publication.

The repository build commands above are retained from the existing development documentation. Confirm them against the current checkout after synchronizing the release source. Syntax validation alone is not a browser regression test.

## Extending shared components and modifiers

Reuse the shared color control (`sharedColor441`) and native modifier stack (`mods81`). Preserve the distinction between composition sampling and original-footage sampling. New video modifiers need actual raster rendering support before their controls are enabled; update compatibility checks, serialization and export behavior together. Keep legacy project migrations and historical internal identifiers intact.

Document intent, coordinate spaces, state ownership, timing, resource lifetime and compatibility constraints rather than repeating obvious syntax. Preserve extension wrapper order, embedded assets, license notices and reactive bindings. For formatting-only changes, compare parsed JavaScript structure and CSS/HTML semantics against the working baseline where practical. See [architecture](ARCHITECTURE.md) for the source map.

### Color, modifier and timeline regression checks

- Test the single editable color field with HEX, RGB, RGBA, HSL, HSLA and named colors; verify invalid input does not overwrite artwork, opacity is preserved where supported, and swatches open the picker.
- Sample vector paths, animated artwork, images, backgrounds and video with the composition eyedropper; separately sample original footage for Chroma Key. Test cancellation and unavailable media.
- Repeatedly disable and re-enable Chroma Key, including with animation snapshots; check undo/redo, duplication, removal, save/reload and legacy project migration.
- Stack supported raster modifiers and verify alpha, clipping, ordering limitations and WebGL availability. Ensure unsupported modifiers remain unavailable rather than silently doing nothing.
- Check ruler, playhead, clip edges, keyframes and END marker alignment at different zoom levels, scroll positions and viewport sizes.
- Compare preview, playback and actual exported files with keyed and fragmented footage. Test on mobile and desktop, including both themes where applicable.

The contributor formatting pass is not a substitute for runtime regression testing. Follow the contribution instructions in the [README](../README.md); no separate contribution guide is required.
