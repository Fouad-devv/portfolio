import type { Experience } from "./types"

export const experiences: Experience[] = [
  {
    id: "ventec",
    type: "work",
    title: {
      fr: "Stage PFA — Développeur Full-Stack & IA",
      en: "PFA Internship — Full-Stack & AI Developer",
    },
    org: { fr: "Ventec S.A.", en: "Ventec S.A." },
    location: { fr: "Casablanca, Maroc", en: "Casablanca, Morocco" },
    period: { fr: "13 juil. – 14 sept. 2026", en: "Jul 13 – Sep 14, 2026" },
    badge: { fr: "Stage PFA", en: "PFA Internship" },
    description: {
      fr: [
        "Conception et développement d'une plateforme full-stack digitalisant tout le processus de recrutement : offres, réception des CV, scoring IA, pipeline Kanban, entretiens, courriels automatiques.",
        "Architecture microservices : frontend React (Nginx), API REST Spring Boot, service IA FastAPI, PostgreSQL, Keycloak OIDC, Docker Compose, CI/CD GitHub Actions.",
        "Scoring IA avec cascade automatique de fournisseurs LLM (Gemini → Groq → SambaNova).",
      ],
      en: [
        "Design and development of a full-stack platform digitalising the entire recruitment process: job posts, CV intake, AI scoring, Kanban pipeline, interviews, automated emails.",
        "Microservices architecture: React frontend (Nginx), Spring Boot REST API, FastAPI AI service, PostgreSQL, Keycloak OIDC, Docker Compose, GitHub Actions CI/CD.",
        "AI scoring with automatic LLM provider cascade (Gemini → Groq → SambaNova).",
      ],
    },
    stack: ["Spring Boot", "React.js", "FastAPI", "PostgreSQL", "Keycloak", "Docker", "GitHub Actions", "LLM"],
  },
  {
    id: "somafaco",
    type: "work",
    title: {
      fr: "Stage d'initiation — IoT & Supervision industrielle",
      en: "Introductory Internship — IoT & Industrial Supervision",
    },
    org: { fr: "SOMAFACO", en: "SOMAFACO" },
    location: { fr: "Casablanca, Maroc", en: "Casablanca, Morocco" },
    period: { fr: "7 juil. – 7 août 2025", en: "Jul 7 – Aug 7, 2025" },
    badge: { fr: "Stage", en: "Internship" },
    description: {
      fr: [
        "Supervision de 5 chambres froides à −18 °C avec alertes SMS (Twilio) en cas de dérive de température ou d'ouverture prolongée de la porte.",
        "Architecture ESP32 → WiFi → InfluxDB → Grafana → Flask (détection d'anomalies).",
        "Script de simulation Python pour valider le système avant déploiement.",
      ],
      en: [
        "Supervision of 5 cold rooms at −18 °C with SMS alerts (Twilio) on temperature drift or prolonged door opening.",
        "ESP32 → WiFi → InfluxDB → Grafana → Flask (anomaly detection) architecture.",
        "Python simulation script to validate the system before deployment.",
      ],
    },
    stack: ["ESP32", "MQTT", "InfluxDB", "Grafana", "Flask", "Twilio", "Python"],
  },
  {
    id: "club-industrie",
    type: "association",
    title: {
      fr: "Responsable Marketing",
      en: "Marketing Manager",
    },
    org: { fr: "Club Industrie 4.0, ENSA Béni Mellal", en: "Industry 4.0 Club, ENSA Béni Mellal" },
    location: { fr: "Béni Mellal, Maroc", en: "Béni Mellal, Morocco" },
    period: { fr: "2024", en: "2024" },
    badge: { fr: "Associatif", en: "Association" },
    description: {
      fr: ["Organisation d'événements et communication autour des thématiques de l'industrie 4.0."],
      en: ["Event organisation and communication around Industry 4.0 topics."],
    },
  },
]
