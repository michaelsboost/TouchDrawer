# TouchDrawer 2.2 user guide

## Workspace
The left dock selects drawing and editing tools; the right dock shows actions for the current selection. The bottom panels expose Animate, Layers, Styles, Properties, Media and History. Drag panel handles to adjust available workspace. Use Pan to navigate, zoom and fit the artwork or canvas.

## Drawing and editing
- Select: choose objects, enable multi-select, duplicate, delete, group or ungroup.
- Draw / Edit: create freehand paths, shapes and text. Use Styles to adjust fill, stroke and opacity.
- Transform: move, scale, rotate and adjust the transform origin. Use Snap and Arrange for alignment.
- Nodes: select a path, select one or several nodes, drag nodes or Bézier handles, add or delete nodes, and choose corner, smooth or symmetric behavior. Convert eligible shapes to paths first.
- Boolean operations: combine overlapping shapes using union, subtraction, intersection or exclusion. Live Boolean groups retain operands; Convert to path flattens eligible Boolean results. Release restores operands where available.
- Layers: reorder, rename, hide, lock and organize objects in groups. Select a child in the layer tree to edit it independently.

## Text and media
Create text with the text tool. Convert to path requests actual font outlines; unavailable fonts may require a compatible substitute or an accessible font resource. Outline conversion is not equivalent to rasterizing text. Keep a copy if you need editable wording later.

Import artwork in Media. Select a bitmap and choose Trace image. Choose monochrome or color tracing, scan count, threshold and detail where available. Review the preview before tracing. Inspect the resulting paths with Nodes; a visually jagged contour alone does not establish whether an object is raster or vector. Higher detail can increase path complexity.

## Non-destructive appearance
Styles controls paint and effects; Properties exposes geometry modifiers. Effects can include blur, shadows and color adjustments. Blend modes such as Multiply and Overlay control compositing with underlying artwork. Modifiers can repeat, distort, reveal or fragment geometry (for example arrays, mirror, bend, twist, trim path, shatter and explode). Adjust parameters, toggle effects, reorder the stack or remove entries without intentionally changing the original geometry. Group support and text behavior depend on the operation; inspect results before export.

## Animation
Open Animate. Tweening interpolates between keyframes; Drawing frames stores frame-specific artwork. Set the playhead, select an object, add a keyframe or enable Auto key, and change properties at another time. Play or scrub to preview. Select multiple keys to retime them together; easing controls interpolation. Onion skinning displays neighboring poses or drawings.

## Motion effects
Use particle emitters, motion trails and animated modifiers for procedural motion. Preview the result on the timeline before exporting.

## Saving and export
Save an editable project before exporting. Choose the desired artwork or animation format in Export, configure dimensions and timing as applicable, and inspect the resulting file in an independent viewer. SVG is appropriate for vector artwork; raster formats render pixels. Keep the project file to retain editable animation, effects and animation data.

## PWA and troubleshooting
Use a supported browser over HTTPS (localhost is suitable for development). Install through the browser when offered. External fonts, tracing dependencies and media search can require connectivity; full offline operation is not yet verified. If an operation fails, preserve the project and report the exact steps, browser, device and expected result.


## Web animation exports

Choose an available engine, preview the result and set Once or Loop. TouchDrawer is the native option for motion graphics and audio. Other engines are disabled when known incompatible features are detected. See [animation exports](EXPORTS.md) for details and limits.

### Deselecting keyframes
Tap empty space in an animation track to clear keyframe selection and seek, or use the Deselect keyframes (X) button to clear selection without seeking. The ruler slider preserves selection.


Demo artwork starts unlocked. Use the Layers panel to lock or unlock objects and groups as needed.

### Animation repeat
Tap the repeat icon on an animated object or property row. Choose Once, Loop, Ping-pong or Count (total cycles), optionally set a custom range, and apply. Native web playback is required for repeated tracks.


