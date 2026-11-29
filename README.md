# 🎨 TouchDrawer

**Draw. Animate. Create. Anywhere.**

A powerful, mobile-first vector graphics and animation studio featuring advanced drawing tools, Bézier path editing, layer management, keyframe animation, frame-by-frame animation, motion graphics, and multiple export formats. Create illustrations and animations on any device, completely free and open-source.

![TouchDrawer promotional banner](imgs/promo.png)

[![Launch TouchDrawer](https://img.shields.io/badge/🚀_Launch-TouchDrawer-16a34a?style=for-the-badge)](https://michaelsboost.com/TouchDrawer/)
[![Version](https://img.shields.io/badge/version-2.0.0-ff2b75?style=for-the-badge)](https://github.com/michaelsboost/TouchDrawer)
[![MIT License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)](LICENSE.md)
[![Stars](https://img.shields.io/github/stars/michaelsboost/TouchDrawer?style=for-the-badge)](https://github.com/michaelsboost/TouchDrawer/stargazers)
[![Issues](https://img.shields.io/github/issues/michaelsboost/TouchDrawer?style=for-the-badge)](https://github.com/michaelsboost/TouchDrawer/issues)

**[🎨 Start creating](https://michaelsboost.com/TouchDrawer/) · [💻 View source](https://github.com/michaelsboost/TouchDrawer) · [💚 Donate](https://michaelsboost.com/donate)**

---

## ✨ What can you do?

- ✏️ **Draw** with freehand tools, shapes, text and editable Bézier paths.
- 🎨 **Design** with fills, strokes, gradients, layers, groups, Boolean operations and visual effects.
- 🖼️ **Import and trace** artwork, converting bitmap images into editable vector paths.
- 🎬 **Animate** with keyframes, easing, repeat controls, frame-by-frame drawing and onion skinning.
- ✨ **Create motion graphics** with particles, motion trails, path reveal, Follow Path and procedural modifiers.
- 🎵 **Work with audio** using a multitrack timeline, clip trimming, splitting and microphone recording.
- 📦 **Export** SVG, PNG, PDF, PNG sequences, GIF, MP4, WebM and web animations.
- 📱 **Create anywhere** with a responsive, touch-friendly browser workspace.

## 📚 Documentation

| Guide | What you'll learn |
| --- | --- |
| [User guide](docs/USER-GUIDE.md) | Drawing, editing, layers, effects and animation |
| [Audio timeline](docs/AUDIO-TIMELINE.md) | Audio clips, recording, trimming and synchronization |
| [Export guide](docs/EXPORTS.md) | Export formats, animation engines and compatibility |
| [Editable demos](json/README.md) | Example projects to open, explore and modify |
| [Architecture](docs/ARCHITECTURE.md) | Application state, rendering and engine internals |
| [Development guide](docs/DEVELOPMENT.md) | Source organization, builds and testing |

Export availability depends on browser capabilities and project complexity. Video export currently does not include timeline audio; native web animation supports timeline audio. See the export guide for details.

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
bash build.sh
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
| `build.sh` | Reproducible build script |

The repository is both the application and its development environment. GitHub Pages serves the repository root directly.

## 🤝 Contribute

Feedback, bug reports and contributions are welcome. When reporting a bug, include your browser, device, steps to reproduce and an example project if possible.

**[🐛 Report an issue](https://github.com/michaelsboost/TouchDrawer/issues) · [⭐ Star the repo](https://github.com/michaelsboost/TouchDrawer/stargazers)**

## 📄 License

TouchDrawer is free and open-source under the [MIT License](LICENSE.md).

## 👋 Creator

Created by **Michael Schwartz** · [michaelsboost.com](https://michaelsboost.com)

---

**🎨 TouchDrawer — Draw. Animate. Create. Anywhere.**
