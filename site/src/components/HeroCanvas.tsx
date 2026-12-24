import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import Ola from "ola";
import { PauseIcon, PlayIcon } from "./Icons";

export function HeroCanvas({ theme }: { theme: "dark" | "light" }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [failed, setFailed] = useState(false);
  const stRef = useRef({ paused, theme });
  stRef.current = { paused, theme };

  useEffect(() => {
    const wrap = wrapRef.current; const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); }
    catch { setFailed(true); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const w = wrap.clientWidth || 480; const h = wrap.clientHeight || 340;
    renderer.setSize(w, h, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 60);
    camera.position.set(0, 1.3, 8.2);
    camera.lookAt(0, 0, 0);

    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    const key = new THREE.DirectionalLight(0xffedd5, 1.4); key.position.set(5, 7, 6);
    const rim = new THREE.DirectionalLight(0xf05438, 0.9); rim.position.set(-5, -2, 4);
    scene.add(ambient, key, rim);

    const rig = new THREE.Group(); scene.add(rig);

    const p0 = new THREE.Vector3(-2.6, -1.25, 0);
    const p1 = new THREE.Vector3(-0.7, 1.85, 0.5);
    const p2 = new THREE.Vector3(0.8, -1.55, -0.5);
    const p3 = new THREE.Vector3(2.6, 1.25, 0);
    const curve = new THREE.CubicBezierCurve3(p0, p1, p2, p3);

    const tubeMat = new THREE.MeshStandardMaterial({ color: 0xf26f55, metalness: 0.35, roughness: 0.28 });
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 64, 0.1, 14, false), tubeMat);
    rig.add(tube);

    // Tangent handle lines
    const hMat = new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.65 });
    rig.add(
      new THREE.Line(new THREE.BufferGeometry().setFromPoints([p0, p1]), hMat),
      new THREE.Line(new THREE.BufferGeometry().setFromPoints([p3, p2]), hMat)
    );

    const cpMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.2, roughness: 0.3 });
    [p1, p2].forEach((pt) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16), cpMat);
      m.position.copy(pt);
      rig.add(m);
    });

    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 24, 24),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.5, roughness: 0.2 })
    );
    orb.name = "tracerOrb";
    rig.add(orb);

    const times: number[] = []; const vals: number[] = [];
    for (let i = 0; i <= 24; i++) {
      const u = i / 24;
      // Cubic ease-in-out ping-pong
      const eased = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      const p = curve.getPoint(eased);
      times.push(u * 3.4);
      vals.push(p.x, p.y, p.z);
    }
    const track = new THREE.VectorKeyframeTrack("tracerOrb.position", times, vals);
    track.setInterpolation(THREE.InterpolateSmooth);
    const mixer = new THREE.AnimationMixer(rig);
    const action = mixer.clipAction(new THREE.AnimationClip("bezier-trace", 3.4, [track]));
    action.setLoop(THREE.LoopPingPong, Infinity);
    action.play();
    mixer.update(0.8);

    const pointer = Ola({ x: 0, y: 0 }, 220);
    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      pointer.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / Math.max(r.width, 1)) * 2 - 1));
      pointer.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / Math.max(r.height, 1)) * 2 - 1));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    let inView = true;
    const io = new IntersectionObserver((es) => { inView = es[0]?.isIntersecting ?? true; }, { threshold: 0.05 });
    io.observe(wrap);

    const clock = new THREE.Clock();
    const loop = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const st = stRef.current;
      ambient.intensity = st.theme === "dark" ? 0.65 : 1.05;
      tubeMat.color.setHex(st.theme === "dark" ? 0xf26f55 : 0xc2341b);
      if (!st.paused && inView && !document.hidden) {
        mixer.update(dt);
        rig.rotation.y = pointer.x * 0.28;
        rig.rotation.x = pointer.y * -0.14;
      }
      renderer.render(scene, camera);
    };
    renderer.render(scene, camera);
    if (!document.hidden) renderer.setAnimationLoop(loop);
    const onVis = () => { if (document.hidden) renderer.setAnimationLoop(null); else { clock.getDelta(); renderer.setAnimationLoop(loop); } };
    document.addEventListener("visibilitychange", onVis);
    const fitCamera = (cw: number, ch: number) => {
      const aspect = cw / Math.max(ch, 1);
      camera.aspect = aspect;
      camera.position.z = aspect < 1.35 ? 8.2 * (1.35 / Math.max(aspect, 0.78)) : 8.2;
      camera.updateProjectionMatrix();
      renderer.setSize(cw, ch, false);
    };
    fitCamera(w, h);
    const ro = new ResizeObserver(() => {
      const nw = wrap.clientWidth || 480; const nh = wrap.clientHeight || 340;
      fitCamera(nw, nh); renderer.render(scene, camera);
    });
    ro.observe(wrap);
    return () => { renderer.setAnimationLoop(null); document.removeEventListener("visibilitychange", onVis); window.removeEventListener("pointermove", onMove); io.disconnect(); ro.disconnect(); mixer.stopAllAction(); renderer.dispose(); };
  }, []);

  return (
    <div ref={wrapRef} className="scene-stage" aria-label="3D cubic-bezier ribbon with tangent control handles and animated tracer sphere">
      {failed ? <div className="scene-fallback"><p>3D preview unavailable.</p></div> : <canvas ref={canvasRef} className="scene-canvas" />}
      <div className="scene-controls">
        <span className="scene-legend tabular-nums">cubic-bezier(0.22, 1, 0.36, 1)</span>
        <button type="button" className="scene-toggle-btn" data-scene-toggle aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
          {paused ? <PlayIcon size={14} /> : <PauseIcon size={14} />}
          <span>{paused ? "Play 3D scene" : "Pause 3D scene"}</span>
        </button>
      </div>
    </div>
  );
}
