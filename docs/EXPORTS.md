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
SVG and PNG capture the playhead position when the dialog opens. Animated SVG is available under Web Animation. Raster animation formats sample the same static SVG renderer as native web playback. Browser video codec support and resource limits still apply. MP4 and WebM use timestamp-based WebCodecs encoding and can include eligible embedded video source audio. Standalone timeline audio is not included by this video encoder.

Raster exports retain a Save file again link for browsers that block automatic downloads. GIF uses bounded LZW compression. Web preview remains in the scroll flow on short screens.

Animation export previews sample the same SVG renderer as native web playback, start automatically, and support pause, resume and restart. Preview sampling is capped at 15 FPS; encoding uses the selected export FPS.

Export settings preview displays sampled SVG frames directly in an isolated-from-Alpine DOM stage rather than updating image URLs.

Native standalone HTML uses lossless GZIP compression when supported and beneficial. Compressed playback requires DecompressionStream. Large projects can still exceed device memory limits.

## MP4 and WebM encoding

Choose MP4 or WebM, set output dimensions, frame rate, bitrate and loop count, and enable Include source audio if needed. The encoder renders each composition frame at its intended timeline time, assigns explicit timestamps, and writes the encoded chunks to a media container. Encoding can take longer than the finished video duration; it does not require real-time playback.

| Format | Video codec | Audio codec (when enabled) |
| --- | --- | --- |
| MP4 | H.264 (AVC) | AAC |
| WebM | VP8 | Opus |

A compatible secure browser must provide WebCodecs VideoEncoder and VideoFrame; audio additionally requires AudioEncoder, AudioData and Web Audio decoding/offline mixing. The container writers are loaded on demand from jsDelivr (mp4-muxer 5.2.2 or webm-muxer 5.1.4). Network access may be required. Offline encoding refers to timing, not guaranteed network-independent operation.

Source audio is mixed from eligible visible, unmuted video objects with positive volume. Clip placement, trim, speed and volume are applied. The mix is stereo at 48 kHz and has a 15-minute output limit. Standalone audio timeline clips are not included in this pipeline. Native web animation remains a separate export path for supported timeline audio; do not assume it reproduces every video feature.

If encoding fails, check codec support, source availability and network access. Try the other container or lower resolution/frame rate if resource limits are encountered. If source audio cannot be decoded, use a supported source or explicitly disable source audio. There is no automatic real-time recorder fallback in this pipeline. Inspect the saved file independently for duration, framing, audio and synchronization. Fullscreen preview is not an encoded-file validation.

## Chroma Key and raster modifiers

Chroma Key removes matching background colors non-destructively during video frame rendering. Compatible raster modifiers can warp or fragment footage while retaining alpha for composition with underlying layers. The source video is not rewritten by these effects; final quality still depends on source footage, output dimensions, frame rate, bitrate and codec.

Preview the composition at several playhead positions, then inspect the actual exported file for correct key edges, transparency within the composition, fragment clipping, timing and modifier visibility. GPU texture warps require WebGL and fragments are currently bounded by the video frame. Spatial and pixel effects do not guarantee arbitrary cross-category stack ordering.

Transparency inside the composition does not imply an alpha-capable MP4 or WebM output. Do not assume standalone web engines reproduce all video modifiers; use the compatibility checker and test the chosen format. Browser and encoded-file regression testing is required before claiming full export parity for these effects. Existing audio limitations and codec requirements above still apply.
