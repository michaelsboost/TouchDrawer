# Application architecture

TouchDrawer is a browser-based editor with a native expression-binding layer for its `x-*` markup. The application state is created by `drawer()` and exposed as `window.touchDrawer` after boot. Most editor behavior lives in `src/script.js`; later extensions augment earlier methods, so inspect the final method implementation as well as the original definition.

| Area | Entry points / responsibilities |
| --- | --- |
| Project | `TDProject.validate`, `snapshot`, `restore`: editable object tree, duration and project state; extensions add canvas, frame and audio data. |
| History | `TDHistory`: snapshots for undo/redo; commit before destructive edits. |
| Drawing | Object creation, selection, node editing and transformations operate on the SVG object tree. |
| Timeline | `seek`, `play`, keyframe methods and property tracks evaluate animation at a time in seconds. |
| Modifiers | Object modifier data (`mods81`) and animated property snapshots drive procedural effects, path following, reveal and trails. |
| Rendering | `svgString(false, time)` produces a static rendered frame; the editor also renders interactive selection overlays separately. |
| Export | `webBlockRC`, `webAnimationParts2`, `webDocumentRC`, `refreshWebRC` manage compatible web engines and preview. Raster exports render frames before encoding. |
| Audio | `media69` stores timeline media; audio tools manage clip placement, trimming and playback. |
| UI | `src/index.html` contains bindings; `src/style.css` controls responsive layout and touch targets. |
| PWA | `manifest.json` and `sw.js` provide installation metadata and same-origin caching. |

## Data flow

User edits → project state → timeline evaluation → modifiers and SVG rendering → preview or export. Project JSON stores editable data, not a flattened animation. Native web export stores sampled SVG frames and can compress the payload; other engines have compatibility restrictions. See [exports](EXPORTS.md) for format details.

## Maintenance

Keep changes small and test the full editor, not only isolated functions. Preserve IDs and references between guide paths and followers. Avoid renaming identifiers referenced by markup. Test current-frame SVG/PNG, animation previews, actual encoding, repeat, audio and project reload. The native player reference in `src/player.js` must stay synchronized with the embedded exporter runtime.
