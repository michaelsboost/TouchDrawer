# Animation exports

Open Export → Web Animation, choose an available engine, set Once or Loop, and inspect the preview before downloading. Native previews sample at up to 12 FPS; native exports use the project frame rate up to 60 FPS.

| Engine | Output | Notes |
| --- | --- | --- |
| TouchDrawer | Sampled SVG frames and JavaScript | Supports motion effects and timeline audio; maximum 1,800 frames and 96 million source characters. |
| SVG / SMIL | Native SVG animation | Compatible vector tracks; transform tracks may be split into nested groups. |
| CSS | CSS keyframes | Compatible vector tracks only. |
| Web Animations API | JavaScript element animations | Requires browser support for the animated properties. |
| GSAP | JavaScript timeline | Requires the external GSAP library. |

The compatibility checker blocks other engines for timeline audio, enabled modifiers and certain animated appearance properties. Additional warnings may appear before export. This is not a guarantee that every browser supports every SVG feature.

Native playback starts automatically without visible controls. A tap restarts playback and can enable sound when browser autoplay policy blocks it. Once playback holds the final frame. Audio clips retain start, trim, length and volume; remote audio URLs still require access.


## Developer entry points

- `webBlockRC`: compatibility checks.
- `webAnimationParts2`: engine-specific source generation.
- `normalizeSMILRC`: native SVG transform normalization.
- `webDocumentRC`: document assembly.
- `refreshWebRC`: preview object URL lifecycle.
- `src/player.js`: readable reference copy of the embedded native runtime.

Preserve whitespace inside SVG text, path data, CSS values and embedded JSON. Generated animation data is intentionally compact.



SVG, PNG, PNG sequence, GIF, MP4 and WebM open an artwork preview before export. Motion previews are sampled SVG artwork, not encoded media or audio. PDF uses print preview.

### Current-frame and rendered exports
SVG and PNG capture the playhead position when the dialog opens. Animated SVG is available under Web Animation. Raster animation formats sample the same static SVG renderer as native web playback. Browser video codec support and resource limits still apply. Video audio is not implemented in this encoder.

Raster exports retain a Save file again link for browsers that block automatic downloads. GIF uses bounded LZW compression. Web preview remains in the scroll flow on short screens.

Animation export previews sample the same SVG renderer as native web playback, start automatically, and support pause, resume and restart. Preview sampling is capped at 15 FPS; encoding uses the selected export FPS.

Export settings preview displays sampled SVG frames directly in an isolated-from-Alpine DOM stage rather than updating image URLs.

Native standalone HTML uses lossless GZIP compression when supported and beneficial. Compressed playback requires DecompressionStream. Large projects can still exceed device memory limits.
