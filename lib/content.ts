export type Lang = "fr" | "en";

type T = Record<Lang, string>;

export type Project = {
  title: string | T;
  kind: T;
  summary: T;
  points: Record<Lang, string[]>;
  stack: string[];
  links?: { label: T; href: string }[];
};

// Replaced with the real GitHub username when the repo is pushed.
export const GITHUB_USER = "YOUR_GITHUB_USERNAME";
export const EMAIL = "YOUR_CONTACT_EMAIL";

export const ui = {
  role: {
    fr: "Développeur full-stack et ingénieur automatisation",
    en: "Full-stack developer and automation engineer",
  },
  intro: {
    fr: "Je construis des sites Next.js et les automatisations qui font tourner une équipe commerciale : leads, rendez-vous, relances et rapports, sans copier-coller.",
    en: "I build Next.js websites and the automations that run a sales team: leads, appointments, follow-ups and reports, without copy-paste.",
  },
  where: {
    fr: "Marrakech, Maroc. Disponible en remote, en français, anglais et arabe.",
    en: "Marrakech, Morocco. Available remotely, in French, English and Arabic.",
  },
  contact: { fr: "Me contacter", en: "Get in touch" },
  seeWork: { fr: "Voir les projets", en: "See the projects" },
  diagramCaption: {
    fr: "Un de mes pipelines en production : un prospect arrive, il est qualifié, enregistré et relancé automatiquement.",
    en: "One of my production pipelines: a lead comes in, gets qualified, logged and followed up automatically.",
  },
  sitesTitle: { fr: "Sites et applications", en: "Websites and apps" },
  sitesLede: {
    fr: "Des produits en ligne, de la base de données à l'interface.",
    en: "Live products, from the database to the interface.",
  },
  autoTitle: { fr: "Automatisations", en: "Automations" },
  autoLede: {
    fr: "Ce qui tourne en coulisses d'un centre d'appels qui planifie des rendez-vous pour plusieurs sociétés.",
    en: "What runs behind a call center that books appointments for several companies.",
  },
  aboutTitle: { fr: "Parcours", en: "Background" },
  about: {
    fr: [
      "Depuis juillet 2024, je suis Developer & IT Team Lead dans une entreprise de rénovation énergétique : je gère l'IT, les outils internes et une équipe de développeurs, au contact direct du centre d'appels et des commerciaux.",
      "En parallèle, je termine un diplôme d'ingénieur en cybersécurité à l'UPM Marrakech. Ça se voit dans mon travail : revues de sécurité des stacks, authentification des domaines email (SPF, DKIM, DMARC), conformité RGPD des formulaires.",
    ],
    en: [
      "Since July 2024 I've been Developer & IT Team Lead at an energy-renovation company: I run IT, internal tools and a small dev team, working directly with the call center and the sales reps.",
      "Alongside that, I'm finishing a cybersecurity engineering degree at UPM Marrakech. It shows in my work: security reviews of the stack, email domain authentication (SPF, DKIM, DMARC), GDPR-compliant forms.",
    ],
  },
  skillsTitle: { fr: "Outils", en: "Tools" },
  footer: {
    fr: "Un projet de site ou d'automatisation ? Écris-moi, je réponds sous 24 h.",
    en: "Have a website or automation project? Email me, I reply within 24 hours.",
  },
  repo: { fr: "Code sur GitHub", en: "Code on GitHub" },
  visit: { fr: "Voir le site", en: "Visit the site" },
};

export const skills = [
  { group: { fr: "Web", en: "Web" }, items: ["Next.js", "React", "Tailwind CSS", "Node.js", "PHP", "TypeScript"] },
  { group: { fr: "Données", en: "Data" }, items: ["Supabase", "PostgreSQL", "MySQL", "REST APIs", "Python (pandas, openpyxl)"] },
  { group: { fr: "Automatisation", en: "Automation" }, items: ["n8n", "Google Apps Script", "Brevo", "Twilio", "Telegram bots", "Claude Code, MCP"] },
  { group: { fr: "Sécurité et SEO", en: "Security and SEO" }, items: ["Pentest web (bases)", "SPF / DKIM / DMARC", "RGPD", "SEO et GEO", "JSON-LD"] },
];

