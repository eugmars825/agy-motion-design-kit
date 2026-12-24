---
name: md-web-motion
description: "Implement React/JS web motion, spring layout morphs, SVG timelines, agent UI motion, and lightweight tween loops using motion, animejs, affectui, ola, shifty, and TweenJS (/md-web-motion)."
---

# `/md-web-motion` — Web UI Motion & Tween Engines

Covers 6 repos from `@alexpursue`: `motiondivision/motion`, `juliangarnier/anime`, `flohoeller/affectui`, `franciscop/ola`, `jeremyckahn/shifty`, and `CreateJS/TweenJS`.

## 1. React Springs & Layout Morphing — `motion`
Repo: `https://github.com/motiondivision/motion` · Install: `npm install motion`

```tsx
import { motion, AnimatePresence } from "motion/react";

const crispSpring = { type: "spring" as const, stiffness: 460, damping: 36, mass: 0.8 };

export function SegmentedTabs({ tabs, active, onSelect }: { tabs: string[]; active: string; onSelect: (t: string) => void }) {
  return (
    <div className="tab-track">
      {tabs.map((tab) => (
        <button key={tab} onClick={() => onSelect(tab)} className="tab-btn">
          {active === tab && <motion.span layoutId="active-pill" transition={crispSpring} className="tab-pill" />}
          <span style={{ position: "relative", zIndex: 1 }}>{tab}</span>
        </button>
      ))}
    </div>
  );
}
```
- **Imports**: Always use `motion/react` (v12+/v15+ entry) rather than legacy `framer-motion`.
- **Blur-fade entrance**: `initial={{ opacity: 0, y: 6, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}`.
- Wrap conditional unmounts in `<AnimatePresence mode="wait">`.

---

## 2. Timelines, Stagger & SVG Drawing — `animejs`
Repo: `https://github.com/juliangarnier/anime` · Install: `npm install animejs`

```ts
import { animate, createTimeline, stagger, svg } from "animejs";

// Staggered card entrance
animate(".bento-card", {
  opacity: [0, 1],
  translateY: [14, 0],
  delay: stagger(60, { start: 80 }),
  duration: 420,
  ease: "outExpo",
});

// Chained timeline + SVG stroke reveal
const tl = createTimeline({ defaults: { ease: "outQuart" } });
tl.add(svg.createDrawable(".hero-path"), { draw: "0 1", duration: 700 })
  .add(".hero-badge", { opacity: [0, 1], scale: [0.94, 1], duration: 280 }, "-=250");
```
- Prefer `animejs` when animating raw DOM/SVG outside React state without triggering re-renders.

---

## 3. AI Agent UI Motion — `flohoeller/affectui`
Repo: `https://github.com/flohoeller/affectui`
- **Already installed locally**: load your existing **`affectui`** skill for agent trees, tool calls, execution traces, handoffs, and approval components (single-file shadcn-compatible React components).

---

## 4. Smooth Live Value Interpolation — `ola`
Repo: `https://github.com/franciscop/ola` · Install: `npm install ola`

```ts
import Ola from "ola";
const pos = Ola({ x: 0, y: 0 }, 180); // 180ms smooth lag
window.addEventListener("pointermove", (e) => { pos.x = e.clientX; pos.y = e.clientY; });
// Read pos.x, pos.y inside requestAnimationFrame — automatically damped toward target
```
Ideal for cursors, scroll progress indicators, audio meters, and live telemetry gauges where targets change every frame.

---

## 5. High-Throughput Headless Tweening — `shifty`
Repo: `https://github.com/jeremyckahn/shifty` · Install: `npm install shifty`

```ts
import { tween } from "shifty";
await tween({
  from: { x: 0, alpha: 0 },
  to: { x: 240, alpha: 1 },
  duration: 450,
  easing: "easeOutCubic",
  render: ({ x, alpha }) => {
    el.style.transform = `translateX(${x}px)`;
    el.style.opacity = String(alpha);
  },
});
```
Promise-native, zero-DOM-assumption tween engine — great for custom WebGL/Canvas/game loops.

---

## 6. Classic Chained Timelines — `CreateJS/TweenJS`
Repo: `https://github.com/CreateJS/TweenJS` · Install: `npm install tweenjs` (or `@createjs/tweenjs`)

```ts
import { Tween, Ease } from "tweenjs";
Tween.get(target, { loop: false })
  .to({ alpha: 1, y: 100 }, 400, Ease.cubicOut)
  .wait(250)
  .call(() => console.log("done"));
```
Useful when maintaining legacy CreateJS/EaselJS Canvas apps or simple imperative animation queues.
