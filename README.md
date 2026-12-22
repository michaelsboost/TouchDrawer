# 🎨 TouchDrawer

**Open Source Creative Studio**

Free, open-source software for vector drawing, graphic design, animation, motion graphics and video editing on mobile and desktop.

TouchDrawer brings illustration, design, animation and multimedia production together in a mobile-first, browser-based workspace. Create everything from vector artwork and animated illustrations to motion graphics and video compositions.

![TouchDrawer promotional banner](imgs/promo.png)

[![Launch TouchDrawer](https://img.shields.io/badge/🚀_Launch-TouchDrawer-16a34a?style=for-the-badge)](https://michaelsboost.com/TouchDrawer/)
[![Version](https://img.shields.io/badge/version-2.2-ff2b75?style=for-the-badge)](https://github.com/michaelsboost/TouchDrawer)
[![MIT License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)](LICENSE.md)
[![Stars](https://img.shields.io/github/stars/michaelsboost/TouchDrawer?style=for-the-badge)](https://github.com/michaelsboost/TouchDrawer/stargazers)
[![Issues](https://img.shields.io/github/issues/michaelsboost/TouchDrawer?style=for-the-badge)](https://github.com/michaelsboost/TouchDrawer/issues) 
[![💚 Donate](https://img.shields.io/badge/💚_Donate-Support_Development-9333ea?style=for-the-badge)](https://michaelsboost.com/donate)

---

## ✨ What can you do?

- ✏️ **Draw** with freehand tools, shapes, text and editable Bézier paths.
- 🎨 **Design** with fills, strokes, gradients, layers, groups, Boolean operations and visual effects, with a shared color picker supporting direct CSS color entry and eyedropper sampling.
- 🖼️ **Import and trace** artwork, converting bitmap images into editable vector paths.
- 🎬 **Animate** with keyframes, easing, repeat controls, frame-by-frame drawing and onion skinning.
- ✨ **Create motion graphics** with particles, motion trails, path reveal, Follow Path, dynamic counters and procedural modifiers.
- 🎥 **Edit video** with timeline-based clips, trimming, splitting, transformations, masks, source audio controls and non-destructive Chroma Key background removal.
- 🧩 **Transform footage** with compatible stackable video modifiers, including arrays, mirror, perspective, bend, twist, fracture, shatter, explode and crumble.
- 🎵 **Work with audio** using a multitrack timeline, clip trimming, splitting and microphone recording.
- 🖥️ **Preview fullscreen** with tap-to-play and pause, instant overlay controls and distraction-free playback for presentations or screen recording.
- 🧩 **Explore editable demos** to learn animation, motion graphics, procedural effects and dynamic text.
- 📦 **Export** SVG, PNG, PDF, PNG sequences, GIF, MP4, WebM and web animations.
- 📱 **Create anywhere** with a responsive, touch-friendly browser workspace.

## 🔄 Coming from other creative software?

TouchDrawer combines familiar tools and workflows from vector graphics editors, graphic design software, 2D animation tools, motion graphics applications and video editors into one free, open-source creative studio.

Creative workflow| Similar software
| --- | --- |
Vector drawing and SVG editing| Adobe Illustrator, Inkscape, Affinity Designer, CorelDRAW
Graphic design and illustration| Figma, Canva, Adobe Express
Keyframe animation and motion graphics| Adobe After Effects, Rive, Cavalry
Frame-by-frame animation| Adobe Animate, Krita, OpenToonz, Synfig Studio, Pencil2D
Video editing and multimedia| CapCut, Adobe Premiere Pro, Kdenlive, Shotcut, OpenShot
Interactive and web animation| SVG/SMIL, CSS Animations, Web Animations API, GSAP

Whether you're working with Bézier paths, layers, masks, keyframes, easing, onion skinning, video clips or audio, TouchDrawer brings these familiar creative workflows together in a touch-friendly, browser-based workspace on mobile and desktop.

TouchDrawer is an independent project with overlapping capabilities, rather than a feature-for-feature replacement for every application listed above.

## 📚 Documentation

| Guide | What you'll learn |
| --- | --- |
| [User guide](docs/USER-GUIDE.md) | Drawing, editing, color controls, video modifiers and animation |
| [Audio timeline](docs/AUDIO-TIMELINE.md) | Audio clips, recording, trimming and synchronization |
| [Export guide](docs/EXPORTS.md) | Export formats, animation engines and compatibility |
| [Editable demos](json/README.md) | Example projects to open, explore and modify |
| [Architecture](docs/ARCHITECTURE.md) | Application state, rendering and engine internals |
| [Development guide](docs/DEVELOPMENT.md) | Source organization, builds and testing |

### Video export and compatibility

MP4 and WebM export use timestamp-based, offline frame encoding through WebCodecs rather than requiring the device to render and record in real time. Supported video clips can include their source audio, with trimming, playback speed, volume and mute settings respected. Native web animation also supports timeline audio.

Export availability depends on browser and codec support, device memory and project complexity. Video export requires a compatible secure browser and access to the container-writing libraries. Source video audio export should not be confused with full multitrack audio export. See the export guide for additional information.

## 🛠️ Run or build it yourself

With Node.js and npm installed, run from the repository directory:

```bash
npm install
npm run serve
```

Open `http://localhost:8081/` in your browser. The checked-in production build is ready to use without rebuilding.

After editing the source, regenerate the production files:

```bash
npm run build
npm run check
```

### 📱 Termux (Android)

```bash
pkg install nodejs-lts git
npm install
bash build-termux.sh
npm run serve
```

### 💻 KodeWeave

Import [touchdrawer-kodeWeave.json](touchdrawer-kodeWeave.json) to edit the self-contained application.

## 📂 Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | Live application entry point |
| `src/` | Readable application source |
| `dist/` | Optimized production assets |
| `docs/` | User and developer documentation |
| `json/` | Individual editable demo projects |
| `imgs/` and `svgs/` | Application artwork and assets |
| `build-termux.sh` | Reproducible build script |

The repository is both the application and its development environment. GitHub Pages serves the repository root directly.

## 🤝 Contribute

Feedback, bug reports and contributions are welcome. Start with the [architecture guide](docs/ARCHITECTURE.md) and [development guide](docs/DEVELOPMENT.md) to understand the application and its build process.

- Fork the repository and create a branch for your changes.
- Keep source code readable and document non-obvious behavior.
- Test changes on mobile and desktop where possible, including existing project compatibility.
- Run the build and checks before submitting a pull request.

When reporting a bug, include your browser, device, steps to reproduce and an example project if possible.

**[🐛 Report an issue](https://github.com/michaelsboost/TouchDrawer/issues) · [⭐ Star the repo](https://github.com/michaelsboost/TouchDrawer/stargazers)**

## 📄 License

TouchDrawer is free and open-source under the [MIT License](LICENSE.md).

## 👋 Creator

Created by **Michael Schwartz** · [michaelsboost.com](https://michaelsboost.com)

---

**🎨 TouchDrawer — Open Source Creative Studio**
