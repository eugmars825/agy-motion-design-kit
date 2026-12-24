---
name: md-motion-router
description: "Choose the right engine from 15 open-source motion design repos (@alexpursue): affectui, anime, blender, lottie-web, konva, motion, lume, manim, gifenc, remotion-dev/skills, ola, two.js, motion-canvas, shifty, and TweenJS (/md-motion-router)."
---

# `/md-motion-router` — 15 Open-Source Motion Design Engines

Source: `@alexpursue` — *"15 open-source repos that turn your AI agent into a motion designer."*

## Complete 15-Repo Decision Matrix

| # | Repository | Package | Best Use Case | Slash Command | Local Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `flohoeller/affectui` | shadcn / React | AI agent UI motion (trees, tool calls, traces, approvals) | `/md-web-motion` | Installed (`affectui` skill) |
| 2 | `juliangarnier/anime` | `animejs` | JS/DOM/SVG timelines, stagger grids, path morph/draw | `/md-web-motion` | Ready (npm) |
| 3 | `blender/blender` | Blender | 3D motion graphics, lookdev, VFX, Cycles/EEVEE films | `/md-3d-blender` | Installed (`blender-skills` + `blender` MCP) |
| 4 | `airbnb/lottie-web` | `lottie-web` | Play After Effects JSON animations natively on web | `/md-canvas-vector` | Ready (npm) |
| 5 | `konvajs/konva` | `konva` / `react-konva` | Interactive 2D Canvas whiteboards, editors, transforms | `/md-canvas-vector` | Ready (npm) |
| 6 | `motiondivision/motion` | `motion` | React/JS spring UI transitions, `layoutId`, scroll-linked FX | `/md-web-motion` | Ready (npm) |
| 7 | `lume/lume` | `lume` | GPU-powered 3D HTML scenes (`<lume-scene>`, `<lume-box>`) | `/md-canvas-vector` | Ready (npm) |
| 8 | `ManimCommunity/manim` | `manim` (PyPI) | Mathematical, vector-crisp educational animations | `/md-code-video` | Installed (`manim-video` skill) |
| 9 | `mattdesl/gifenc` | `gifenc` | Fast, tiny JS canvas/frame-to-GIF encoder | `/md-canvas-vector` | Ready (npm) |
| 10 | `remotion-dev/skills` | `remotion` | React programmatic video rendering & captions | `/md-code-video` | Installed (`remotion-skills` plugin) |
| 11 | `franciscop/ola` | `ola` | Ultra-lightweight smooth interpolation for live numbers | `/md-web-motion` | Ready (npm) |
| 12 | `jonobr1/two.js` | `two.js` | Renderer-agnostic 2D drawing API (SVG / Canvas / WebGL) | `/md-canvas-vector` | Ready (npm) |
| 13 | `motion-canvas/motion-canvas` | `@motion-canvas/core`, `@motion-canvas/2d` | TypeScript procedural explainer videos with live editor | `/md-code-video` | Ready (npm) |
| 14 | `jeremyckahn/shifty` | `shifty` | Tiny, ultra-fast TypeScript tweening core | `/md-web-motion` | Ready (npm) |
| 15 | `CreateJS/TweenJS` | `tweenjs` | Classic chained JS tweening & timeline actions | `/md-web-motion` | Ready (npm) |

## Quick Selection Rule
- **React/web UI micro-interactions & agent traces** → `/md-web-motion`
- **Vector graphics, Canvas editors, 3D HTML, or GIF export** → `/md-canvas-vector`
- **Rendered MP4 explainer / math / product video from code** → `/md-code-video` (or `/cinematic-film` for Skia evidence-board documentaries)
- **Photoreal 3D shots, turntables, physics, VFX** → `/md-3d-blender` (or `/bob` for millisecond procedural GLB/renders)
