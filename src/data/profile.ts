import type { Localized } from "./types"

export const profile = {
  name: "Fouad BANAN",
  email: "bananfouad9@gmail.com",
  github: "https://github.com/Fouad-devv",
  linkedin: "https://www.linkedin.com/in/fouad-banan",
  location: { fr: "Mohammedia, Maroc", en: "Mohammedia, Morocco" } satisfies Localized<string>,
  cvPath: "/cv/CV_DEV_Fouad_BANAN.pdf",
  profileImage: "/profile.png",
  canonicalUrl: "https://fouad-banan.vercel.app",

  title: {
    fr: "Élève ingénieur en Transformation Digitale Industrielle — ENSA Béni Mellal",
    en: "Engineering Student in Industrial Digital Transformation — ENSA Béni Mellal",
  } satisfies Localized<string>,

  roleLine: {
    fr: "Développeur Full-Stack & IA",
    en: "Full-Stack & AI Developer",
  } satisfies Localized<string>,

  roleCycle: {
    fr: ["Full-Stack", "IA & LLM", "Microservices", "Industrie 4.0"],
    en: ["Full-Stack", "AI & LLM", "Microservices", "Industry 4.0"],
  } satisfies Localized<string[]>,

  tagline: {
    fr: "Je conçois des applications web full-stack fiables — de l'architecture microservices à l'intégration de LLM — pour digitaliser des processus métier et industriels.",
    en: "I design reliable full-stack web applications — from microservices architecture to LLM integration — to digitalize business and industrial processes.",
  } satisfies Localized<string>,

  about: {
    fr: "Élève ingénieur en dernière année du cycle ingénieur en Transformation Digitale Industrielle à l'ENSA Béni Mellal. Développeur full-stack, je travaille avec React.js, Spring Boot, Node.js/Express, Python et l'optimisation combinatoire. Autonome, rigoureux et orienté impact, je recherche un stage de PFE pour contribuer à des systèmes intelligents et innovants.",
    en: "Final-year engineering student in Industrial Digital Transformation at ENSA Béni Mellal. As a full-stack developer, I work with React.js, Spring Boot, Node.js/Express, Python and combinatorial optimization. Self-driven, detail-oriented and impact-focused, I am looking for a final-year internship to contribute to intelligent and innovative systems.",
  } satisfies Localized<string>,

  availability: {
    fr: "Stage PFE de 4 à 6 mois au Maroc, à partir du 20 janvier 2027",
    en: "Final-year internship (4–6 months) in Morocco, from January 20, 2027",
  } satisfies Localized<string>,
} as const