export const sites: Project[] = [
  {
    title: "Ma France Locale",
    kind: { fr: "Plateforme rénovation énergétique", en: "Energy-renovation platform" },
    summary: {
      fr: "Plateforme qui aide les particuliers à estimer leurs aides et leur performance énergétique avant un projet de rénovation.",
      en: "Platform that helps homeowners estimate their grants and energy performance before a renovation project.",
    },
    points: {
      fr: [
        "Trois simulateurs : aides MaPrimeRénov', estimation DPE, test de confort",
        "Base Supabase (5 tables) et espace connecté",
        "Stratégie SEO et GEO : métadonnées, schema JSON-LD, contenu FAQ, fiche Google Business",
        "Revue de cybersécurité de la stack",
      ],
      en: [
        "Three simulators: MaPrimeRénov' grants, DPE energy rating estimate, comfort test",
        "Supabase database (5 tables) and signed-in area",
        "SEO and GEO strategy: metadata, JSON-LD schema, FAQ content, Google Business Profile",
        "Security review of the stack",
      ],
    },
    stack: ["Next.js", "Tailwind", "Supabase"],
  },
  {
    title: "Harmonie & Patrimoine",
    kind: { fr: "Site vitrine et prospection", en: "Website and lead generation" },
    summary: {
      fr: "Site d'un cabinet de services patrimoniaux, avec un pipeline de prospection branché derrière.",
      en: "Website for a wealth-and-property services firm, with a prospecting pipeline wired behind it.",
    },
    points: {
      fr: [
        "Landing page hébergée sur Hostinger, SEO local et données structurées",
        "Page de confidentialité RGPD avec consentement explicite (case + « Je confirme »)",
        "Pipeline Telegram → n8n → Google Sheets → email Brevo (PHP)",
      ],
      en: [
        "Landing page on Hostinger, local SEO and structured data",
        "GDPR privacy page with explicit consent (checkbox + confirm button)",
        "Pipeline Telegram → n8n → Google Sheets → Brevo email (PHP)",
      ],
    },
    stack: ["HTML/CSS", "PHP", "Brevo", "n8n", "Apps Script"],
    links: [{ label: { fr: "harmoniepatrimoine.com", en: "harmoniepatrimoine.com" }, href: "https://harmoniepatrimoine.com" }],
  },
  {
    title: "Base Notion Call",
    kind: { fr: "Base de qualification de leads", en: "Lead qualification base" },
    summary: {
      fr: "Application web interne où l'équipe importe, nettoie et qualifie des fichiers de prospects avant les appels.",
      en: "Internal web app where the team imports, cleans and qualifies prospect files before calling.",
    },
    points: {
      fr: [
        "Import de fichiers CSV de prospects nettoyés",
        "Espace administrateur et suivi de la qualification",
      ],
      en: ["Import of cleaned prospect CSV files", "Admin area and qualification tracking"],
    },
    stack: ["PHP", "MySQL", "JavaScript"],
    links: [{ label: { fr: "basenotioncall.com", en: "basenotioncall.com" }, href: "https://basenotioncall.com" }],
  },
  {
    title: "Espace agents Conseil Habitat",
    kind: { fr: "Portail agents", en: "Agent portal" },
    summary: {
      fr: "Portail en ligne pour les agents d'un réseau de conseil en rénovation de l'habitat.",
      en: "Online portal for the agents of a home-renovation advisory network.",
    },
    points: {
      fr: ["Accès sécurisé par agent", "Outil de travail quotidien de l'équipe"],
      en: ["Secure per-agent access", "Daily working tool for the team"],
    },
    stack: ["Web app"],
    links: [{ label: { fr: "agent.conseillhabitat.com", en: "agent.conseillhabitat.com" }, href: "https://agent.conseillhabitat.com" }],
  },
  {
    title: "RH360",
    kind: { fr: "Application RH", en: "HR app" },
    summary: {
      fr: "Application de gestion des salaires et des congés, construite à partir d'un cahier des charges.",
      en: "Payroll and leave management app, built from a written specification.",
    },
    points: {
      fr: [
        "Gestion des congés et des salariés",
        "Calcul de la paie des agents à partir des rendez-vous obtenus",
        "Tableau de statistiques",
      ],
      en: ["Leave and employee management", "Agent pay calculated from the appointments they book", "Statistics dashboard"],
    },
    stack: ["HTML/CSS", "JavaScript", "SQL"],
  },
];

