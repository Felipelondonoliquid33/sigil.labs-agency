// Cada artículo nuevo = carpeta en public/blog/<slug>/ (con og.jpg y preview-1..3.jpg) + una entrada aquí
// + su regla de rewrite en next.config.mjs. El sitemap y /blog leen esta lista.
export const blogPosts = [
  {
    slug: "la-que-bajo-del-monte",
    title: "La que bajó del monte",
    tag: "Interactive article",
    lang: "ES · Colombia",
    date: "2026-12-07",
    readingTime: "18 min",
    excerpt:
      "Forced displacement and paramilitarism in Colombia, told as a dual-perspective interactive narrative between the countryside and the city.",
    tagline:
      "Para los casi nueve millones que salieron con lo que cabía en las manos. Rosa es un personaje compuesto; las cifras son reales.",
    image: "/blog/la-que-bajo-del-monte/og.jpg",
    previews: [
      "/blog/la-que-bajo-del-monte/preview-1.png",
      "/blog/la-que-bajo-del-monte/preview-2.png",
      "/blog/la-que-bajo-del-monte/preview-3.png",
    ],
  },
  {
    slug: "generacion-rebusque",
    title: "Generación Rebusque",
    tag: "Interactive article",
    lang: "ES · Colombia",
    date: "2026-11-16",
    readingTime: "25 min",
    excerpt:
      "Work, housing and AI for the generation born in 1991, told as an interactive essay with Colombian data (DANE).",
    tagline: "Nacimos con la promesa de que el futuro era nuestro. Treinta y cinco años después, seguimos rebuscándonos la vida.",
    image: "/blog/generacion-rebusque/og.jpg",
    previews: [
      "/blog/generacion-rebusque/preview-1.png",
      "/blog/generacion-rebusque/preview-2.png",
      "/blog/generacion-rebusque/preview-3.png",
    ],
  },
];
