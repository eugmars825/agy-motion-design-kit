---
name: md-code-video
description: "Create programmatic videos and mathematical explainers from code using Motion Canvas (@motion-canvas/core), Remotion (remotion-dev/skills), and Manim (ManimCommunity/manim) (/md-code-video)."
---

# `/md-code-video` — Code-to-Video & Math Explainers

Covers 3 repos from `@alexpursue`: `motion-canvas/motion-canvas`, `remotion-dev/skills`, and `ManimCommunity/manim`.

## Choose the Right Video-as-Code Engine

| Need | Engine | Installed Helper |
| :--- | :--- | :--- |
| React components, dynamic data, audio sync, burned-in captions, SaaS/launch reels | **Remotion** (`remotion-dev/skills`) | Load installed **`remotion-skills`** plugin (`/remotion-best-practices`, `/remotion-create`, `/remotion-render`) |
| Generator-based TypeScript visual explainers with live scrubbing editor & vector signals | **Motion Canvas** (`@motion-canvas/core`, `@motion-canvas/2d`) | Starter recipe below |
| Equations, LaTeX proofs, geometry transforms, 3Blue1Brown-style math videos | **Manim** (`ManimCommunity/manim`) | Pair with installed **`manim-video`** skill |
| Continuous camera over photos, documents, maps & word-timed hits (Python + Skia) | **Cinematic Film** | Load installed **`/cinematic-film`** skill |

---

## 1. Motion Canvas (`motion-canvas/motion-canvas`)
Scaffold: `npm init @motion-canvas` · Core packages: `@motion-canvas/core`, `@motion-canvas/2d`

```tsx
import { makeScene2D, Circle, Txt } from "@motion-canvas/2d";
import { all, createRef, waitFor } from "@motion-canvas/core";

export default makeScene2D(function* (view) {
  const dot = createRef<Circle>();
  const label = createRef<Txt>();

  view.add(
    <>
      <Circle ref={dot} size={120} fill="#38bdf8" x={-260} />
      <Txt ref={label} text="60 fps" fill="#f8fafc" fontSize={56} opacity={0} y={140} />
    </>
  );

  yield* all(
    dot().position.x(260, 0.9),
    label().opacity(1, 0.6),
  );
  yield* waitFor(0.4);
});
```
- **Best practice**: Drive dependent values using reactive signals (`createSignal`) so layout and labels never desync during retiming.

---

## 2. Remotion (`remotion-dev/skills`)
Repo: `https://github.com/remotion-dev/skills`
- **Already installed locally**: use your existing **`remotion-skills`** plugin (`remotion-best-practices`, `remotion-create`, `remotion-captions`, `remotion-maps`, `remotion-render`, `remotion-studio`).

---

## 3. Manim Community (`ManimCommunity/manim`)
Repo: `https://github.com/ManimCommunity/manim` · Install: `pip install manim` (requires FFmpeg)

```python
from manim import *

class EquationDemo(Scene):
    def construct(self):
        eq = MathTex(r"e^{i\pi} + 1 = 0")
        self.play(Write(eq), run_time=1.2)
        self.play(eq.animate.scale(1.25).set_color(YELLOW), run_time=0.6)
        self.wait(0.8)
```
Render commands:
- Fast draft preview: `manim -pql scene.py EquationDemo`
- Final 1080p60 render: `manim -pqh scene.py EquationDemo`
- Pair with your installed **`manim-video`** skill for deeper scene patterns and narration sync.
