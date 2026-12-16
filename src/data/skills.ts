import type { Skill, SkillGroup } from "./types"

function s(name: string, icon?: string): Skill {
  return { name, icon }
}

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: { fr: "Frontend", en: "Frontend" },
    skills: [
      s("React.js"),
      s("TypeScript"),
      s("JavaScript (ES6+)"),
      s("Tailwind CSS"),
      s("HTML5 / CSS3"),
      s("React Native (Expo)"),
      s("Vite"),
    ],
  },
  {
    id: "backend",
    label: { fr: "Backend", en: "Backend" },
    skills: [
      s("Spring Boot (Java)"),
      s("Spring Cloud Gateway"),
      s("Node.js / Express.js"),
      s("FastAPI (Python)"),
      s("API REST"),
      s("Swagger / OpenAPI"),
    ],
  },
  {
    id: "ai",
    label: { fr: "IA & Data", en: "AI & Data" },
    skills: [
      s("Intégration LLM (Gemini, Groq, SambaNova)"),
      s("RAG"),
      s("Machine Learning (scikit-learn, XGBoost, LightGBM)"),
      s("PySpark / Delta Lake"),
      s("OR-Tools (optimisation combinatoire)"),
    ],
  },
  {
    id: "databases",
    label: { fr: "Bases de données", en: "Databases" },
    skills: [
      s("PostgreSQL"),
      s("TimescaleDB"),
      s("MongoDB"),
      s("MySQL"),
      s("InfluxDB"),
      s("Redis"),
    ],
  },
  {
    id: "devops",
    label: { fr: "DevOps & Sécurité", en: "DevOps & Security" },
    skills: [
      s("Docker / Docker Compose"),
      s("GitHub Actions (CI/CD)"),
      s("Nginx"),
      s("Keycloak (OAuth2 / OIDC)"),
      s("Clerk"),
      s("Git / GitHub"),
      s("Postman"),
    ],
  },
  {
    id: "iot",
    label: { fr: "IoT & Industrie 4.0", en: "IoT & Industry 4.0" },
    skills: [
      s("ESP32"),
      s("MQTT (Mosquitto)"),
      s("Grafana"),
      s("Odoo (ERP)"),
      s("Architecture microservices"),
    ],
  },
  {
    id: "methods",
    label: { fr: "Méthodes", en: "Methods" },
    skills: [s("Agile / Scrum"), s("UML"), s("Gestion de production")],
  },
]

export const languages = [
  { name: { fr: "Arabe", en: "Arabic" }, level: { fr: "Langue maternelle", en: "Native" } },
  { name: { fr: "Français", en: "French" }, level: { fr: "Intermédiaire", en: "Intermediate" } },
  { name: { fr: "Anglais", en: "English" }, level: { fr: "Intermédiaire", en: "Intermediate" } },
] as const