export const automations: Project[] = [
  {
    title: { fr: "Démos speed-to-lead", en: "Speed-to-lead demos" },
    kind: { fr: "n8n, Twilio, Retell", en: "n8n, Twilio, Retell" },
    summary: {
      fr: "Trois workflows n8n pour une entreprise de services à domicile, publiés en open source.",
      en: "Three n8n workflows for a home-services business, published open source.",
    },
    points: {
      fr: [
        "Appel manqué → SMS automatique au client, log Sheets, alerte au gérant",
        "Lead du site → SMS immédiat + rappel par agent vocal IA en moins de 60 s (si consentement)",
        "Relance des devis à J+2, J+5, J+10, arrêtée dès que le client répond",
      ],
      en: [
        "Missed call → automatic text to the caller, Sheets log, owner alert",
        "Web lead → instant text + AI voice call-back within 60 s (only with consent)",
        "Quote follow-ups on day 2, 5 and 10, stopped as soon as the customer replies",
      ],
    },
    stack: ["n8n", "Twilio", "Retell", "Google Sheets", "Gmail"],
    links: [{ label: { fr: "Code sur GitHub", en: "Code on GitHub" }, href: `https://github.com/${GITHUB_USER}/n8n-automation-demos` }],
  },
  {
    title: { fr: "Planning des rendez-vous multi-sociétés", en: "Multi-company appointment planning" },
    kind: { fr: "Google Sheets, Apps Script, agents IA", en: "Google Sheets, Apps Script, AI agents" },
    summary: {
      fr: "La boucle quotidienne qui répartit les rendez-vous entre les commerciaux de plusieurs sociétés clientes.",
      en: "The daily loop that dispatches appointments to the sales reps of several client companies.",
    },
    points: {
      fr: [
        "Planning hebdo consolidé → planning du jour → statistiques par agent",
        "Extraction et consolidation des rendez-vous de chaque agent (Apps Script)",
        "Workflow agentique avec Skills, MCP et Hooks pour les scénarios de fin de journée",
      ],
      en: [
        "Consolidated weekly planning → daily planning → per-agent stats",
        "Extraction and consolidation of each agent's appointments (Apps Script)",
        "Agentic workflow with Skills, MCP and Hooks for end-of-day scenarios",
      ],
    },
    stack: ["Google Sheets", "Apps Script", "Claude Code"],
  },
  {
    title: { fr: "Google Chat → Google Sheets", en: "Google Chat → Google Sheets" },
    kind: { fr: "n8n, API Google Chat", en: "n8n, Google Chat API" },
    summary: {
      fr: "Les commentaires des agents dans Google Chat sont extraits et rangés automatiquement dans un tableau.",
      en: "Agents' comments in Google Chat are extracted and filed into a spreadsheet automatically.",
    },
    points: {
      fr: ["Requêtes HTTP vers l'API Chat avec OAuth2", "n8n auto-hébergé, exposé avec ngrok"],
      en: ["HTTP requests to the Chat API with OAuth2", "Self-hosted n8n, exposed with ngrok"],
    },
    stack: ["n8n", "OAuth2", "Google Sheets"],
  },
  {
    title: { fr: "Pointage et retards", en: "Attendance and lateness" },
    kind: { fr: "Python, Excel", en: "Python, Excel" },
    summary: {
      fr: "Les exports CSV de la pointeuse biométrique deviennent un classeur qui calcule retards, absences et heures travaillées.",
      en: "Biometric clock CSV exports become a workbook that computes lateness, absences and hours worked.",
    },
    points: {
      fr: ["Paramètres configurables (horaires 9 h–19 h)", "Formules vérifiées, pas de bonus pour les arrivées en avance"],
      en: ["Configurable settings (9am–7pm shifts)", "Verified formulas, early arrivals not counted as extra time"],
    },
    stack: ["Python", "pandas", "openpyxl"],
  },
  {
    title: { fr: "Rapports de performance", en: "Performance reports" },
    kind: { fr: "Python, HTML", en: "Python, HTML" },
    summary: {
      fr: "Registres d'appels PDF et exports CSV transformés en rapports lisibles pour la direction.",
      en: "PDF call registers and CSV exports turned into readable reports for management.",
    },
    points: {
      fr: ["Tableaux HTML avec verdicts colorés et attribution par agent", "Rapports Excel formatés à partir des CSV"],
      en: ["HTML tables with colour-coded verdicts and per-agent attribution", "Formatted Excel reports from CSVs"],
    },
    stack: ["Python", "pandas", "HTML"],
  },
  {
    title: { fr: "Infrastructure email et consentements", en: "Email infrastructure and consent forms" },
    kind: { fr: "Brevo, Hostinger, ReportLab", en: "Brevo, Hostinger, ReportLab" },
    summary: {
      fr: "Envoi d'emails fiable sur plusieurs domaines et fiches de consentement RGPD générées automatiquement.",
      en: "Reliable email sending across several domains, and GDPR consent forms generated automatically.",
    },
    points: {
      fr: ["Authentification SPF, DKIM et DMARC sur chaque domaine", "Fiches de consentement PDF générées en Python (ReportLab)"],
      en: ["SPF, DKIM and DMARC authentication on every domain", "PDF consent forms generated in Python (ReportLab)"],
    },
    stack: ["Brevo", "DNS", "Python", "ReportLab"],
  },
];
