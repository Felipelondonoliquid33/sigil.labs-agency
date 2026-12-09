"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { buildRobot, makeSpring, stepSpring } from "../agentic-products/HeroAgent";
import styles from "./agentic-enablement.module.css";

const LESSONS = {
  es: [
    {
      tag: "PIZARRÓN · 01",
      title: "Mapa del equipo",
      lines: ["Dirección · Ops · Talento", "Nivel actual → Brecha real", "2–3 frentes de alto impacto"],
    },
    {
      tag: "PIZARRÓN · 02",
      title: "Gobernanza AIGPC™",
      lines: ["Datos sensibles protegidos", "Reglas claras de uso seguro", "Cero fugas · Cero improvisación"],
    },
    {
      tag: "PIZARRÓN · 03",
      title: "Pensum a la medida",
      lines: ["Talleres 80% prácticos", "Asistentes internos propios", "Horas ahorradas / semana ↑"],
    },
  ],
  en: [
    {
      tag: "BOARD · 01",
      title: "Team map",
      lines: ["Leadership · Ops · People", "Current level → Real gap", "2–3 high-impact workflows"],
    },
    {
      tag: "BOARD · 02",
      title: "AIGPC™ Governance",
      lines: ["Sensitive data protected", "Clear safe-use guardrails", "Zero leaks · Zero guesswork"],
    },
    {
      tag: "BOARD · 03",
      title: "Tailored syllabus",
      lines: ["80% hands-on workshops", "Owned internal assistants", "Hours saved / week ↑"],
    },
  ],
};

function BoardDiagram({ step }) {
  if (step === 0) {
    return (
      <svg className={styles.chalkSvg} viewBox="0 0 280 110" fill="none" aria-hidden="true">
        <circle cx="42" cy="56" r="18" stroke="rgba(241,245,249,0.75)" strokeWidth="1.6" strokeDasharray="3 3" />
        <circle cx="140" cy="30" r="16" stroke="#ccff00" strokeWidth="2" />
        <circle cx="140" cy="82" r="16" stroke="rgba(241,245,249,0.75)" strokeWidth="1.6" />
        <rect x="206" y="38" width="60" height="36" rx="8" stroke="#ccff00" strokeWidth="2" />
        <path d="M60 50 L122 33 M60 62 L122 79 M156 34 L204 52 M156 78 L204 60" stroke="rgba(204,255,0,0.7)" strokeWidth="1.6" strokeLinecap="round" className={styles.chalkPath} />
        <text x="42" y="60" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Geist Mono, monospace">EQ</text>
        <text x="140" y="34" textAnchor="middle" fill="#ccff00" fontSize="9" fontFamily="Geist Mono, monospace">IA</text>
        <text x="140" y="86" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="Geist Mono, monospace">OPS</text>
        <text x="236" y="60" textAnchor="middle" fill="#ccff00" fontSize="9" fontFamily="Geist Mono, monospace">PLAN</text>
      </svg>
    );
  }
  if (step === 1) {
    return (
      <svg className={styles.chalkSvg} viewBox="0 0 280 110" fill="none" aria-hidden="true">
        <path d="M140 14 L184 30 V58 C184 80 164 94 140 102 C116 94 96 80 96 58 V30 L140 14 Z" stroke="#ccff00" strokeWidth="2" className={styles.chalkPath} />
        <path d="M126 57 L136 67 L156 45" stroke="#ccff00" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={styles.chalkPath} />
        <path d="M26 42 H78 M26 62 H72 M202 42 H254 M208 62 H254" stroke="rgba(241,245,249,0.45)" strokeWidth="1.4" strokeDasharray="4 4" />
        <text x="50" y="34" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="Geist Mono, monospace">DATOS</text>
        <text x="230" y="34" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="Geist Mono, monospace">REGLAS</text>
      </svg>
    );
  }
  return (
    <svg className={styles.chalkSvg} viewBox="0 0 280 110" fill="none" aria-hidden="true">
      <path d="M24 92 H256" stroke="rgba(241,245,249,0.35)" strokeWidth="1.4" />
      <path d="M24 92 V18" stroke="rgba(241,245,249,0.35)" strokeWidth="1.4" />
      <path d="M32 84 C84 82, 118 62, 158 46 C192 32, 220 26, 248 20" stroke="#ccff00" strokeWidth="2.5" strokeLinecap="round" className={styles.chalkPath} />
      <circle cx="92" cy="72" r="4" fill="#f8fafc" />
      <circle cx="164" cy="44" r="4.5" fill="#ccff00" />
      <circle cx="248" cy="20" r="5.5" fill="#ccff00" />
      <text x="92" y="105" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="Geist Mono, monospace">M1</text>
      <text x="164" y="105" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="Geist Mono, monospace">M2</text>
      <text x="244" y="105" textAnchor="middle" fill="#ccff00" fontSize="8.5" fontFamily="Geist Mono, monospace">ROI ↑</text>
    </svg>
  );
}

