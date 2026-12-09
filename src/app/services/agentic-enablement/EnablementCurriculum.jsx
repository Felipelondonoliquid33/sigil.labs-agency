"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "../LanguageContext";
import { trackContactClick, whatsappHref } from "@/lib/analytics";
import ChalkboardTeacher from "./ChalkboardTeacher";
import styles from "./agentic-enablement.module.css";
import offerStyles from "../agentic-products/agentOffer.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTENT = {
  es: {
    trustEyebrow: "Respaldo técnico + pedagógico",
    trustTitle: "9 años en EdTech y formación corporativa, con certificación en Gobernanza de IA.",
    trustBody:
      "La mayoría de programas de IA se quedan en charlas genéricas de prompts o en consultoría técnica que el equipo no logra sostener. Combinamos diseño pedagógico real, gobernanza de datos (CertiProf® AIGPC™) e ingeniería de productos agénticos en producción.",
    badgeTag: "AI Governance Certified",
    metrics: [
      { count: 9, value: "+ años", label: "en industria EdTech y capacitación para empresas y organizaciones" },
      { value: "AIGPC™", label: "CertiProf® Professional Certification en Gobernanza de IA" },
      { count: 80, value: "% práctico", label: "talleres sobre documentos, hojas de cálculo y flujos reales" },
    ],
    pillars: [
      {
        num: "01 · Formación empresarial en IA",
        title: "Adopción de IA desde cero con pensum a medida",
        desc: "Acompañamos a equipos medianos y grandes desde el diagnóstico hasta asistentes internos funcionando, sin asumir conocimientos técnicos previos.",
        bullets: [
          "Diagnóstico de madurez y mapa de procesos de mayor retorno.",
          "Política interna de uso seguro y gobernanza de datos (qué subir y qué proteger).",
          "Talleres 80% prácticos por área usando archivos y casos reales de la compañía.",
          "Creación de asistentes internos sin código + célula de AI Champions.",
        ],
        cta: "Ver productos agénticos que construimos →",
        href: "/es/services/agentic-products",
      },
      {
        num: "02 · Sistemas educativos y tutores IA",
        title: "Plataformas LMS, campus modernos y tutores agénticos",
        desc: "Diseñamos y construimos ecosistemas educativos completos para academias, universidades y programas de formación corporativa.",
        bullets: [
          "Arquitectura de campus LMS (Moodle moderno, portales propios y ecommerce educativo).",
          "Tutores IA agénticos entrenados sobre tus manuales, videos y guías (con citas y guardrails).",
          "Automatización de matrícula, certificados, seguimiento y soporte al estudiante.",
          "Caso real en producción: PRAXUZ (campus + tienda + tutor IA en operación).",
        ],
        cta: "Ver caso real PRAXUZ →",
        href: "/work/praxuz",
      },
    ],
    offer: {
      eyebrow: "Diagnóstico gratis · 25 minutos",
      title: "Diseñemos el plan de adopción de IA para tu equipo.",
      body: "En 25 minutos revisamos el nivel actual de tu organización, definimos 2 o 3 frentes de mayor impacto y te enviamos una propuesta de pensum y ruta de adopción a medida.",
      steps: [
        "Nos cuentas tu equipo y objetivo",
        "Identificamos casos de uso y riesgos de datos",
        "Recibes una propuesta de pensum y plan de ejecución",
      ],
      primary: "Agendar diagnóstico por WhatsApp",
      secondary: "o escribir por correo",
      message:
        "Hola Felipe / SIGIL LABS, quiero el diagnóstico gratuito de 25 minutos para capacitación y adopción de IA en mi organización: ",
      subject: "Diagnóstico gratuito — Capacitación y Adopción de IA",
    },
  },
  en: {
    trustEyebrow: "Pedagogical + technical backing",
    trustTitle: "9 years in EdTech & corporate training, backed by AI Governance certification.",
    trustBody:
      "Most AI training programmes stay stuck in generic prompt talks or technical consulting that teams cannot sustain. We combine real instructional design, AI Governance (CertiProf® AIGPC™) and production agentic engineering.",
    badgeTag: "AI Governance Certified",
    metrics: [
      { count: 9, value: "+ years", label: "in EdTech and corporate training for companies & institutions" },
      { value: "AIGPC™", label: "CertiProf® Professional Certification in AI Governance" },
      { count: 80, value: "% hands-on", label: "workshops built on your team's real documents and workflows" },
    ],
    pillars: [
      {
        num: "01 · Enterprise AI Training",
        title: "Zero-to-adoption AI enablement with a tailored curriculum",
        desc: "We guide mid-size and enterprise teams from initial audit to working internal assistants—no technical background required.",
        bullets: [
          "Maturity diagnostic and prioritized map of high-ROI workflows.",
          "Internal safe-use and data governance policy (what to share and what to protect).",
          "80% hands-on workshops using real company spreadsheets, docs and emails.",
          "No-code internal assistants + an internal AI Champions network.",
        ],
        cta: "Explore the agentic products we build →",
        href: "/services/agentic-products",
      },
      {
        num: "02 · Educational Systems & AI Tutors",
        title: "Custom LMS platforms, campuses & agentic tutors",
        desc: "We architect and ship complete learning ecosystems for academies, universities and corporate training programmes.",
        bullets: [
          "Modern LMS & campus architecture (Moodle, custom portals and course commerce).",
          "Grounded AI tutors trained on your manuals, videos and syllabi with hard guardrails.",
          "Automated enrollment, certification, tracking and student support.",
          "Live production proof: PRAXUZ (campus + store + AI tutor in operation).",
        ],
        cta: "See PRAXUZ live case →",
        href: "/work/praxuz",
      },
    ],
    offer: {
      eyebrow: "Free diagnosis · 25 minutes",
      title: "Let's design the AI adoption plan for your team.",
      body: "In 25 minutes we review your team's current maturity, pinpoint 2–3 high-impact workflows and send you a tailored curriculum and adoption roadmap.",
      steps: [
        "You share your team and goals",
        "We map use cases and data guardrails",
        "You leave with a tailored syllabus draft",
      ],
      primary: "Book diagnosis on WhatsApp",
      secondary: "or write by email",
      message:
        "Hi Felipe / SIGIL LABS, I'd like the free 25-minute diagnosis for corporate AI training and adoption in my organization: ",
      subject: "Free Diagnosis — Corporate AI Training & Adoption",
    },
  },
};

