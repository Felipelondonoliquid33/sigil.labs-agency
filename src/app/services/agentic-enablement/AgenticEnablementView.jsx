"use client";

import dynamic from "next/dynamic";
import ServiceExperience from "../ServiceExperience";
import { serviceDirections } from "../serviceDirections";
import { LanguageProvider, LanguageToggle, useLanguage } from "../LanguageContext";
import { projectMedia } from "@/data/projectMedia";
import ProcessAgent from "../agentic-products/ProcessAgent";
import EnablementCurriculum from "./EnablementCurriculum";
import EnablementCapabilities from "./EnablementCapabilities";
import styles from "../agentic-products/agentic-products.module.css";
import pageStyles from "../services.module.css";

const PATH = "/services/agentic-enablement";

const HeroAgent = dynamic(() => import("../agentic-products/HeroAgent"), {
  ssr: false,
  loading: () => null,
});

const SERVICES = {
  en: {
    path: PATH,
    name: "AI Training & Agentic Enablement",
    title: "Train the team. Govern the AI. Own the system.",
    description:
      "Corporate AI training from scratch, AI Governance (CertiProf® AIGPC™), custom educational platforms and agentic tutors—backed by 9 years in EdTech and production AI engineering.",
    introTitle: "Most AI programmes stall because the capability leaves with the consultant.",
    intro:
      "We combine 9 years of EdTech and corporate training with real agentic systems engineering. We audit your workflows, establish safe AI governance, train your teams hands-on with a tailored curriculum, and build educational systems or internal assistants your organisation actually owns.",
    capabilities: [
      {
        title: "Corporate AI training from scratch",
        text: "80% hands-on programmes tailored by department (Real Estate, Education, Admin & People/L&D) using your team's real documents, spreadsheets and workflows.",
      },
      {
        title: "AI Governance & safe adoption",
        text: "Led by CertiProf® AI Governance Certified (AIGPC™) practice: clear data privacy guardrails, model selection and internal safe-use policies before scaling.",
      },
      {
        title: "Educational systems & AI tutors",
        text: "Custom LMS campuses, grounded AI tutors trained on your own materials, and automated academic operations built for real learners.",
      },
    ],
    projects: [
      { label: "PRAXUZ / campus, store and live AI tutor in production", href: "/work/praxuz" },
      { label: "ARCADE PORTFOLIO / real-time systems under constraint", href: "/work/arcade-portfolio" },
    ],
  },
  es: {
    path: "/es/services/capacitacion-ia",
    name: "Capacitación en IA y Sistemas Educativos",
    title: "Forma al equipo. Gobierna la IA. Quédate con el sistema.",
    description:
      "Capacitación empresarial en IA desde cero con pensum a medida, Gobernanza de IA (CertiProf® AIGPC™), plataformas educativas y tutores agénticos — respaldado por 9 años en EdTech.",
    introTitle: "La mayoría de programas de IA se frenan porque el criterio se va con el consultor.",
    intro:
      "Combinamos 9 años de experiencia en EdTech y formación corporativa con ingeniería real de productos agénticos. Diagnosticamos tus flujos, definimos reglas claras de gobernanza de datos, capacitamos a tu equipo sobre su trabajo diario y construimos sistemas educativos o asistentes internos que la empresa controla de principio a fin.",
    capabilities: [
      {
        title: "Capacitación empresarial en IA desde cero",
        text: "Programas 80% prácticos con pensum a medida por rubro (Inmobiliario, Educativo, Administrativo y People/L&D) sobre archivos y procesos reales.",
      },
      {
        title: "Gobernanza de IA y uso seguro",
        text: "Práctica certificada en Gobernanza de IA (CertiProf® AIGPC™): política interna de datos, privacidad y criterio de modelos antes de escalar.",
      },
      {
        title: "Sistemas educativos y tutores agénticos",
        text: "Campus LMS modernos, tutores IA entrenados con tu propio material y operación académica automatizada para equipos y estudiantes reales.",
      },
    ],
    projects: [
      { label: "PRAXUZ / campus, tienda y tutor IA en producción", href: "/work/praxuz" },
      { label: "ARCADE PORTFOLIO / sistemas en tiempo real bajo restricción", href: "/work/arcade-portfolio" },
    ],
  },
};

function resolveProjects(list) {
  return list.map((project) => {
    const id = project.href.split("/").pop();
    const [name, discipline] = project.label.split(" / ");
    return { ...project, name, discipline, image: projectMedia[id].cover };
  });
}

function AgenticEnablementContent() {
  const { lang } = useLanguage();
  const service = SERVICES[lang] || SERVICES.en;

  return (
    <main className={pageStyles.page} lang={lang}>
      <div className={styles.toggleSlot}>
        <LanguageToggle className={styles.toggle} />
      </div>
      <ServiceExperience
        service={service}
        direction={serviceDirections["agentic-enablement"]}
        projects={resolveProjects(service.projects)}
        extra={<EnablementCurriculum />}
        renderHeroVisual={() => <HeroAgent variant="teacher" />}
        renderCapabilities={({ service: s, direction }) => <EnablementCapabilities service={s} direction={direction} />}
        renderProcess={({ direction }) => <ProcessAgent steps={direction.steps} variant="cohort" />}
      />
    </main>
  );
}

export default function AgenticEnablementView({ initial = "en" }) {
  return (
    <LanguageProvider initial={initial}>
      <AgenticEnablementContent />
    </LanguageProvider>
  );
}