Select adjacent path nodes and tap Add node to split their connecting segments. New shapes remember explicitly edited fill, stroke and stroke width; open drawing tools use fill as visible ink when stroke is none.

Particle emitters sample animated reveal progress and emitter transforms at particle birth time. Adding a modifier does not interrupt interpolation of other matching modifiers.

### Heart Flight
The Motion graphics gallery combines Follow Path, Path Reveal, Magic particles and Motion Trail in one editable paper airplane study. Lava Lamp and Destruction Effects remain separate.

### Follow Path
Select an object or group, add Follow Path, choose a guide path and animate Progress from 0 to 100. Orient to path follows the tangent; rotation offset adjusts the forward direction.

## Video editing

Import a video through Media and place it in the composition. Select the video to edit its geometry, timeline placement, source trim, playback speed, volume and mute state. Use the timeline clip controls to split or trim footage. Video framing controls adjust the footage inside its frame independently of the outer object transform. Double-click a selected, unlocked video to enter framing mode; use the framing controls or touch gestures to reposition and scale the footage. Preview the result before export.

Use track visibility, lock and mute controls where available to manage the timeline. Keep the original media accessible; relink missing sources when requested.

## Dynamic counters

Select an editable text object and add a Counter modifier. Configure the rate and timing, then play or scrub the timeline to inspect the changing text. The Every life counts demo uses a timeline-driven counter at an estimated 2,736 land animals per second and includes editable attribution text. Open the demo to inspect its settings or use Play preview in the gallery.

## Fullscreen preview

Select the fullscreen icon beside Donate to preview the composition without editing tools. Tap the composition to play or pause. While paused, the centered overlay offers jump to beginning, play and jump to end; the upper-right control exits fullscreen. Controls disappear immediately during playback without resizing the artwork. Native fullscreen is used where available, with an in-app fallback. Desktop users can also use Space and Escape.

Fullscreen preview is suitable for presentations and device screen recording. Screen recording is handled by the operating system and may have its own audio and quality restrictions. For a rendered file, use Export instead.

See [exports](EXPORTS.md) for video encoding requirements and [audio timeline](AUDIO-TIMELINE.md) for audio limitations.

## Color picker and eyedropper

Tap the color square to open or close the picker. Edit the adjacent text field directly using HEX (`#ff6600`), RGB (`rgb(255, 102, 0)`), HSL (`hsl(24, 100%, 50%)`), alpha variants or named CSS colors such as `coral`. Valid entries are normalized for display; invalid entries retain the previous valid color. Use the opacity slider where available and saved swatches for repeated colors.

Tap the eyedropper beside the field and select a visible color on the artwork. Composition sampling is intended to work across layers, including animated artwork at the current playhead. If sampling fails, check that the media is loaded and accessible. Chroma Key has a dedicated source-footage sampling mode.

## Green screen and video modifiers

1. Import a video and move the playhead inside its clip.
2. Select the video, open Modifiers and add Chroma Key.
3. Choose the background color using the swatch, text field or source-video eyedropper.
4. Adjust Similarity to remove matching colors, Edge softness to soften transitions, Spill suppression to reduce unwanted key-color reflections, and Edge refinement to adjust the matte boundary.
5. Place artwork or footage beneath the keyed video to replace the background. Toggle modifier visibility to compare with the original without deleting settings.

The native modifier controls support collapsing, visibility, reordering, duplication and removal. Compatible video effects include arrays, mirror, twist, bend, taper, bulge/pinch, pucker & bloat, perspective, round corners, Follow Path, fracture, explode, shatter and crumble. Combine them with Chroma Key for motion graphics. Some vector-only or unfinished raster effects remain unavailable for video. GPU warps require WebGL, fragments are bounded by the video frame, and not every cross-category ordering produces a different result.

Original media remains unchanged. Good lighting and a uniform background help preserve edges; preview the result and inspect the exported file separately. See [exports](EXPORTS.md) for limitations.
