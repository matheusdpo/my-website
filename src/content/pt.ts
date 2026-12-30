import type { Content } from "./types";

const pt: Content = {
  locale: "pt",
  htmlLang: "pt-BR",
  ogLocale: "pt_BR",
  meta: {
    title: "Matheus de Paulo Oliveira, desenvolvedor Java back-end",
    description:
      "Desenvolvedor Java back-end em Jacareí, SP. Modernizo sistemas legados de empresas industriais e automatizo processos manuais. Java, Spring Boot e Angular.",
  },
  ui: {
    skipLink: "Pular para o conteúdo",
    languageNav: "Idioma",
    themePrefix: "Mudar para o tema ",
    themeDark: "Escuro",
    themeLight: "Claro",
    themeSuffix: "",
    resume: "Currículo (PDF)",
    photoAlt: "Matheus de Paulo Oliveira",
    stack: "Stack",
    sections: {
      projects: "Projetos selecionados",
      experience: "Experiência",
      skills: "Competências",
      education: "Formação e idiomas",
      contact: "Contato",
    },
    labels: {
      now: "Hoje",
      since: "Desde",
      links: "Links",
      education: "Formação",
      languages: "Idiomas",
    },
    footer: "Matheus de Paulo Oliveira",
  },
  intro: {
    role: "Desenvolvedor Java back-end",
    location: "Jacareí, SP",
    lede: "Modernizo os sistemas legados de que empresas industriais dependem e automatizo os processos que ainda são feitos à mão.",
    secondary: "Sou back-end em primeiro lugar e também entrego o front-end em Angular.",
    now: "Analista de Sistemas Pleno na Gates. Sou a referência técnica de um time de três pessoas.",
    since: "Trabalho com software desde outubro de 2020.",
  },
  projects: [
    {
      id: "modernization",
      title: "Modernização de sistemas internos",
      org: "Gates",
      period: "2026 – atual",
      current: true,
      featured: true,
      summary:
        "Os sistemas internos da Gates foram escritos em PHP, C# e Java, sem um padrão comum. Estou levando todos para uma única stack: Java 21 e Spring Boot 4 no back-end, Angular 21 no front-end.",
      blocks: [
        {
          heading: "O que construí",
          items: [
            "A base de infraestrutura: Docker, GitLab CI/CD, Nginx, RabbitMQ, e Prometheus com Grafana para monitoramento.",
            "Um serviço de autenticação com login pelo Active Directory/LDAP ou local, JWT, papéis e aprovação de novos cadastros.",
            "Uma API de aprovação de compras que integra DB2 (AS400) e SQL Server, com aprovação em lote.",
            "Bibliotecas internas de healthcheck, logs, e-mail e conexão com bancos, reaproveitadas por todo serviço novo.",
          ],
        },
        {
          heading: "Por que migrar aos poucos",
          body: "Optei por uma migração gradual em vez de reescrever tudo de uma vez. Cada sistema passa para a nova stack separadamente, usando as mesmas bibliotecas e o mesmo pipeline.",
        },
        {
          heading: "Medindo a latência",
          body: "Parte dos bancos de dados fica em outros países. Uso métricas no Grafana para investigar a latência entre a API e esses bancos.",
        },
        {
          heading: "Onde está hoje",
          body: "Tudo o que está descrito aqui está em produção, inclusive o serviço de autenticação e a API de compras. A migração dos demais sistemas legados continua em andamento.",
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
        title: "Arquitetura dos sistemas internos modernizados",
        caption:
          "Visão simplificada. Os front-ends chegam aos serviços pelo Nginx, e todos os serviços rodam sobre a mesma base.",
        labels: {
          frontend: "Angular 21",
          frontendSub: "Front-ends web",
          proxy: "Nginx",
          proxySub: "Proxy reverso",
          auth: "Autenticação",
          authSub: "JWT, papéis, aprovação",
          purchase: "API de compras",
          purchaseSub: "Aprovação em lote",
          migrated: "Sistemas migrados",
          migratedSub: "Mesma stack, um por vez",
          directory: "Active Directory",
          directorySub: "LDAP",
          db2: "DB2 no AS400",
          sqlserver: "SQL Server",
          platform: "Base compartilhada",
          ci: "GitLab CI/CD",
          ciSub: "Imagens Docker",
          mq: "RabbitMQ",
          mqSub: "Mensageria",
          metrics: "Prometheus",
          metricsSub: "Painéis no Grafana",
          libs: "Bibliotecas internas",
          libsSub: "Health, logs, e-mail, BD",
        },
      },
    },
    {
      id: "inventory",
      title: "Controle de estoque para mineração",
      org: "Lumen, meu trabalho independente",
      period: "2026 – atual",
      current: true,
      featured: true,
      summary:
        "O cliente controlava o estoque em um sistema web feito em PHP 5.6. Estou reescrevendo o sistema como uma API em Java 21 com Spring Boot e um front-end em Angular.",
      blocks: [
        {
          heading: "A reescrita",
          body: "As regras de negócio existentes foram preservadas. O que muda é a tecnologia por baixo delas.",
        },
        {
          heading: "Situação e próxima etapa",
          body: "A API e a versão web estão prontas e em testes com o cliente. A próxima etapa é um app Android nativo em Kotlin para coletores de dados, com leitura de código de barras, uso offline e sincronização.",
        },
      ],
      stack: ["Java 21", "Spring Boot", "Angular", "Kotlin (próxima etapa)"],
      diagram: {
        kind: "inventory",
        title: "Arquitetura da reescrita do controle de estoque",
        caption:
          "As caixas tracejadas são o sistema antigo, que está sendo substituído, e o app Android, previsto para a próxima etapa.",
        labels: {
          legacy: "Sistema web PHP 5.6",
          legacySub: "Legado, em substituição",
          rules: "Regras de negócio preservadas",
          web: "Web em Angular",
          webSub: "Pronta, em testes",
          android: "App Android (Kotlin)",
          androidSub: "Próximo: código de barras, offline",
          androidSubShort: "Próxima etapa",
          api: "API Spring Boot",
          apiSub: "Java 21",
          db: "Banco de dados",
        },
      },
    },
    {
      id: "receipts",
      title: "Leitura automática de canhotos de entrega",
      org: "Lumen, para Sociedade Extrativa Dolomia",
      period: "desde 2025",
      current: true,
      summary:
        "Um serviço que lê canhotos digitalizados, extrai o número da nota fiscal, renomeia e organiza os arquivos. O serviço de OCR falhava muito, então troquei por um modelo de IA (Claude), que custa menos de 1 centavo por requisição.",
      stack: ["Java", "Spring Boot", "API do Claude", "Healthchecks"],
    },
    {
      id: "certificates",
      title: "Certificados sanitários de exportação",
      org: "Yank! Solutions",
      summary:
        "Um RPA em Java que emite certificados sanitários de exportação usando filas no RabbitMQ. Processa de 300 a 500 certificados por dia.",
      stack: ["Java", "RabbitMQ", "RPA"],
      links: [
        {
          label: "Repositório relacionado",
          href: "https://github.com/matheusdpo/projeto-frigorifico-rabbitmq",
        },
      ],
    },
    {
      id: "documents",
      title: "API de leitura de documentos",
      org: "Projeto pessoal",
      summary:
        "Lê RG, CNH, passaporte e carteiras profissionais, verifica a assinatura e devolve um JSON estruturado. A extração é feita com o Google Gemini.",
      stack: ["Google Gemini"],
    },
  ],
  experience: [
    {
      role: "Analista de Sistemas Pleno",
      org: "Gates Corporation",
      period: "fev. 2026 – atual",
      current: true,
      points: [
        "Estruturei a área de desenvolvimento, com padrões técnicos e pipeline de CI/CD.",
        "Conduzo a migração de sistemas legados em PHP, C# e Java para Java e Angular.",
        "Defini a arquitetura de integração com RabbitMQ e o ERP corporativo (DB2/BPCS).",
      ],
    },
    {
      role: "Desenvolvedor de Software Java",
      org: "Yank! Solutions",
      period: "set. 2022 – nov. 2025",
      place: "Remoto",
      points: [
        "Desenvolvi APIs REST com Java, Spring e JPA, documentadas com Swagger.",
        "Desenvolvi RPAs com Java, Spring Boot, Selenium, Sikuli e UI Automation, entre eles o projeto de certificados de exportação descrito acima.",
        "Trabalhei com Scrum: análise de requisitos, estimativa de horas e acompanhamento de projetos em SQL Server, Oracle e MySQL.",
      ],
    },
    {
      role: "Analista de TI Júnior",
      org: "Sociedade Extrativa Dolomia",
      period: "jan. 2022 – set. 2022",
      points: [
        "Desenvolvi e documentei softwares internos.",
        "Instalei cabeamento de rede e outras partes da infraestrutura.",
      ],
    },
    {
      role: "Estagiário de TI",
      org: "Sociedade Extrativa Dolomia",
      period: "out. 2020 – dez. 2021",
      points: [
        "Configurei e monitorei os equipamentos dos usuários: computadores, câmeras, impressoras e periféricos.",
        "Fiz a manutenção preventiva de servidores Linux e Windows.",
      ],
    },
  ],
  skills: [
    { label: "Back-end", text: "Java, Spring Boot, JPA/Hibernate, APIs REST, RabbitMQ, JUnit" },
    { label: "Front-end", text: "Angular, TypeScript, Tailwind CSS" },
    { label: "Bancos de dados", text: "SQL Server, DB2/AS400, PostgreSQL, MySQL, MongoDB" },
    { label: "Infraestrutura", text: "Docker, GitLab CI/CD, Linux, Nginx, Prometheus, Grafana" },
    { label: "Conhecimento básico", text: "Kubernetes, OpenShift" },
  ],
  education: [{ label: "2018 – 2021", text: "Bacharelado em Ciência da Computação, Anhanguera" }],
  languages: [
    { label: "Português", text: "Nativo" },
    { label: "Inglês", text: "Fluente" },
  ],
  contact: {
    location: { label: "Base", text: "Jacareí, SP (UTC−3)" },
  },
};

export default pt;
