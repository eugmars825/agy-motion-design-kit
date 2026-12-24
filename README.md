# Motion Design Kit (15 Open-Source Engines)

[![Version](https://img.shields.io/badge/version-v1.0.0-blue?style=flat)](https://github.com/eugmars825/agy-motion-design-kit/releases/tag/v1.0.0)
[![Antigravity Plugin](https://img.shields.io/badge/Antigravity-plugin-1f2937?style=flat)](https://github.com/eugmars825/agy-motion-design-kit)
[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red?style=flat)](LICENSE)

Organizes **15 open-source motion design engines** into 5 focused slash commands covering React/web UI springs, Canvas/vector/3D HTML, GIF export, programmatic code-to-video, and Blender 3D choreography.

## Sources & Attribution

- 15 open-source motion design repos: [@alexpursue on X](https://x.com/alexpursue/status/2135405099866522061)

## Commands & Contents

| Command / File | What It Provides |
| :--- | :--- |
| `/md-motion-router` | Complete 15-repo decision matrix and quick selection guide |
| `/md-web-motion` | `motion`, `animejs`, `affectui`, `ola`, `shifty`, and `TweenJS` |
| `/md-canvas-vector` | `lottie-web`, `konva`, `two.js`, `lume`, and `gifenc` |
| `/md-code-video` | `motion-canvas`, `remotion` (`remotion-dev/skills`), and `manim` |
| `/md-3d-blender` | Blender 3D motion graphics choreography, camera rigs, render budgets, and FFmpeg encoding |

## Installation

### 1. Antigravity CLI

```bash
agy plugin install https://github.com/eugmars825/agy-motion-design-kit
```

### 2. Windows (PowerShell)

Clone this repo (or extract the release ZIP) and run:

```powershell
.\scripts\install-windows.ps1
```

Pass `-Clean` to remove any previous `motion-design-kit` folder first.

### 3. macOS / Linux

```bash
chmod +x ./scripts/install-macos.sh
./scripts/install-macos.sh
```

Pass `--clean` to remove any previous `motion-design-kit` folder first.

### 4. Release ZIP (`v1.0.0`)

Download `motion-design-kit-antigravity-plugin-v1.0.0.zip` and `SHA256SUMS.txt` from the [v1.0.0 Release](https://github.com/eugmars825/agy-motion-design-kit/releases/tag/v1.0.0), verify the checksum, and extract `motion-design-kit/` into:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\motion-design-kit\`
- **macOS / Linux:** `~/.gemini/config/plugins/motion-design-kit/`

After installing, **fully quit and restart Antigravity** so the plugin and slash commands appear in the `/` menu and **Plugins > Installed**.

## Quick Prompts

- `/md-motion-router pick the best open-source motion engine for my interactive product launch`
- `/md-web-motion add spring layoutId transitions and Anime.js SVG draw-in to my hero`
- `/md-code-video build a programmatic animated explainer scene with Motion Canvas or Remotion`

## License

Licensed under the **MIT + NO CLAUDE License (`MITNC-1.0`)**. See [LICENSE](LICENSE) for full terms and Section 2 exclusions.
