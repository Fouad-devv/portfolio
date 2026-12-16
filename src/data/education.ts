import type { Experience } from "./types"

export const education: Experience[] = [
  {
    id: "ensa-ingenieur",
    type: "education",
    title: {
      fr: "Cycle ingénieur — Transformation Digitale Industrielle",
      en: "Engineering Degree — Industrial Digital Transformation",
    },
    org: { fr: "ENSA Béni Mellal", en: "ENSA Béni Mellal" },
    location: { fr: "Béni Mellal, Maroc", en: "Béni Mellal, Morocco" },
    period: {
      fr: "2025 – 2027 (diplôme prévu juil. 2027)",
      en: "2025 – 2027 (graduation Jul 2027)",
    },
    badge: { fr: "Ingénieur", en: "Engineer" },
    description: {
      fr: [
        "Formation en Transformation Digitale Industrielle, combinant informatique avancée, IoT, IA et systèmes cyber-physiques.",
      ],
      en: [
        "Engineering programme in Industrial Digital Transformation, combining advanced computer science, IoT, AI and cyber-physical systems.",
      ],
    },
  },
  {
    id: "ensa-prepa",
    type: "education",
    title: {
      fr: "Cycle préparatoire intégré",
      en: "Integrated Preparatory Cycle",
    },
    org: { fr: "ENSA Béni Mellal", en: "ENSA Béni Mellal" },
    location: { fr: "Béni Mellal, Maroc", en: "Béni Mellal, Morocco" },
    period: { fr: "2023 – 2025", en: "2023 – 2025" },
    badge: { fr: "Prépa", en: "Prep" },
    description: {
      fr: ["Cycle préparatoire intégré en mathématiques, physique et informatique."],
      en: ["Integrated preparatory programme in mathematics, physics and computer science."],
    },
  },
  {
    id: "bac",
    type: "education",
    title: {
      fr: "Baccalauréat Sciences Physiques et Chimiques",
      en: "High School Diploma — Physical and Chemical Sciences",
    },
    org: { fr: "Lycée Touria Sekkat", en: "Lycée Touria Sekkat" },
    location: { fr: "Mohammedia, Maroc", en: "Mohammedia, Morocco" },
    period: { fr: "2022", en: "2022" },
    badge: { fr: "Mention Très Bien", en: "High Distinction" },
    description: {
      fr: ["Baccalauréat obtenu avec la mention Très Bien."],
      en: ["High school diploma obtained with High Distinction."],
    },
  },
]
