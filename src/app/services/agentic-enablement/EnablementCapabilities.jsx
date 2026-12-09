"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { buildRobot, makeSpring, stepSpring } from "../agentic-products/HeroAgent";
import styles from "./agentic-enablement.module.css";

export default function EnablementCapabilities({ service, direction }) {
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const hopAtRef = useRef(-10);
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const rowRefs = useRef([]);

  const select = (idx) => {
    setActive(idx);
    activeRef.current = idx;
    hopAtRef.current = performance.now() / 1000;
  };

  useEffect(() => {
    const wrapEl = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrapEl || !canvas) return undefined;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const track = { textures: [], materials: [], geometries: [] };
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      return undefined;
    }
    renderer.setClearColor(0x000000, 0);
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(0, 1, 0, -1, -1000, 1000);

    const R = buildRobot(track, { cap: true });
    scene.add(R.root);

    let w = 180;
    let h = 420;
    const resize = () => {
      const box = canvas.getBoundingClientRect();
      w = Math.max(1, box.width);
      h = Math.max(1, box.height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(w, h, false);
      camera.left = 0;
      camera.right = w;
      camera.top = 0;
      camera.bottom = -h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const S = {
      y: makeSpring(h * 0.2),
      yaw: makeSpring(0.35),
      pitch: makeSpring(),
      lean: makeSpring(),
      ant: makeSpring(),
    };

    const yOf = (idx) => {
      const wr = canvas.getBoundingClientRect();
      const row = rowRefs.current[idx]?.getBoundingClientRect();
      if (!row) return h * (0.2 + idx * 0.3);
      return row.top - wr.top + row.height * 0.56;
    };

    let raf = 0;
    let running = false;
    let last = performance.now();
    let prevY = S.y.v;

    const frame = (now) => {
      if (!running) return;
      const t = now / 1000;
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;

      const idx = activeRef.current;
      const goalY = yOf(idx);
      const unit = Math.min(w * 0.85, 138);

      if (reduced) {
        S.y.v = goalY;
      } else {
        stepSpring(S.y, goalY, dt, 55, 0.72);
      }
      const vy = (S.y.v - prevY) / Math.max(dt, 1e-3);
      prevY = S.y.v;

      if (!reduced) {
        stepSpring(S.yaw, 0.42 + Math.sin(t * 1.4) * 0.12, dt, 45, 0.6);
        stepSpring(S.pitch, Math.max(-0.35, Math.min(0.35, vy / 900)), dt, 50, 0.6);
        stepSpring(S.lean, Math.max(-0.22, Math.min(0.22, -vy / 1200)), dt, 40, 0.55);
        stepSpring(S.ant, Math.max(-0.45, Math.min(0.45, -vy / 700)), dt, 45, 0.3);
      }

      const hp = Math.min(1, Math.max(0, (t - hopAtRef.current) / 0.5));
      const hop = !reduced && hp < 1 ? Math.sin(hp * Math.PI) * 0.18 : 0;
      const excited = !reduced && t - hopAtRef.current < 1.3;
      const breath = reduced ? 0 : Math.sin(t * 2.1);
      const blink = reduced ? 0 : Math.max(0, 1 - Math.abs((t % 3.5) - 3.35) / 0.09);

      R.root.position.set(w * 0.5, -S.y.v, 0);
      R.root.scale.setScalar(unit);
      R.pose.rotation.set(0.2 + S.lean.v * 0.25, 0.35 + S.yaw.v * 0.25, S.lean.v * 0.4);
      R.body.position.y = hop + breath * 0.01;
      R.body.scale.set(1 + breath * 0.01, 1 - breath * 0.012, 1);
      R.head.rotation.set(S.pitch.v * 0.7, S.yaw.v * 0.6, -S.yaw.v * 0.1);

      const lid = Math.max(0.1, 1 - blink * 0.9 - (excited ? 0.35 : 0));
      R.eyeL.scale.y = lid;
      R.eyeR.scale.y = lid;

      if (R.tassel) {
        R.tassel.rotation.z = S.ant.v + (reduced ? 0 : Math.sin(t * 2.8) * 0.08);
        R.tassel.rotation.x = hop * 1.1;
      }
      R.arms[0].rotation.set(0, 0, excited ? -(1.1 + Math.sin(t * 10) * 0.25) : -0.15);
      R.arms[1].rotation.set(0, 0, excited ? 1.85 + Math.sin(t * 11) * 0.35 : 0.75 + Math.sin(t * 2.4) * 0.08);
      R.shadow.scale.set(0.95 - hop * 1.1, 0.22 - hop * 0.25, 1);

      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    };

    const play = () => {
      if (running || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? play() : pause()), { threshold: 0.1 });
    io.observe(wrapEl);
    const onVis = () => (document.hidden ? pause() : play());
    document.addEventListener("visibilitychange", onVis);

    return () => {
      pause();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      track.geometries.forEach((g) => g.dispose());
      track.materials.forEach((m) => m.dispose());
      track.textures.forEach((tx) => tx.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div className={styles.capLayout} ref={wrapRef}>
      <div className={styles.capMascotCol} aria-hidden="true">
        <div className={styles.capTrackLine} />
        <canvas ref={canvasRef} className={styles.capMascotCanvas} />
      </div>
      <div className={styles.capList}>
        {service.capabilities.map((item, i) => {
          const isOn = active === i;
          return (
            <button
              key={item.title}
              type="button"
              ref={(el) => (rowRefs.current[i] = el)}
              className={styles.capRow}
              data-active={isOn}
              aria-pressed={isOn}
              onMouseEnter={() => select(i)}
              onFocus={() => select(i)}
              onClick={() => select(i)}
            >
              <span className={styles.capNum}>0{i + 1}</span>
              <div className={styles.capBody}>
                <h3>{item.title}</h3>
                <p className={styles.capText}>{item.text}</p>
                {direction.outcomes?.[i] && <p className={styles.capOutcome}>{direction.outcomes[i]}</p>}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
