import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { animate, svg } from "animejs";
import Ola from "ola";
import { HeroCanvas } from "./components/HeroCanvas";
import { CheckIcon, CloseIcon, CopyIcon, DownloadIcon, MenuIcon, MoonIcon, SunIcon } from "./components/Icons";

type Theme = "dark" | "light";
const spring = { type: "spring" as const, stiffness: 450, damping: 36, mass: 0.8 };

const ENGINES = [
  { repo: "flohoeller/affectui", pkg: "shadcn / React", use: "AI agent UI motion (trees, tool calls, traces, approvals)", cmd: "/md-web-motion" },
  { repo: "juliangarnier/anime", pkg: "animejs", use: "JS/DOM/SVG timelines, stagger grids, path morph/draw", cmd: "/md-web-motion" },
  { repo: "motiondivision/motion", pkg: "motion", use: "React/JS spring UI transitions, layoutId, scroll FX", cmd: "/md-web-motion" },
  { repo: "franciscop/ola", pkg: "ola", use: "Smooth damped interpolation for live telemetry & cursors", cmd: "/md-web-motion" },
  { repo: "jeremyckahn/shifty", pkg: "shifty", use: "Promise-native headless TypeScript tweening core", cmd: "/md-web-motion" },
  { repo: "CreateJS/TweenJS", pkg: "tweenjs", use: "Classic chained JS tweening and timeline queues", cmd: "/md-web-motion" },
  { repo: "airbnb/lottie-web", pkg: "lottie-web", use: "Play After Effects JSON animations natively on web", cmd: "/md-canvas-vector" },
  { repo: "konvajs/konva", pkg: "konva / react-konva", use: "Interactive 2D Canvas whiteboards and editors", cmd: "/md-canvas-vector" },
  { repo: "lume/lume", pkg: "lume", use: "GPU-powered 3D HTML scenes", cmd: "/md-canvas-vector" },
  { repo: "mattdesl/gifenc", pkg: "gifenc", use: "Fast tiny JS canvas/frame-to-GIF encoder", cmd: "/md-canvas-vector" },
  { repo: "jonobr1/two.js", pkg: "two.js", use: "Renderer-agnostic 2D drawing API (SVG/Canvas/WebGL)", cmd: "/md-canvas-vector" },
  { repo: "motion-canvas/motion-canvas", pkg: "@motion-canvas/core", use: "TypeScript procedural explainer videos with editor", cmd: "/md-code-video" },
  { repo: "remotion-dev/skills", pkg: "remotion", use: "React programmatic video rendering & captions", cmd: "/md-code-video" },
  { repo: "ManimCommunity/manim", pkg: "manim (PyPI)", use: "Mathematical vector-crisp educational animations", cmd: "/md-code-video" },
  { repo: "blender/blender", pkg: "Blender", use: "3D motion graphics, lookdev, VFX, Cycles/EEVEE films", cmd: "/md-3d-blender" },
];

const CATS = ["All", "/md-web-motion", "/md-canvas-vector", "/md-code-video", "/md-3d-blender"] as const;
const INSTALL = {
  cli: { label: "Antigravity CLI", code: "agy plugin install https://github.com/eugmars825/agy-motion-design-kit" },
  win: { label: "Windows PowerShell", code: ".\\scripts\\install-windows.ps1" },
  mac: { label: "macOS / Linux", code: "chmod +x ./scripts/install-macos.sh\n./scripts/install-macos.sh" },
  zip: { label: "Release ZIP v1.0.0", code: "# Download motion-design-kit-antigravity-plugin-v1.0.0.zip + SHA256SUMS.txt" },
};

