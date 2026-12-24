---
name: md-3d-blender
description: "Direct 3D motion graphics, camera choreography, shader lookdev, VFX, and video rendering in Blender (blender/blender), routing to installed blender-skills and the blender MCP server (/md-3d-blender)."
---

# `/md-3d-blender` — 3D Motion Design in Blender

Covers `blender/blender` from `@alexpursue` and integrates directly with your installed **`blender-skills`** plugin and **`blender` MCP server**.

## Installed Local Routing
- **Materials, lighting & look validation** → load `lookdev` skill
- **Smoke, particles, trails & Geometry Nodes FX** → load `vfx-fx` skill
- **Render passes, glare, color grading & beauty stack** → load `compositing` skill
- **Final screenshot & ship/no-ship gate** → load `qa-review` skill
- **Large set layout & collections** → load `scene-assembly` skill
- **Fast procedural GLB/product renders (non-Blender)** → use `/bob` (with `bob-gpu` CUDA on an NVIDIA GPU) or `/cad` + `/render`

## Motion Design Choreography Checklist (Blender)
1. **Frame & aspect first**: Lock `1920×1080` (`16:9`) or `1080×1920` (`9:16`), `24`/`30`/`60 fps`, and exact frame range before keyframing.
2. **Camera rig & lens language**: Use a `Track To` constraint on an Empty target; animate focal length or rack focus (Depth of Field `F-Stop 2.8–5.6`) for cinematic reveals.
3. **Graph Editor easing**: Replace linear keyframes with eased Bezier curves (avoid default robotic starts/stops); offset secondary motion by `3–8` frames for follow-through.
4. **Motion blur & shutter**: Enable Motion Blur (`Shutter = 0.5`, 180° filmic look) on fast camera moves and hero rotations.
5. **Render engine budget**:
   - **EEVEE**: fast iterative timing previews & stylized motion graphics.
   - **Cycles (GPU/OptiX)**: photoreal glass, metals, caustics, hero product shots — render draft frames at `32–64` samples before full sequence (`128–256` + OpenImageDenoise).
6. **Output & assembly**: Render **PNG/EXR image sequences** (never straight to MP4 for long sequences so crashes don't lose progress), then encode via FFmpeg:
   ```powershell
   ffmpeg -framerate 30 -i "frames/frame_%04d.png" -c:v libx264 -pix_fmt yuv420p -crf 17 -movflags +faststart out.mp4
   ```