export default function ChalkboardTeacher({ activeStep = 0, lang = "es", onSelectStep }) {
  const canvasRef = useRef(null);
  const stepRef = useRef(activeStep);
  const hopAtRef = useRef(-10);

  useEffect(() => {
    stepRef.current = activeStep;
    hopAtRef.current = performance.now() / 1000;
  }, [activeStep]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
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
    // Add a slender pointer stick in the teacher's right arm (pointing at the board).
    const stickGeo = new THREE.CylinderGeometry(0.01, 0.008, 0.52, 8);
    const stickMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0 });
    const tipGeo = new THREE.SphereGeometry(0.024, 12, 10);
    const tipMat = new THREE.MeshBasicMaterial({ color: 0xccff00 });
    track.geometries.push(stickGeo, tipGeo);
    track.materials.push(stickMat, tipMat);
    const pointerStick = new THREE.Group();
    const shaft = new THREE.Mesh(stickGeo, stickMat);
    shaft.position.set(0, -0.34, 0.06);
    shaft.rotation.x = -0.35;
    const tip = new THREE.Mesh(tipGeo, tipMat);
    tip.position.set(0, -0.58, 0.15);
    pointerStick.add(shaft, tip);
    R.arms[1].add(pointerStick);

    scene.add(R.root);

    let w = 220;
    let h = 220;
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
      yaw: makeSpring(),
      pitch: makeSpring(),
      armPoint: makeSpring(1.9),
      tassel: makeSpring(),
    };

    let raf = 0;
    let running = false;
    let last = performance.now();

    const frame = (now) => {
      if (!running) return;
      const t = now / 1000;
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;

      const unit = Math.min(w * 0.62, h * 0.68);
      const st = stepRef.current;
      // Point at different heights on the board per step.
      const pointAngles = [2.15, 2.38, 2.55];
      const targetArm = pointAngles[st] ?? 2.25;
      const targetYaw = st === 0 ? -0.25 : st === 1 ? -0.1 : -0.32;
      const targetPitch = -0.22 - st * 0.05;

      if (reduced) {
        S.yaw.v = targetYaw;
        S.pitch.v = targetPitch;
        S.armPoint.v = targetArm;
      } else {
        stepSpring(S.yaw, targetYaw + Math.sin(t * 1.4) * 0.12, dt, 45, 0.65);
        stepSpring(S.pitch, targetPitch + Math.sin(t * 1.9) * 0.06, dt, 45, 0.65);
        stepSpring(S.armPoint, targetArm + Math.sin(t * 3.2) * 0.14, dt, 55, 0.55);
        stepSpring(S.tassel, Math.sin(t * 2.5) * 0.14, dt, 40, 0.35);
      }

      const hp = Math.min(1, Math.max(0, (t - hopAtRef.current) / 0.45));
      const hop = !reduced && hp < 1 ? Math.sin(hp * Math.PI) * 0.16 : 0;
      const breath = reduced ? 0 : Math.sin(t * 2.1);
      const blink = reduced ? 0 : Math.max(0, 1 - Math.abs((t % 3.9) - 3.75) / 0.09);

      R.root.position.set(w * 0.46, -(h * 0.68), 0);
      R.root.scale.setScalar(unit);
      R.pose.rotation.set(0.16, 0.35 + S.yaw.v * 0.3, 0);
      R.body.position.y = hop + breath * 0.01;
      R.body.scale.set(1 + breath * 0.012, 1 - breath * 0.014, 1);
      R.head.rotation.set(S.pitch.v, S.yaw.v, -S.yaw.v * 0.15);
      const lid = Math.max(0.1, 1 - blink * 0.9);
      R.eyeL.scale.y = lid;
      R.eyeR.scale.y = lid;
      if (R.tassel) {
        R.tassel.rotation.z = S.tassel.v;
        R.tassel.rotation.x = hop * 1.2;
      }
      R.arms[0].rotation.set(0, 0, -0.22 + (reduced ? 0 : Math.sin(t * 2.2) * 0.06));
      R.arms[1].rotation.set(0, 0, S.armPoint.v);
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

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? play() : pause()), { threshold: 0.15 });
    io.observe(canvas);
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

  const lessons = LESSONS[lang] || LESSONS.es;
  const lesson = lessons[activeStep] || lessons[0];

  return (
    <div className={styles.boardStage}>
      <div className={styles.chalkboard}>
        <div className={styles.chalkHeader}>
          <span className={styles.chalkTag}>{lesson.tag}</span>
          <div className={styles.chalkDots} role="tablist" aria-label="Lesson step">
            {lessons.map((item, idx) => (
              <button
                key={item.tag}
                type="button"
                role="tab"
                aria-selected={activeStep === idx}
                data-active={activeStep === idx}
                className={styles.chalkDot}
                onClick={() => onSelectStep?.(idx)}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </div>
        <h3 className={styles.chalkTitle} key={`t-${activeStep}`}>
          {lesson.title}
        </h3>
        <BoardDiagram step={activeStep} />
        <ul className={styles.chalkNotes} key={`n-${activeStep}`}>
          {lesson.lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <div className={styles.chalkTray} aria-hidden="true">
          <span />
          <span />
        </div>
      </div>
      <canvas ref={canvasRef} className={styles.teacherCanvas} aria-hidden="true" />
    </div>
  );
}
