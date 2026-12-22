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
| Export | `webBlockRC`, `webAnimationParts2`, `webDocumentRC`, `refreshWebRC` manage compatible web engines and preview. Raster exports render frames before encoding; MP4/WebM use WebCodecs and container writers. |
| Audio | `media69` stores timeline media; audio tools manage clip placement, trimming and playback. |
| UI | `src/index.html` contains bindings; `src/style.css` controls responsive layout and touch targets. |
| PWA | `manifest.json` and `sw.js` provide installation metadata and same-origin caching. |

## Data flow

User edits → project state → timeline evaluation → modifiers and SVG rendering → preview or export. Project JSON stores editable data, not a flattened animation. Native web export stores sampled SVG frames and can compress the payload; other engines have compatibility restrictions. See [exports](EXPORTS.md) for format details.

## Maintenance

Keep changes small and test the full editor, not only isolated functions. Preserve IDs and references between guide paths and followers. Avoid renaming identifiers referenced by markup. Test current-frame SVG/PNG, animation previews, actual encoding, repeat, audio and project reload. The native player reference in `src/player.js` must stay synchronized with the embedded exporter runtime.

## Video, counters and fullscreen

| Area | Implementation / responsibilities |
| --- | --- |
| Video objects | `video22` stores source and clip settings, including timeline start, source in/out, speed, mute, volume and framing. |
| Video frame rendering | `td32Frame` prepares video frames for the requested composition time; `td36Source` resolves media sources. |
| Dynamic text | Counter data is stored in `data21`; `counterToggle22` and `counterSet22` manage editable settings. Timeline-driven counters are evaluated against composition time. |
| Fullscreen | The fullscreen extension uses the existing stage, `play`, `seek`, `render` and `exportBounds`. It temporarily saves the editor view and preview range, and toggles an overlay without transitions. |
| Offline video export | `td37Muxer` loads the appropriate container writer. The renderer paints each frame, WebCodecs encodes timestamped frames, and the muxer assembles the final file. |
| Source audio export | Eligible `video22` sources are decoded and mixed with OfflineAudioContext, then encoded using AudioEncoder. `media69` standalone clips are not part of this video mix. |

```mermaid
flowchart TD
    A[Project state] --> B[Timeline evaluation]
    B --> C[Vector objects and modifiers]
    B --> D[Video frames]
    C --> E[Composition rendering]
    D --> E
    E --> F[Editor and fullscreen preview]
    E --> G[Timestamped export frames]
    G --> H[VideoEncoder]
    A --> I[Eligible video source audio]
    I --> J[Offline audio mix and AudioEncoder]
    H --> K[MP4 or WebM muxer]
    J --> K
```

Keep playback and export timing independent of rendering speed. Preserve media references and historical internal identifiers when refactoring; they may be used by bindings, project data and later method overrides. See [exports](EXPORTS.md) for codec and dependency details.

## Shared color controls and sampling

`sharedColor441` provides the common color control: a swatch opens the picker, one editable field accepts CSS color values, and a dedicated eyedropper starts sampling. Preserve opacity where supported; Chroma Key uses an opaque key color. Keep input validation, committed values and undo history consistent across callers.

Composition sampling uses a rendered artwork snapshot rather than editor handles and overlays. Chroma Key uses `tdVideoEye` and original video frames instead, so the removed background can still be sampled. Keep these sampling paths distinct and account for media availability, transforms and browser canvas security restrictions.

## Video modifier pipeline

Video modifiers use the native `mods81` stack and animated property evaluation. `tdMigrateKey` migrates legacy key settings. `tdKeyFrame` and `tdVideoKeyFrame` handle keyed video frames; `tdRasterWarp` handles texture warps, `tdFragmentFrame` creates textured fragments, and `tdVideoSpatial` handles spatial duplication. `tdVideoKinds` defines the supported video modifier types. Preserve original media and alpha throughout rendering.

Supported video modifiers include Chroma Key, Linear Array, Radial Array, Mirror, Twist, Bend, Taper, Bulge/Pinch, Pucker & Bloat, Perspective, Round Corners, Follow Path, Fracture, Explode, Shatter and Crumble. Vector-only and unfinished raster effects remain unavailable. GPU warps require WebGL; fragmentation is bounded by the video frame. Spatial duplication is handled separately from pixel effects, so arbitrary cross-category stack ordering is not guaranteed.

Modifier visibility must remain reversible and consistent with animation snapshots. Keep timeline ruler, tracks, playhead and clip coordinates aligned through zoom and scrolling. Reuse existing modifier headers and property controls instead of introducing parallel UI components.

## Contributor source map

| Area | Search for |
| --- | --- |
| Editor and geometry | `drawer()`, `TDCore`, `TDGeometry`, `tdApplyModifiers` |
| Animation evaluation | `TDAnimation`, `tdRepeatTime`, `tdSnapshot429`, `tdEvaluate429` |
| Media storage | `td25DB`, `td25Resolve` |
| Video painting | `td34Paint`, `tdVideoKeyFrame` |
| Color and raster effects | `sharedColor441`, `tdVideoEye`, `tdRasterWarp`, `tdFragmentFrame`, `tdVideoSpatial` |
| Export | `TDExport`, `td37Muxer` |

See [development](DEVELOPMENT.md) for maintenance and regression testing.