export function App() {
  const [theme, setTheme] = useState<Theme>(() => typeof document !== "undefined" && document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const [query, setQuery] = useState("");
  const [springPos, setSpringPos] = useState<"A" | "B" | "C">("A");
  const [olaCoords, setOlaCoords] = useState({ x: 50, y: 50 });
  const [installKey, setInstallKey] = useState<keyof typeof INSTALL>("cli");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const olaRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => { document.documentElement.setAttribute("data-theme", theme); try { localStorage.setItem("mdk-site-theme", theme); } catch {} }, [theme]);
  useEffect(() => { const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && mobileOpen) { setMobileOpen(false); menuRef.current?.focus(); } }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, [mobileOpen]);

  useEffect(() => {
    const pos = Ola({ x: 50, y: 50 }, 180);
    olaRef.current = pos;
    let raf = 0;
    const tick = () => {
      setOlaCoords({ x: Math.round(pos.x), y: Math.round(pos.y) });
      raf = requestAnimationFrame(tick);
    };
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const replaySvg = () => {
    const el = svgRef.current?.querySelector(".demo-draw");
    if (!el) return;
    animate(svg.createDrawable(el), { draw: ["0 0", "0 1"], duration: 680, ease: "outQuart" });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ENGINES.filter((e) => (cat === "All" || e.cmd === cat) && (!q || e.repo.toLowerCase().includes(q) || e.use.toLowerCase().includes(q) || e.pkg.toLowerCase().includes(q)));
  }, [cat, query]);

  const copy = async (k: string, v: string) => { try { await navigator.clipboard.writeText(v); } catch {} setCopiedKey(k); window.setTimeout(() => setCopiedKey((c) => c === k ? null : c), 1800); };

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="site-header">
        <div className="f2-container header-inner">
          <a href="#top" className="brand-link"><img src="./media/icon.png" alt="Motion Design Kit icon" width="32" height="32" className="brand-logo" /><span>Motion Design Kit</span></a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <a className="nav-link" href="#playground">Playground</a>
            <a className="nav-link" href="#router">15 Engines</a>
            <a className="nav-link" href="#install">Install v1.0.0</a>
          </nav>
          <div className="header-actions">
            <button type="button" className="ctrl-btn" data-theme-toggle aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} onClick={() => setTheme((t) => t === "dark" ? "light" : "dark")}>
              {theme === "dark" ? <SunIcon size={18} /> : <MoonIcon size={18} />}<span className="theme-label">{theme === "dark" ? "Light" : "Dark"}</span>
            </button>
            <button ref={menuRef} type="button" className="ctrl-btn mobile-menu-btn" data-mobile-menu aria-label="Toggle navigation menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen((o) => !o)}>
              {mobileOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>
        <AnimatePresence>{mobileOpen && <motion.nav className="mobile-drawer" aria-label="Mobile navigation" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}><a href="#playground" onClick={() => setMobileOpen(false)}>Playground</a><a href="#router" onClick={() => setMobileOpen(false)}>15 Engines</a><a href="#install" onClick={() => setMobileOpen(false)}>Install v1.0.0</a></motion.nav>}</AnimatePresence>
      </header>

      <main id="main-content">
        <section id="top" className="hero-section">
          <div className="f2-container f2-grid-12">
            <div className="hero-copy-col">
              <h1 className="hero-title">15 open-source motion engines in 5 slash commands</h1>
              <p className="hero-lede">From React spring morphs and SVG timelines to Canvas editors, programmatic video, and Blender 3D choreography. Curated from <a className="inline-link" href="https://x.com/alexpursue/status/2135405099866522061">@alexpursue</a>.</p>
              <div className="hero-cta">
                <a className="btn-primary" href="#install">Install v1.0.0</a>
                <a className="btn-secondary" href="https://github.com/eugmars825/agy-motion-design-kit">GitHub Repo</a>
              </div>
            </div>
            <div className="hero-stage-col"><HeroCanvas theme={theme} /></div>
          </div>
        </section>

        <section id="playground" className="band band-alt">
          <div className="f2-container">
            <div className="section-head"><h2 className="section-title">Live Tri-Engine Playground</h2><p className="section-desc">Running directly on this page with motion/react, animejs v4, and ola.</p></div>
            <div className="play-grid">
              <div className="play-card">
                <strong>motion/react Spring</strong>
                <div className="tab-track" role="tablist" aria-label="Spring target">
                  {(["A", "B", "C"] as const).map((k) => (
                    <button key={k} type="button" role="tab" aria-selected={springPos === k} className="tab-btn" onClick={() => setSpringPos(k)}>
                      {springPos === k && <motion.span layoutId="mdk-spring-pill" className="tab-pill" transition={spring} />}
                      <span className="tab-label">Stop {k}</span>
                    </button>
                  ))}
                </div>
                <span style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>stiffness 450, damping 36, mass 0.8</span>
              </div>
              <div className="play-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong>animejs v4 Draw</strong>
                  <button type="button" className="ctrl-btn" onClick={replaySvg}>Replay</button>
                </div>
                <svg ref={svgRef} viewBox="0 0 220 56" width="220" height="56" aria-hidden="true">
                  <path className="demo-draw" d="M 8 44 C 54 44, 68 12, 118 12 C 168 12, 174 44, 212 10" stroke="var(--action-primary)" strokeWidth="3" fill="none" strokeLinecap="round" />
                </svg>
              </div>
              <div className="play-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
                  <strong>ola Pointer Damping</strong>
                  <span className="mono-cell tabular-nums">x:{olaCoords.x}% y:{olaCoords.y}%</span>
                </div>
                <div
                  className="ola-pad"
                  onPointerMove={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    if (olaRef.current) {
                      olaRef.current.x = ((e.clientX - r.left) / r.width) * 100;
                      olaRef.current.y = ((e.clientY - r.top) / r.height) * 100;
                    }
                  }}
                >
                  <span className="ola-dot" style={{ left: `${olaCoords.x}%`, top: `${olaCoords.y}%` }} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="router" className="band">
          <div className="f2-container">
            <div className="section-head"><h2 className="section-title">15-Engine Decision Router</h2></div>
            <div className="filter-bar">
              <div className="tab-track" role="tablist" aria-label="Engine category">
                {CATS.map((c) => (
                  <button key={c} type="button" role="tab" aria-selected={cat === c} className="tab-btn" onClick={() => setCat(c)}>
                    {cat === c && <motion.span layoutId="mdk-cat-pill" className="tab-pill" transition={spring} />}
                    <span className="tab-label">{c}</span>
                  </button>
                ))}
              </div>
              <label htmlFor="engine-search" style={{ margin: 0 }}>
                <span style={{ position: "absolute", left: "-9999px" }}>Filter engines</span>
                <input id="engine-search" type="search" className="search-input" placeholder="Search 15 repos..." value={query} onChange={(e) => setQuery(e.target.value)} />
              </label>
            </div>
            <div className="table-wrap">
              {filtered.length === 0 ? (
                <div className="empty-box" data-empty-state><p>No engines match "{query}".</p><button type="button" className="ctrl-btn" onClick={() => { setQuery(""); setCat("All"); }}>Reset filters</button></div>
              ) : (
                <table className="data-table">
                  <thead><tr><th scope="col">Repository</th><th scope="col">Package</th><th scope="col">Use Case</th><th scope="col">Command</th></tr></thead>
                  <tbody>
                    {filtered.map((e) => (
                      <tr key={e.repo}><td className="mono-cell">{e.repo}</td><td className="mono-cell">{e.pkg}</td><td>{e.use}</td><td className="mono-cell">{e.cmd}</td></tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </section>

        <section id="install" className="band band-alt">
          <div className="f2-container">
            <div className="section-head"><h2 className="section-title">Overview & Install v1.0.0</h2></div>
            <div className="preview-frame" style={{ marginBottom: "24px" }}>
              <img src="./media/preview.png" alt="Motion Design Kit showcase covering 15 open-source motion engines" width={1280} height={680} fetchPriority="high" className="preview-img" />
            </div>
            <div className="tab-track" role="tablist" aria-label="Install methods" style={{ marginBottom: "16px" }}>
              {(Object.keys(INSTALL) as Array<keyof typeof INSTALL>).map((k) => (
                <button key={k} type="button" role="tab" aria-selected={installKey === k} className="tab-btn" onClick={() => setInstallKey(k)}>
                  {installKey === k && <motion.span layoutId="mdk-inst-pill" className="tab-pill" transition={spring} />}
                  <span className="tab-label">{INSTALL[k].label}</span>
                </button>
              ))}
            </div>
            <div className="code-panel">
              <div className="code-head"><span>{INSTALL[installKey].label}</span><button type="button" className="ctrl-btn" data-copy-btn onClick={() => copy("inst", INSTALL[installKey].code)}>{copiedKey === "inst" ? <CheckIcon size={16} /> : <CopyIcon size={16} />}<span>{copiedKey === "inst" ? "Copied" : "Copy"}</span></button></div>
              <pre className="code-body"><code>{INSTALL[installKey].code}</code></pre>
            </div>
            <div style={{ marginTop: "16px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a className="btn-secondary" href="https://github.com/eugmars825/agy-motion-design-kit/releases/download/v1.0.0/motion-design-kit-antigravity-plugin-v1.0.0.zip"><DownloadIcon size={16} /><span>Plugin ZIP (v1.0.0)</span></a>
              <a className="btn-secondary" href="https://github.com/eugmars825/agy-motion-design-kit/releases/download/v1.0.0/SHA256SUMS.txt">SHA256SUMS.txt</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="f2-container footer-inner">
          <div><strong>Motion Design Kit</strong> is licensed under <a className="inline-link" href="https://github.com/eugmars825/agy-motion-design-kit/blob/main/LICENSE">MITNC-1.0</a>.</div>
          <div className="footer-links"><a className="inline-link" href="https://eugmars825.github.io/">All Projects</a><a className="inline-link" href="https://github.com/eugmars825/agy-motion-design-kit">GitHub Repo</a><a className="inline-link" href="https://eugmars825.github.io/robots.txt">robots.txt</a></div>
        </div>
      </footer>
    </>
  );
}
