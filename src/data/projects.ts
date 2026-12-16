import type { Project } from "./types"

export const projects: Project[] = [
  {
    slug: "ventec-grh",
    title: {
      fr: "Plateforme RH de recrutement assistée par IA",
      en: "AI-Assisted HR Recruitment Platform",
    },
    subtitle: {
      fr: "Digitalisation complète du processus de recrutement",
      en: "Full digitalisation of the recruitment pipeline",
    },
    context: { fr: "Stage PFA — Ventec S.A., Casablanca", en: "PFA Internship — Ventec S.A., Casablanca" },
    year: "2026",
    categories: ["fullstack", "ai"],
    summary: {
      fr: "Plateforme full-stack qui digitalise tout le processus de recrutement, de la réception des CV par email jusqu'aux entretiens, avec un scoring IA des candidatures.",
      en: "Full-stack platform that digitalizes the entire recruitment process, from email CV intake to interviews, with AI-based candidate scoring.",
    },
    highlights: {
      fr: [
        "Collecte automatique des candidatures par messagerie (IMAP) et extraction du contenu des CV, y compris les PDF scannés (OCR).",
        "Scoring en deux temps (filtre déterministe, puis évaluation par LLM), avec cascade automatique de fournisseurs Gemini → Groq → SambaNova pour assurer la continuité malgré les quotas.",
        "Évaluation anonymisée : le nom, l'âge et le genre des candidats ne sont pas transmis au LLM.",
        "Pipeline Kanban, planification des entretiens, guides d'entretien générés par IA, liste personnalisée des documents administratifs exportable en PDF.",
        "SSO OIDC avec Keycloak, journal d'audit complet, conformité à la loi 09-08.",
        "Déploiement 100 % interne : Docker Compose, Nginx en reverse proxy HTTPS, CI/CD GitHub Actions.",
      ],
      en: [
        "Automatic CV collection via email (IMAP) with text extraction including scanned PDF OCR.",
        "Two-stage scoring (deterministic filter then LLM evaluation) with automatic provider cascade Gemini → Groq → SambaNova to ensure continuity despite API quotas.",
        "Anonymised evaluation: candidate name, age and gender are not sent to the LLM.",
        "Kanban pipeline, interview scheduling, AI-generated interview guides, and personalised administrative document checklist exportable as PDF.",
        "OIDC SSO with Keycloak, full audit trail, compliance with Moroccan law 09-08.",
        "100% on-premise deployment: Docker Compose, Nginx HTTPS reverse proxy, GitHub Actions CI/CD.",
      ],
    },
    architecture: [
      { id: "email", label: "Email (IMAP)", type: "external", edges: ["api"] },
      { id: "api", label: "API Spring Boot", type: "service", edges: ["db", "ai"] },
      { id: "ai", label: "Service IA FastAPI", type: "service", edges: ["gemini", "groq", "samba"] },
      { id: "gemini", label: "Gemini", type: "external" },
      { id: "groq", label: "Groq", type: "external" },
      { id: "samba", label: "SambaNova", type: "external" },
      { id: "db", label: "PostgreSQL", type: "db" },
      { id: "frontend", label: "React (Nginx)", type: "client", edges: ["api", "keycloak"] },
      { id: "keycloak", label: "Keycloak (OIDC)", type: "infra", edges: ["api"] },
    ],
    stack: ["React.js", "Nginx", "Spring Boot", "Java", "FastAPI", "Python", "PostgreSQL", "Keycloak", "Docker Compose", "GitHub Actions", "Gemini", "Groq", "SambaNova"],
    links: {},
    visibility: "private",
    featured: true,
    cover: "ventec",
  },
  {
    slug: "cold-chain-monitoring",
    title: {
      fr: "SmartFactory : Cold Chain Monitoring",
      en: "SmartFactory: Cold Chain Monitoring",
    },
    subtitle: {
      fr: "Surveillance IoT de la chaîne du froid avec IA et ERP",
      en: "IoT cold chain monitoring with AI and ERP integration",
    },
    context: {
      fr: "Projet académique — module Smart Factory, ENSA Béni Mellal",
      en: "Academic project — Smart Factory module, ENSA Béni Mellal",
    },
    categories: ["fullstack", "iot", "ai"],
    summary: {
      fr: "Plateforme IoT full-stack de surveillance de la chaîne du froid : suivi en temps réel, détection des excursions, prédiction d'anomalies par ML et synchronisation avec l'ERP Odoo.",
      en: "Full-stack IoT platform for cold chain monitoring: real-time tracking, excursion detection, ML anomaly prediction and Odoo ERP synchronisation.",
    },
    highlights: {
      fr: [
        "Architecture microservices : API Gateway Spring Cloud Gateway (JWT, routage, circuit breakers, rate limiting Redis), service Core Spring Boot 3 / Java 21.",
        "Service IA FastAPI : prédiction LightGBM et détection d'anomalies par Isolation Forest.",
        "Simulateur de capteurs basé sur un modèle physique, publiant en MQTT (Mosquitto) ; stockage TimescaleDB.",
        "Alertes en temps réel via WebSocket (STOMP).",
        "Application mobile Expo / React Native en TypeScript avec connexion Keycloak OIDC.",
        "Synchronisation bidirectionnelle avec Odoo 17 via JSON-RPC.",
      ],
      en: [
        "Microservices architecture: Spring Cloud Gateway (JWT, routing, circuit breakers, Redis rate limiting), Spring Boot 3 / Java 21 Core service.",
        "FastAPI AI service: LightGBM prediction and Isolation Forest anomaly detection.",
        "Physics-based sensor simulator publishing over MQTT (Mosquitto); TimescaleDB time-series storage.",
        "Real-time alerts via WebSocket (STOMP).",
        "TypeScript Expo / React Native mobile app with Keycloak OIDC login.",
        "Bi-directional synchronisation with Odoo 17 via JSON-RPC.",
      ],
    },
    architecture: [
      { id: "sim", label: "Simulateur capteurs", type: "client", edges: ["mqtt"] },
      { id: "mqtt", label: "MQTT (Mosquitto)", type: "infra", edges: ["core"] },
      { id: "core", label: "Core Service (Spring Boot 3)", type: "service", edges: ["tsdb", "ai", "odoo"] },
      { id: "ai", label: "AI Service (FastAPI)", type: "service" },
      { id: "tsdb", label: "TimescaleDB", type: "db" },
      { id: "odoo", label: "Odoo 17", type: "external" },
      { id: "gateway", label: "Spring Cloud Gateway", type: "infra", edges: ["core"] },
      { id: "mobile", label: "Mobile App (Expo)", type: "client", edges: ["gateway"] },
      { id: "keycloak", label: "Keycloak (OIDC)", type: "infra", edges: ["gateway"] },
    ],
    stack: ["Spring Boot 3", "Java 21", "Spring Cloud Gateway", "FastAPI", "LightGBM", "scikit-learn", "PostgreSQL / TimescaleDB", "Redis", "MQTT", "WebSocket", "Odoo 17", "Keycloak", "React Native (Expo)", "TypeScript", "Docker"],
    links: { repo: "https://github.com/Fouad-devv/Cold-Chain-Monitoring" },
    visibility: "public",
    featured: true,
    cover: "cold-chain",
  },
  {
    slug: "seismoroute",
    title: {
      fr: "SeismoRoute : TSP-Séisme Béni Mellal",
      en: "SeismoRoute: Earthquake TSP Béni Mellal",
    },
    subtitle: {
      fr: "Optimisation des tournées de secours post-séisme",
      en: "Post-earthquake relief route optimisation",
    },
    context: {
      fr: "Projet académique — logistique humanitaire post-séisme",
      en: "Academic project — post-earthquake humanitarian logistics",
    },
    categories: ["fullstack", "optimization"],
    summary: {
      fr: "Système de logistique humanitaire pour la région Béni Mellal-Khénifra : optimisation des tournées de secours après un séisme, en multi-dépôts avec fenêtres de temps et flotte hétérogène.",
      en: "Humanitarian logistics system for the Béni Mellal-Khénifra region: post-earthquake relief route optimisation with multi-depot, time windows and heterogeneous fleet (MDVRPTW-HF).",
    },
    highlights: {
      fr: [
        "Solveur Python OR-Tools (RoutingModel, Guided Local Search) exposé en microservice FastAPI.",
        "Matrice de distances routières réelles via OSRM, avec repli sur geopy.",
        "Carte interactive Leaflet avec tracé des itinéraires et tableau de bord Recharts.",
        "API Node.js / Express protégée par Keycloak (rôles admin et analyst).",
        "MongoDB avec index géospatial 2dsphere ; lancement complet avec Docker Compose.",
      ],
      en: [
        "Python OR-Tools solver (RoutingModel, Guided Local Search) exposed as a FastAPI microservice.",
        "Real road distance matrix via OSRM with geopy fallback.",
        "Interactive Leaflet map with route drawing and Recharts dashboard.",
        "Node.js / Express API protected by Keycloak (admin and analyst roles).",
        "MongoDB with 2dsphere geospatial index; full deployment with Docker Compose.",
      ],
    },
    architecture: [
      { id: "frontend", label: "React + Vite", type: "client", edges: ["api"] },
      { id: "api", label: "API Express", type: "service", edges: ["solver", "mongo"] },
      { id: "solver", label: "Solveur FastAPI (OR-Tools)", type: "service", edges: ["osrm"] },
      { id: "osrm", label: "OSRM", type: "external" },
      { id: "mongo", label: "MongoDB", type: "db" },
      { id: "keycloak", label: "Keycloak (OIDC)", type: "infra", edges: ["frontend", "api"] },
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Zustand", "React Query", "Leaflet", "Recharts", "Node.js", "Express", "FastAPI", "OR-Tools", "OSRM", "MongoDB", "Keycloak", "Docker"],
    links: { repo: "https://github.com/Fouad-devv/SeismoRoute" },
    visibility: "public",
    featured: true,
    cover: "seismoroute",
  },
  {
    slug: "chatbot-rag-code-du-travail",
    title: {
      fr: "ChatBot RAG : Code du travail marocain",
      en: "RAG ChatBot: Moroccan Labour Code",
    },
    subtitle: {
      fr: "Assistant conversationnel sur le droit du travail",
      en: "Conversational assistant on Moroccan labour law",
    },
    context: { fr: "Projet académique", en: "Academic project" },
    categories: ["ai", "fullstack"],
    summary: {
      fr: "Assistant conversationnel qui répond aux questions sur le code du travail marocain grâce à une recherche sémantique (RAG) dans le texte de loi.",
      en: "Conversational assistant that answers questions about the Moroccan labour code using semantic search (RAG) over the full legal text.",
    },
    highlights: {
      fr: [
        "Service RAG FastAPI : extraction du texte de loi (pdfplumber), embeddings et reranking (Voyage AI, Cohere), génération des réponses par LLM (Groq, Gemini).",
        "Interface de chat React avec rendu Markdown des réponses.",
        "Backend Node.js / Express avec MongoDB et authentification Keycloak.",
      ],
      en: [
        "FastAPI RAG service: legal text extraction (pdfplumber), embeddings and reranking (Voyage AI, Cohere), answer generation with LLM (Groq, Gemini).",
        "React chat interface with Markdown rendering for answers.",
        "Node.js / Express backend with MongoDB and Keycloak authentication.",
      ],
    },
    architecture: [
      { id: "chat", label: "React Chat", type: "client", edges: ["api"] },
      { id: "api", label: "API Express", type: "service", edges: ["rag", "mongo"] },
      { id: "rag", label: "Service RAG (FastAPI)", type: "service", edges: ["llm", "vectordb"] },
      { id: "llm", label: "LLM (Groq / Gemini)", type: "external" },
      { id: "vectordb", label: "Index vectoriel", type: "db" },
      { id: "mongo", label: "MongoDB", type: "db" },
      { id: "keycloak", label: "Keycloak (OIDC)", type: "infra", edges: ["chat", "api"] },
    ],
    stack: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "FastAPI", "Python", "RAG", "Groq", "Gemini", "Cohere", "Voyage AI", "Keycloak"],
    links: { repo: "https://github.com/Fouad-devv/ChatBot-RAG-Code-du-Travail" },
    visibility: "public",
    featured: true,
    cover: "chatbot-rag",
  },
  {
    slug: "instafrigo",
    title: { fr: "INSTA FRIGO : site vitrine", en: "INSTA FRIGO: Company Website" },
    subtitle: {
      fr: "Site vitrine pour un spécialiste de la réfrigération industrielle",
      en: "Website for an industrial refrigeration specialist",
    },
    context: {
      fr: "Projet client — entreprise de réfrigération industrielle au Maroc",
      en: "Client project — industrial refrigeration company in Morocco",
    },
    categories: ["web"],
    summary: {
      fr: "Site vitrine conçu, développé et déployé pour INSTA FRIGO, spécialiste de la réfrigération industrielle au Maroc.",
      en: "Website designed, developed and deployed for INSTA FRIGO, an industrial refrigeration specialist in Morocco.",
    },
    highlights: {
      fr: [
        "Pages Accueil, À propos, Services et Contact.",
        "Design responsive, optimisé pour le référencement et déployé sur Vercel.",
      ],
      en: [
        "Home, About, Services and Contact pages.",
        "Responsive design, SEO-optimised and deployed on Vercel.",
      ],
    },
    stack: ["React", "Vite", "Vercel"],
    links: { live: "https://instafrigo.vercel.app/" },
    visibility: "private",
    featured: true,
    cover: "instafrigo",
  },
  {
    slug: "gmpp",
    title: {
      fr: "GMPP : Gestion de la maintenance préventive planifiée",
      en: "GMPP: Planned Preventive Maintenance",
    },
    subtitle: {
      fr: "Application de maintenance préventive d'équipements industriels",
      en: "Preventive maintenance app for industrial equipment",
    },
    context: { fr: "Projet académique", en: "Academic project" },
    categories: ["fullstack"],
    summary: {
      fr: "Application de maintenance préventive d'équipements industriels : tableau de bord, planification et suivi des interventions.",
      en: "Industrial equipment preventive maintenance app: dashboard, scheduling and intervention tracking.",
    },
    highlights: {
      fr: [
        "API REST Spring Boot (Spring Security, JPA, validation, Actuator), documentée avec Swagger / OpenAPI.",
        "Gestion des utilisateurs et des rôles via l'API d'administration Keycloak.",
        "Tableau de bord React avec graphiques Recharts ; base PostgreSQL.",
      ],
      en: [
        "Spring Boot REST API (Spring Security, JPA, validation, Actuator), documented with Swagger / OpenAPI.",
        "User and role management via the Keycloak admin API.",
        "React dashboard with Recharts charts; PostgreSQL database.",
      ],
    },
    stack: ["Spring Boot", "Java", "Spring Security", "JPA", "PostgreSQL", "Keycloak", "React", "Tailwind CSS", "Recharts", "Swagger / OpenAPI"],
    links: { repo: "https://github.com/Fouad-devv/GMPP-Maintenance-Preventive" },
    visibility: "public",
    featured: false,
    cover: "gmpp",
  },
  {
    slug: "lumiquality-ai",
    title: {
      fr: "LumiQuality AI : qualité en injection plastique",
      en: "LumiQuality AI: Plastic Injection Quality",
    },
    subtitle: {
      fr: "Prédiction de la qualité des pièces plastiques par ML",
      en: "ML-based quality prediction for plastic injection parts",
    },
    context: { fr: "Projet académique", en: "Academic project" },
    categories: ["ai", "fullstack"],
    summary: {
      fr: "Modèle de machine learning qui prédit la qualité des pièces plastiques produites par injection, avec un F1-score de 0,98, intégré dans une application web.",
      en: "Machine learning model predicting plastic injection part quality with an F1-score of 0.98, integrated in a web application.",
    },
    highlights: {
      fr: [
        "Service ML FastAPI (scikit-learn, XGBoost, pandas).",
        "Interface React avec visualisations Recharts.",
        "Backend Node.js / Express avec MongoDB et authentification Keycloak.",
      ],
      en: [
        "FastAPI ML service (scikit-learn, XGBoost, pandas).",
        "React interface with Recharts visualisations.",
        "Node.js / Express backend with MongoDB and Keycloak authentication.",
      ],
    },
    stack: ["Python", "scikit-learn", "XGBoost", "pandas", "FastAPI", "React", "Recharts", "Node.js", "Express", "MongoDB", "Keycloak"],
    links: { repo: "https://github.com/Fouad-devv/LumiQuality-AI" },
    visibility: "public",
    featured: false,
    cover: "lumiquality",
  },
  {
    slug: "micromouse-lab",
    title: {
      fr: "MicroMouse Lab : simulateur de labyrinthe",
      en: "MicroMouse Lab: Maze Simulator",
    },
    subtitle: {
      fr: "Simulateur professionnel de labyrinthe Micromouse en React",
      en: "Professional Micromouse maze simulator in React",
    },
    context: {
      fr: "Projet d'équipe — module Optimisation pilotée par les données, ENSA Béni Mellal",
      en: "Team project — Data-Driven Optimisation module, ENSA Béni Mellal",
    },
    categories: ["optimization"],
    summary: {
      fr: "Simulateur de labyrinthe Micromouse en React : génération, import, édition et résolution de labyrinthes, avec simulation réaliste du robot.",
      en: "React Micromouse maze simulator: maze generation, import, editing and solving, with realistic robot simulation.",
    },
    highlights: {
      fr: [
        "Génération reproductible par graine : Backtracker, Prim, Kruskal, division récursive.",
        "Import depuis une image (détection automatique des murs) ou depuis un fichier JSON, .maz ou .txt ; éditeur avec annuler/refaire.",
        "Simulation réaliste en 5 phases : exploration (capteurs IR / ToF), retour, preuve du chemin optimal, calcul du chemin, course rapide avec profil de vitesse trapézoïdal.",
        "Algorithmes : Flood Fill modifié, suivi de mur, A* pondéré, Dijkstra et BFS, avec animation de la frontière.",
      ],
      en: [
        "Seeded reproducible generation: Backtracker, Prim, Kruskal, recursive division.",
        "Import from an image (automatic wall detection) or JSON, .maz or .txt file; editor with undo/redo.",
        "Realistic 5-phase simulation: exploration (IR / ToF sensors), return to start, optimal path proof, path computation, fast run with trapezoidal speed profile.",
        "Algorithms: modified Flood Fill, wall following, weighted A*, Dijkstra and BFS, with frontier animation.",
      ],
    },
    stack: ["React", "JavaScript", "A*", "Dijkstra", "BFS", "Flood Fill"],
    links: { repo: "https://github.com/Fouad-devv/Simulation_Labyrinthe" },
    visibility: "public",
    featured: false,
    cover: "micromouse",
  },
  {
    slug: "mrp-gestion-production",
    title: {
      fr: "MRP : gestion de production",
      en: "MRP: Production Management",
    },
    subtitle: {
      fr: "Planification des besoins pour la production de jantes",
      en: "Material requirements planning for rim production",
    },
    context: { fr: "Projet académique", en: "Academic project" },
    categories: ["fullstack"],
    summary: {
      fr: "Application de planification des besoins (MRP) pour la production de jantes 17 pouces.",
      en: "Material requirements planning (MRP) application for 17-inch rim production.",
    },
    highlights: {
      fr: [
        "Calcul des besoins en composants à partir d'une nomenclature arborescente.",
        "Gestion des ordres de fabrication et de réapprovisionnement.",
        "Interface React avec tableau de bord et historique de production.",
        "API REST Node.js / Express avec MongoDB et authentification Keycloak.",
      ],
      en: [
        "Component requirements calculation from a tree-structured bill of materials.",
        "Manufacturing and replenishment order management.",
        "React interface with production dashboard and history.",
        "Node.js / Express REST API with MongoDB and Keycloak authentication.",
      ],
    },
    stack: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Keycloak"],
    links: { repo: "https://github.com/Fouad-devv/MRP-Gestion-Production" },
    visibility: "public",
    featured: false,
    cover: "mrp",
  },
  {
    slug: "data-lake-industriel",
    title: {
      fr: "Data Lake industriel : architecture Bronze / Silver / Gold",
      en: "Industrial Data Lake: Bronze / Silver / Gold Architecture",
    },
    subtitle: {
      fr: "Pipeline de données industrielles en architecture médaillon",
      en: "Industrial data pipeline with medallion architecture",
    },
    context: { fr: "Projet académique de data engineering", en: "Academic data engineering project" },
    categories: ["data"],
    summary: {
      fr: "Pipeline de données industrielles en architecture médaillon : génération des données brutes, puis couches Bronze, Silver et Gold avec PySpark et Delta Lake.",
      en: "Industrial data pipeline in medallion architecture: raw data generation, then Bronze, Silver and Gold layers with PySpark and Delta Lake.",
    },
    highlights: {
      fr: [
        "Couche Bronze : ingestion des données brutes sans transformation.",
        "Couche Silver : nettoyage, dédoublonnage et enrichissement des données.",
        "Couche Gold : agrégations prêtes pour l'analyse et la visualisation.",
      ],
      en: [
        "Bronze layer: raw data ingestion with no transformation.",
        "Silver layer: data cleaning, deduplication and enrichment.",
        "Gold layer: aggregations ready for analysis and visualisation.",
      ],
    },
    stack: ["Python", "PySpark", "Delta Lake"],
    links: { repo: "https://github.com/Fouad-devv/data_lake-industriel" },
    visibility: "public",
    featured: false,
    cover: "data-lake",
  },
  {
    slug: "supervision-chambres-froides",
    title: {
      fr: "Supervision IoT de chambres froides",
      en: "IoT Cold Room Supervision",
    },
    subtitle: {
      fr: "Supervision de 5 chambres froides avec alertes SMS",
      en: "Supervision of 5 cold rooms with SMS alerts",
    },
    context: {
      fr: "Stage d'initiation — SOMAFACO, Casablanca · 2025",
      en: "Introductory internship — SOMAFACO, Casablanca · 2025",
    },
    year: "2025",
    categories: ["iot"],
    summary: {
      fr: "Supervision de 5 chambres froides à −18 °C avec alertes SMS en cas de dérive de température ou d'ouverture prolongée de la porte.",
      en: "Supervision of 5 cold rooms at −18 °C with SMS alerts on temperature drift or prolonged door opening.",
    },
    highlights: {
      fr: [
        "Architecture ESP32 → WiFi → InfluxDB (temps réel) → Grafana (dashboard) → Flask (détection d'anomalies).",
        "Alertes SMS via Twilio en cas de dérive de température ou d'ouverture prolongée de porte.",
        "Script de simulation Python pour valider le système avant déploiement.",
      ],
      en: [
        "ESP32 → WiFi → InfluxDB (real-time) → Grafana (dashboard) → Flask (anomaly detection) architecture.",
        "SMS alerts via Twilio on temperature drift or prolonged door opening.",
        "Python simulation script to validate the system before deployment.",
      ],
    },
    architecture: [
      { id: "esp32", label: "ESP32", type: "client", edges: ["influx"] },
      { id: "influx", label: "InfluxDB", type: "db", edges: ["grafana", "flask"] },
      { id: "grafana", label: "Grafana", type: "external" },
      { id: "flask", label: "Flask (anomalies)", type: "service", edges: ["twilio"] },
      { id: "twilio", label: "Twilio SMS", type: "external" },
    ],
    stack: ["ESP32", "MQTT", "InfluxDB", "Grafana", "Flask", "Twilio", "Python"],
    links: {},
    visibility: "private",
    featured: false,
    cover: "somafaco",
  },
]

export const featuredProjects = projects.filter((p) => p.featured)

export const otherRepos = [
  {
    name: "TPs_GL",
    description: {
      fr: "Travaux pratiques de Génie Logiciel en Java",
      en: "Software Engineering lab work in Java",
    },
    url: "https://github.com/Fouad-devv/TPs_GL",
  },
]