export default function EnablementCurriculum() {
  const { lang } = useLanguage();
  const c = CONTENT[lang] || CONTENT.es;
  const root = useRef(null);
  const [diagStep, setDiagStep] = useState(0);
  const [diagPaused, setDiagPaused] = useState(false);

  useEffect(() => {
    if (diagPaused) return undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return undefined;
    const id = window.setInterval(() => setDiagStep((s) => (s + 1) % 3), 4500);
    return () => window.clearInterval(id);
  }, [diagPaused]);

  /* One reading order, revealed as it arrives: the credential card, the badge
     landing on it, the numbers counting up, then the two pillars and their
     points. Plays once; reduced motion gets the content with no movement. */
  useGSAP(
    () => {
      const q = (sel) => root.current.querySelectorAll(sel);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trust = root.current.querySelector("[data-trust]");
        // Cards carry a CSS hover transition on transform; suspend it while
        // GSAP drives the entrance so the two never fight, then hand back.
        const handBack = (el) => ({
          onStart: () => { el.style.transition = "none"; },
          onComplete: () => { el.style.transition = ""; gsap.set(el, { clearProps: "transform" }); },
        });
        const badge = root.current.querySelector("[data-badge]");
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: trust, start: "top 82%", toggleActions: "play none none none" },
        });
        tl.from(trust, { y: 56, opacity: 0, duration: 0.9 })
          .from(badge, { scale: 0.86, rotate: -14, opacity: 0, duration: 0.9, ease: "back.out(1.6)", ...handBack(badge) }, 0.2)
          .from(q("[data-trust-line]"), { y: 22, opacity: 0, duration: 0.7, stagger: 0.08 }, 0.3)
          .from("[data-metrics-rule]", { scaleX: 0, transformOrigin: "left center", duration: 0.9, ease: "power2.inOut" }, 0.55)
          .from(q("[data-metric]"), { y: 18, opacity: 0, duration: 0.6, stagger: 0.08 }, 0.65);
        q("[data-count]").forEach((el) => {
          const end = Number(el.dataset.count);
          const counter = { v: 0 };
          tl.to(counter, { v: end, duration: 1.3, ease: "power2.out", onUpdate: () => { el.textContent = String(Math.round(counter.v)); } }, 0.7);
        });

        // Gentle float on the badge once it has landed; decorative, marketing only.
        gsap.to("[data-badge-img]", { y: -6, duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.2 });

        q("[data-pillar]").forEach((card, i) => {
          const ptl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: { trigger: card, start: "top 86%", toggleActions: "play none none none" },
            delay: i * 0.12,
          });
          ptl.from(card, { y: 64, opacity: 0, duration: 0.9, ...handBack(card) })
            .from(card.querySelector("[data-pillar-rule]"), { scaleX: 0, transformOrigin: "left center", duration: 0.8, ease: "power2.inOut" }, 0.15)
            .from(card.querySelectorAll("li"), { x: -18, opacity: 0, duration: 0.55, stagger: 0.06 }, 0.35);
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <>
      <section className={styles.wrap} aria-label={c.trustEyebrow} ref={root}>
        {/* 1. AI Governance Certified + 9 Years EdTech Trust Strip */}
        <div className={`${styles.inner} ${styles.trustCard}`} data-trust>
          <a
            href="https://badgeclaimed.com/badges/53de5431-6fbe-486e-900e-43e346e0f968"
            target="_blank"
            rel="noreferrer"
            className={styles.badgeWrap}
            data-badge
            aria-label="Verify CertiProf AI Governance Professional Certification (AIGPC)"
          >
            <img
              src="/services/certiprof-aigpc-badge.png"
              alt="CertiProf AI Governance Professional Certification (AIGPC)"
              width={132}
              height={132}
              className={styles.badgeImg}
              data-badge-img
            />
            <span className={styles.badgeTag}>{c.badgeTag} ↗</span>
          </a>
          <div className={styles.trustContent}>
            <p className={styles.eyebrow} data-trust-line>{c.trustEyebrow}</p>
            <h2 className={styles.trustTitle} data-trust-line>{c.trustTitle}</h2>
            <p className={styles.trustBody} data-trust-line>{c.trustBody}</p>
            <div className={styles.metricsRow}>
              <span className={styles.metricsRule} data-metrics-rule aria-hidden="true" />
              {c.metrics.map((m) => (
                <div className={styles.metric} key={m.label} data-metric>
                  <b>
                    {m.count != null && <span data-count={m.count}>{m.count}</span>}
                    {m.value}
                  </b>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 2. Two Core Service Pillars */}
        <div className={`${styles.inner} ${styles.pillarsGrid}`}>
          {c.pillars.map((p) => (
            <article className={styles.pillarCard} key={p.num} data-pillar>
              <span className={styles.pillarRule} data-pillar-rule aria-hidden="true" />
              <span className={styles.pillarNum}>{p.num}</span>
              <h3 className={styles.pillarTitle}>{p.title}</h3>
              <p className={styles.pillarDesc}>{p.desc}</p>
              <ul className={styles.pillarList}>
                {p.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <Link href={p.href} className={styles.pillarLink}>
                {p.cta}
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Free Diagnosis Offer Card + Interactive Chalkboard Teacher */}
      <section className={offerStyles.offer} id="diagnostico" aria-labelledby="enablement-offer-title">
        <div
          className={`${offerStyles.card} ${styles.diagCard}`}
          onMouseEnter={() => setDiagPaused(true)}
          onMouseLeave={() => setDiagPaused(false)}
        >
          <div className={styles.diagCopy}>
            <p className={offerStyles.eyebrow}>{c.offer.eyebrow}</p>
            <h2 id="enablement-offer-title" className={offerStyles.title}>
              {c.offer.title}
            </h2>
            <p className={offerStyles.body}>{c.offer.body}</p>
            <ol className={`${offerStyles.steps} ${styles.diagSteps}`}>
              {c.offer.steps.map((step, i) => (
                <li
                  key={step}
                  data-active={diagStep === i}
                  className={styles.diagStep}
                  onMouseEnter={() => setDiagStep(i)}
                  onClick={() => setDiagStep(i)}
                >
                  <b>0{i + 1}</b>
                  {step}
                </li>
              ))}
            </ol>
            <div className={offerStyles.actions}>
              <a
                className={offerStyles.primary}
                href={whatsappHref(c.offer.message)}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackContactClick("whatsapp", "enablement-offer")}
              >
                {c.offer.primary} ↗
              </a>
              <a
                className={offerStyles.secondary}
                href={`mailto:sigillabsdevs@gmail.com?subject=${encodeURIComponent(c.offer.subject)}`}
                onClick={() => trackContactClick("email", "enablement-offer")}
              >
                {c.offer.secondary}
              </a>
            </div>
          </div>
          <ChalkboardTeacher activeStep={diagStep} lang={lang} onSelectStep={setDiagStep} />
        </div>
      </section>
    </>
  );
}
