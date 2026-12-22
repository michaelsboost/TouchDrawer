# Unified audio timeline
Audio shares the animation ruler, zoom and playhead. Tap a clip to seek to its start; enable the existing multi-select toggle to select several clips. Drag selected clips together, or drag edges to trim one clip. The magnet enables frame, keyframe, playhead and clip-edge snapping. Same-track collisions are blocked during timeline dragging; separate tracks can overlap. An empty final lane accepts clips. Icon actions split, duplicate, move tracks, delete and join contiguous source segments. Import inserts at the playhead and chooses a free lane. Media > Audio offers local microphone recording, stop, preview, discard and insertion. Recording requires HTTPS or localhost, browser support and microphone permission. Native web animation supports timeline audio using clip timing. Browser and export regression tests remain required; track-level mixing and fades are not implemented.

## Contextual editing
Select audio to replace keyframe actions with audio actions. Tap an animation row or ruler to return to animation controls. Magnetic targets on every audio lane take priority over frame rounding within 12 CSS pixels. Source duration and same-track collision limits still apply. A guide marks exact alignment within the audio lanes.


Scrubbing the ruler or empty audio lane preserves selected clips and the audio toolbar. Split becomes available when the playhead is inside a selected clip.

## Embedded video audio

Video objects have their own source audio settings, including volume and mute. These are distinct from standalone audio clips in the audio timeline. Video placement, source trim and playback speed affect the timing of embedded audio. Preview the composition to check synchronization after editing footage.

## Audio in exports

| Output | Audio support |
| --- | --- |
| Native TouchDrawer web animation | Supported standalone timeline audio; browser autoplay and source access restrictions apply. |
| MP4 / WebM | Eligible embedded video source audio when Include source audio is enabled. Standalone timeline audio is not mixed into these files. |
| SVG, PNG, PDF, PNG sequence, GIF | No audio. |

The video exporter decodes eligible source media and mixes it offline into stereo audio at 48 kHz before encoding. Muted or hidden video objects and zero-volume sources are excluded by the source selection logic. Missing or undecodable media can stop export; disabling source audio produces a silent video instead. The audio mix has a 15-minute output limit. See [exports](EXPORTS.md) for browser and codec requirements.
