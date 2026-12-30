import type { Content } from "./types";

const en: Content = {
  locale: "en",
  htmlLang: "en",
  ogLocale: "en_US",
  meta: {
    title: "Matheus de Paulo Oliveira, back-end Java developer",
    description:
      "Back-end Java developer in Brazil. I modernize the legacy systems industrial companies depend on and automate manual processes. Java, Spring Boot, Angular.",
  },
  ui: {
    skipLink: "Skip to content",
    languageNav: "Language",
    themePrefix: "Switch to ",
    themeDark: "Dark",
    themeLight: "Light",
    themeSuffix: " theme",
    resume: "Résumé (PDF)",
    photoAlt: "Matheus de Paulo Oliveira",
    stack: "Stack",
    sections: {
      projects: "Selected projects",
      experience: "Experience",
      skills: "Skills",
      education: "Education and languages",
      contact: "Contact",
    },
    labels: {
      now: "Now",
      since: "Since",
      links: "Links",
      education: "Education",
      languages: "Languages",
    },
    footer: "Matheus de Paulo Oliveira",
  },
  intro: {
    role: "Back-end Java developer",
    location: "Jacareí, SP, Brazil",
    lede: "I modernize the legacy systems industrial companies depend on, and automate the manual processes around them.",
    secondary: "I'm back-end first and also ship the Angular front end.",
    now: "Systems Analyst at Gates Corporation. I set the technical direction for a team of three.",
    since: "Building software professionally since October 2020.",
  },
  projects: [
    {
      id: "modernization",
      title: "Modernizing internal systems",
      org: "Gates",
      period: "2026 – now",
      current: true,
      featured: true,
      summary:
        "Gates's internal systems were written in PHP, C# and Java, with no common standard. I'm moving them to one stack: Java 21 and Spring Boot 4 on the back end, Angular 21 on the front end.",
      blocks: [
        {
          heading: "What I built",
          items: [
            "The platform underneath: Docker, GitLab CI/CD, Nginx, RabbitMQ, and Prometheus with Grafana for monitoring.",
            "An authentication service with Active Directory/LDAP or local login, JWT, roles and an approval step for new accounts.",
            "A purchase approval API that brings together DB2 on the AS400 and SQL Server, with batch approval.",
            "Internal libraries for health checks, logging, email and database connections, reused by every new service.",
          ],
        },
        {
          heading: "Why gradual",
          body: "I chose a gradual migration over a full rewrite. Each system moves to the new stack on its own, on top of the same libraries and the same pipeline.",
        },
        {
          heading: "Measuring latency",
          body: "Some of the databases are in other countries. I use Grafana metrics to investigate the latency between the API and those databases.",
        },
        {
          heading: "Where it stands",
          body: "Everything described here is in production, including the authentication service and the purchase approval API. The migration of the remaining legacy systems is still in progress.",
        },
      ],
      stack: [
        "Java 21",
        "Spring Boot 4",
        "Angular 21",
        "RabbitMQ",
        "DB2 (AS400)",
        "SQL Server",
        "Docker",
        "GitLab CI/CD",
        "Nginx",
        "Prometheus",
        "Grafana",
      ],
      diagram: {
        kind: "modernization",
        title: "Architecture of the modernized internal systems",
        caption:
          "Simplified view. Front ends reach the services through Nginx, and every service runs on the same platform.",
        labels: {
          frontend: "Angular 21",
          frontendSub: "Web front ends",
          proxy: "Nginx",
          proxySub: "Reverse proxy",
          auth: "Auth service",
          authSub: "JWT, roles, sign-up approval",
          purchase: "Purchase approval API",
          purchaseSub: "Batch approval",
          migrated: "Migrated systems",
          migratedSub: "Same stack, one at a time",
          directory: "Active Directory",
          directorySub: "LDAP",
          db2: "DB2 on AS400",
          sqlserver: "SQL Server",
          platform: "Shared platform",
          ci: "GitLab CI/CD",
          ciSub: "Docker images",
          mq: "RabbitMQ",
          mqSub: "Messaging",
          metrics: "Prometheus",
          metricsSub: "Grafana dashboards",
          libs: "Internal libraries",
          libsSub: "Health, logs, email, DB",
        },
      },
    },
    {
      id: "inventory",
      title: "Inventory control for a mining company",
      org: "Lumen, my independent work",
      period: "2026 – now",
      current: true,
      featured: true,
      summary:
        "The client ran its inventory control on a PHP 5.6 web system. I'm rewriting it as a Java 21 and Spring Boot API with an Angular front end.",
      blocks: [
        {
          heading: "The rewrite",
          body: "The existing business rules are preserved. What changes is the technology underneath them.",
        },
        {
          heading: "Status and next step",
          body: "The API and the web app are done and in testing with the client. Next is a native Android app in Kotlin for handheld scanners, with barcode reading, offline use and sync.",
        },
      ],
      stack: ["Java 21", "Spring Boot", "Angular", "Kotlin (next)"],
      diagram: {
        kind: "inventory",
        title: "Architecture of the inventory control rewrite",
        caption: "Dashed boxes are the legacy system being replaced and the Android app planned next.",
        labels: {
          legacy: "PHP 5.6 web system",
          legacySub: "Legacy, being replaced",
          rules: "Business rules carried over",
          web: "Angular web app",
          webSub: "Done, in testing",
          android: "Android app (Kotlin)",
          androidSub: "Next: barcode, offline, sync",
          androidSubShort: "Next step",
          api: "Spring Boot API",
          apiSub: "Java 21",
          db: "Database",
        },
      },
    },
    {
      id: "receipts",
      title: "Automatic reading of delivery receipts",
      org: "Lumen, for Sociedade Extrativa Dolomia",
      period: "since 2025",
      current: true,
      summary:
        "A service that reads scanned delivery receipts, extracts the invoice number, then renames and files each document. An OCR service was failing too often, so I replaced it with an AI model (Claude) that costs less than one cent per request.",
      stack: ["Java", "Spring Boot", "Claude API", "Healthchecks"],
    },
    {
      id: "certificates",
      title: "Export health certificates",
      org: "Yank! Solutions",
      summary:
        "An RPA in Java that issues sanitary certificates for exports, using RabbitMQ queues. It processes 300 to 500 certificates a day.",
      stack: ["Java", "RabbitMQ", "RPA"],
      links: [
        {
          label: "Related repository",
          href: "https://github.com/matheusdpo/projeto-frigorifico-rabbitmq",
        },
      ],
    },
    {
      id: "documents",
      title: "Document reading API",
      org: "Personal project",
      summary:
        "Reads Brazilian ID cards (RG), driver's licenses (CNH), passports and professional cards, checks the signature and returns structured JSON. The extraction runs on Google Gemini.",
      stack: ["Google Gemini"],
    },
  ],
  experience: [
    {
      role: "Systems Analyst (Mid-level)",
      org: "Gates Corporation",
      period: "Feb 2026 – now",
      current: true,
      points: [
        "Set up the development function, with technical standards and a CI/CD pipeline.",
        "Lead the migration of legacy PHP, C# and Java systems to Java and Angular.",
        "Defined the integration architecture with RabbitMQ and the corporate ERP (DB2/BPCS).",
      ],
    },
    {
      role: "Java Software Developer",
      org: "Yank! Solutions",
      period: "Sep 2022 – Nov 2025",
      place: "Remote",
      points: [
        "Built REST APIs with Java, Spring and JPA, documented with Swagger.",
        "Built RPA with Java, Spring Boot, Selenium, Sikuli and UI Automation, including the export certificate project described above.",
        "Worked in Scrum: analyzed requirements, estimated hours and monitored projects in SQL Server, Oracle and MySQL.",
      ],
    },
    {
      role: "Junior IT Analyst",
      org: "Sociedade Extrativa Dolomia",
      period: "Jan 2022 – Sep 2022",
      points: [
        "Developed and documented internal software.",
        "Installed network cabling and other infrastructure.",
      ],
    },
    {
      role: "IT Intern",
      org: "Sociedade Extrativa Dolomia",
      period: "Oct 2020 – Dec 2021",
      points: [
        "Set up and monitored user equipment: computers, cameras, printers and peripherals.",
        "Ran preventive maintenance on Linux and Windows servers.",
      ],
    },
  ],
  skills: [
    { label: "Back end", text: "Java, Spring Boot, JPA/Hibernate, REST APIs, RabbitMQ, JUnit" },
    { label: "Front end", text: "Angular, TypeScript, Tailwind CSS" },
    { label: "Databases", text: "SQL Server, DB2/AS400, PostgreSQL, MySQL, MongoDB" },
    { label: "Infrastructure", text: "Docker, GitLab CI/CD, Linux, Nginx, Prometheus, Grafana" },
    { label: "Basic knowledge", text: "Kubernetes, OpenShift" },
  ],
  education: [{ label: "2018 – 2021", text: "B.Sc. in Computer Science, Anhanguera" }],
  languages: [
    { label: "Portuguese", text: "Native" },
    { label: "English", text: "Fluent" },
  ],
  contact: {
    location: { label: "Based in", text: "Jacareí, São Paulo, Brazil (UTC−3)" },
  },
};

export default en;
