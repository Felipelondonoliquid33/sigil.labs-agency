import AgenticEnablementView from "@/app/services/agentic-enablement/AgenticEnablementView";

const EN = "/services/agentic-enablement";
const PATH = "/es/services/capacitacion-ia";
const TITLE = "Capacitación Empresarial en IA, Gobernanza (AIGPC) y Sistemas Educativos | SIGIL LABS";
const DESCRIPTION =
  "Capacitación en IA desde cero con pensum a medida para empresas, certificación en Gobernanza de IA (CertiProf® AIGPC™), plataformas educativas LMS y tutores agénticos. 9 años en EdTech.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { en: EN, es: PATH, "x-default": EN } },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    siteName: "SIGIL LABS",
    locale: "es_CO",
    type: "website",
    images: [
      {
        url: "/showcase/opt/sigil_labs_updated_hero.webp",
        width: 1200,
        height: 630,
        alt: "Capacitación en IA y Sistemas Educativos — SIGIL LABS",
      },
    ],
  },
};

export default function CapacitacionIASpanishPage() {
  return <AgenticEnablementView initial="es" />;
}
