import AgenticEnablementView from "./AgenticEnablementView";

const PATH = "/services/agentic-enablement";
const ES = "/es/services/capacitacion-ia";
const TITLE = "AI Training, AI Governance (AIGPC) & Educational Systems | SIGIL LABS";
const DESCRIPTION =
  "Corporate AI training from scratch, CertiProf® AI Governance Certified (AIGPC™) adoption, custom LMS platforms and agentic AI tutors. 9+ years in EdTech. SIGIL LABS, Bogotá.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { en: PATH, es: ES, "x-default": PATH } },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    siteName: "SIGIL LABS",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/showcase/opt/sigil_labs_updated_hero.webp",
        width: 1200,
        height: 630,
        alt: "SIGIL LABS — AI Training & Agentic Enablement",
      },
    ],
  },
};

export default function AgenticEnablementPage() {
  return <AgenticEnablementView initial="en" />;
}
