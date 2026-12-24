---
name: md-canvas-vector
description: "Build vector, Canvas, 3D HTML, and GIF-export motion graphics with lottie-web, konva, two.js, lume, and gifenc (/md-canvas-vector)."
---

# `/md-canvas-vector` — Vector, Canvas, 3D HTML & GIF Export

Covers 5 repos from `@alexpursue`: `airbnb/lottie-web`, `konvajs/konva`, `jonobr1/two.js`, `lume/lume`, and `mattdesl/gifenc`.

## 1. After Effects Playback — `lottie-web`
Repo: `https://github.com/airbnb/lottie-web` · Install: `npm install lottie-web`

```ts
import lottie from "lottie-web";

const anim = lottie.loadAnimation({
  container: document.getElementById("loader")!,
  renderer: "svg", // "canvas" for heavy particle/bitmap comps
  loop: true,
  autoplay: true,
  path: "/animations/hero.json",
});

// Control segments on hover or state change
anim.playSegments([0, 48], true);
// Cleanup: anim.destroy();
```
**Tip**: Switch `renderer: "canvas"` when exporting complex masks/blur or high-node Lottie files that slow down SVG DOM layout.

---

## 2. Interactive 2D Canvas Editors & Whiteboards — `konva`
Repo: `https://github.com/konvajs/konva` · Install: `npm install konva` (React: `npm install react-konva konva`)

```ts
import Konva from "konva";

const stage = new Konva.Stage({ container: "board", width: 800, height: 500 });
const layer = new Konva.Layer();
const box = new Konva.Rect({ x: 80, y: 80, width: 160, height: 96, fill: "#38bdf8", cornerRadius: 12, draggable: true });
const tr = new Konva.Transformer({ nodes: [box], keepRatio: false });
layer.add(box, tr);
stage.add(layer);

// Export high-DPI PNG
const dataUrl = stage.toDataURL({ pixelRatio: 2 });
```
Use Konva for interactive design editors, annotation tools, draggable node graphs, and screenshot/mockup composers.

---

## 3. Renderer-Agnostic 2D Motion API — `two.js`
Repo: `https://github.com/jonobr1/two.js` · Install: `npm install two.js`

```ts
import Two from "two.js";

const two = new Two({ type: Two.Types.svg, width: 640, height: 360 }).appendTo(document.body);
const ring = two.makeCircle(320, 180, 64);
ring.noFill().stroke = "#f59e0b";
ring.linewidth = 6;

two.bind("update", (frameCount: number) => {
  ring.scale = 1 + 0.08 * Math.sin(frameCount * 0.06);
}).play();
```
Swap `Two.Types.svg`, `Two.Types.canvas`, or `Two.Types.webgl` without rewriting your drawing code.

---

## 4. GPU-Powered 3D HTML — `lume`
Repo: `https://github.com/lume/lume` · Install: `npm install lume`

```html
<lume-scene webgl id="scene" background="#0c1020">
  <lume-point-light position="0 -200 400" intensity="800"></lume-point-light>
  <lume-box size="120 120 120" color="#38bdf8" rotation="20 35 0" mount-point="0.5 0.5 0.5" align-point="0.5 0.5 0.5"></lume-box>
</lume-scene>
<script type="module">
  import "lume";
  const box = document.querySelector("lume-box");
  box.rotation = (x, y, z, t) => [20, t * 0.05, 0];
</script>
```
Ideal for mixing crisp real DOM elements/CSS transforms with WebGL lighting and 3D depth.

---

## 5. Fast Canvas-to-GIF Encoding — `gifenc`
Repo: `https://github.com/mattdesl/gifenc` · Install: `npm install gifenc`

```ts
import { GIFEncoder, quantize, applyPalette } from "gifenc";

export function encodeCanvasFrames(canvas: HTMLCanvasElement, drawFrame: (i: number) => void, totalFrames: number, delayMs = 33) {
  const ctx = canvas.getContext("2d")!;
  const gif = GIFEncoder();
  for (let i = 0; i < totalFrames; i++) {
    drawFrame(i);
    const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const palette = quantize(data, 256);
    const index = applyPalette(data, palette);
    gif.writeFrame(index, width, height, { palette, delay: delayMs });
  }
  gif.finish();
  return new Blob([gif.bytes()], { type: "image/gif" });
}
```
Zero-dependency, fast client-side/Node GIF generation without invoking FFmpeg for small UI loops or previews.
