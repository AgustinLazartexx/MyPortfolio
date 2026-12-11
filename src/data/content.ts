import type {
  EngineeringPillar,
  ImpactMetric,
  Locale,
  NavItem,
  StackCategory,
} from "@/types/portfolio";

export const SITE_CONFIG = {
  brandName: "agustin.dev",
  fullName: "Tomás Agustín Lazarte",
  email: "agustinlazarte412@gmail.com",
  linkedin: "https://www.linkedin.com/in/tomas-agustin-lazarte/",
  github: "https://github.com/AgustinLazartexx",
  location: {
    short: "Tucumán, AR",
    full: "Tucumán, Argentina",
  },
  year: 2026,
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: "inicio", label: { es: "Inicio", en: "Home" } },
  { id: "sobre-mi", label: { es: "Sobre mí", en: "About" } },
  { id: "stack", label: { es: "Stack", en: "Stack" } },
  { id: "proyectos", label: { es: "Proyectos", en: "Projects" } },
  { id: "contacto", label: { es: "Contacto", en: "Contact" } },
];

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: "-72%",
    label: {
      es: "Tiempo de despliegue",
      en: "Release time",
    },
    detail: {
      es: "CI/CD con GitHub Actions + Docker",
      en: "CI/CD with GitHub Actions + Docker",
    },
  },
  {
    value: "-35%",
    label: {
      es: "Latencia en bases de datos",
      en: "Database latency",
    },
    detail: {
      es: "Modelado SQL Server, MySQL & MongoDB",
      en: "SQL Server, MySQL & MongoDB modeling",
    },
  },
  {
    value: "-30%",
    label: {
      es: "Consultas masivas",
      en: "Bulk query runtime",
    },
    detail: {
      es: "Pipelines optimizados en Python y SQL",
      en: "Optimized Python & SQL data pipelines",
    },
  },
  {
    value: "< 200 ms",
    label: {
      es: "Latencia P95 en producción",
      en: "Production P95 latency",
    },
    detail: {
      es: "Backend integrado a modelos analíticos",
      en: "Backend integrated with analytics models",
    },
  },
];

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    id: "architecture",
    title: {
      es: "Arquitectura Limpia y Modular",
      en: "Clean & Modular Architecture",
    },
    description: {
      es: "Diseño desacoplado, código mantenible y APIs RESTful pensadas para escalar sin fricción.",
      en: "Decoupled design, maintainable codebases, and RESTful APIs engineered to scale cleanly.",
    },
  },
  {
    id: "security",
    title: {
      es: "Seguridad Transaccional (JWT / RBAC)",
      en: "Transactional Security (JWT / RBAC)",
    },
    description: {
      es: "Autenticación robusta, control de acceso granular por roles y validación estricta de punta a punta.",
      en: "Robust authentication, granular role-based access control, and strict end-to-end validation.",
    },
  },
  {
    id: "performance",
    title: {
      es: "Rendimiento y Optimización de Datos",
      en: "Performance & Data Optimization",
    },
    description: {
      es: "Esquemas relacionales y NoSQL afinados para minimizar latencia y sostener alto volumen de consultas.",
      en: "Relational and NoSQL schemas tuned to minimize latency under heavy query workloads.",
    },
  },
  {
    id: "devops",
    title: {
      es: "Automatización y DevOps (Docker / CI/CD)",
      en: "Automation & DevOps (Docker / CI/CD)",
    },
    description: {
      es: "Entornos reproducibles en contenedores y pipelines automatizados para liberar con confianza.",
      en: "Reproducible containerized environments and automated pipelines for reliable releases.",
    },
  },
];

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: "backend",
    index: "01",
    title: {
      es: "Backend & Lenguajes",
      en: "Backend & Languages",
    },
    subtitle: {
      es: "Servicios robustos, APIs de alto rendimiento y lógica de negocio limpia.",
      en: "Robust services, high-performance APIs, and clean business logic.",
    },
    items: [
      "C#",
      ".NET Core",
      "Node.js",
      "Express.js",
      "Python",
      "JavaScript",
      "TypeScript",
    ],
  },
  {
    id: "frontend",
    index: "02",
    title: {
      es: "Frontend",
      en: "Frontend",
    },
    subtitle: {
      es: "Interfaces claras, rápidas y completamente adaptables a cada dispositivo.",
      en: "Clear, fast interfaces built for seamless responsiveness across devices.",
    },
    items: ["React", "HTML5", "CSS3", "Responsive Design"],
  },
  {
    id: "databases",
    index: "03",
    title: {
      es: "Bases de Datos",
      en: "Databases",
    },
    subtitle: {
      es: "Diseño de esquemas híbridos, integridad transaccional y tuning de consultas.",
      en: "Hybrid schema design, transactional integrity, and query performance tuning.",
    },
    items: [
      "SQL Server",
      "MySQL",
      "MongoDB",
      "Data Modeling",
      "Query Optimization",
    ],
  },
  {
    id: "devops",
    index: "04",
    title: {
      es: "DevOps & Herramientas",
      en: "DevOps & Tooling",
    },
    subtitle: {
      es: "Contenerización, integración continua y documentación técnica de APIs.",
      en: "Containerization, continuous integration, and API documentation workflows.",
    },
    items: [
      "Docker",
      "Git / GitHub",
      "CI/CD (GitHub Actions)",
      "RESTful APIs",
      "Swagger",
      "Postman",
    ],
  },
];

export const UI_COPY: Record<
  Locale,
  {
    skipToContent: string;
    nav: {
      openMenu: string;
      closeMenu: string;
      languageLabel: string;
    };
    hero: {
      eyebrow: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      specHeader: string;
      specStatus: string;
      metricsCaption: string;
    };
    about: {
      index: string;
      title: string;
      lead: string;
      paragraph1: string;
      paragraph2: string;
      educationLabel: string;
      educationTitle: string;
      educationMeta: string;
      pillarsLabel: string;
    };
    stack: {
      index: string;
      title: string;
      description: string;
    };
    projects: {
      index: string;
      title: string;
      description: string;
      achievementsLabel: string;
      stackLabel: string;
      repoCta: string;
      liveCta: string;
      githubBannerTitle: string;
      githubBannerSubtitle: string;
      githubBannerCta: string;
    };
    contact: {
      index: string;
      title: string;
      description: string;
      directTitle: string;
      directSubtitle: string;
      emailLabel: string;
      copyEmail: string;
      copied: string;
      locationLabel: string;
      linksLabel: string;
      form: {
        title: string;
        nameLabel: string;
        namePlaceholder: string;
        emailLabel: string;
        emailPlaceholder: string;
        subjectLabel: string;
        subjectPlaceholder: string;
        messageLabel: string;
        messagePlaceholder: string;
        submit: string;
        sending: string;
        successTitle: string;
        successMessage: string;
        sendAnother: string;
        errorFallback: string;
        validation: {
          nameRequired: string;
          emailRequired: string;
          emailInvalid: string;
          messageTooShort: string;
        };
      };
    };
    footer: {
      rights: string;
      builtWith: string;
      backToTop: string;
    };
  }
> = {
  es: {
    skipToContent: "Saltar al contenido principal",
    nav: {
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      languageLabel: "Cambiar idioma",
    },
    hero: {
      eyebrow: "Tucumán, AR · Full-Stack & Backend Developer",
      subtitle:
        "Diseño y construyo arquitecturas de software escalables, APIs de alto rendimiento y sistemas limpios listos para producción.",
      primaryCta: "Ver proyectos",
      secondaryCta: "Contactar",
      specHeader: "system.profile.ts",
      specStatus: "LISTO PARA PRODUCCIÓN",
      metricsCaption: "Impacto técnico comprobado en proyectos reales",
    },
    about: {
      index: "01 // SOBRE MÍ",
      title: "Ingeniería de software con foco en claridad, rendimiento y estructura.",
      lead: "Apasionado por el software limpio y bien estructurado.",
      paragraph1:
        "Soy Desarrollador Full-Stack y Backend recibido de la Tecnicatura Universitaria en Programación, con sólida formación técnica en el diseño, desarrollo y optimización de arquitecturas de software escalables.",
      paragraph2:
        "Me especializo en APIs RESTful de alto rendimiento con .NET Core y Node.js, gestión eficiente de bases de datos relacionales y no relacionales, y despliegues contenerizados con Docker. Trabajo con un enfoque riguroso en código limpio, seguridad transaccional (JWT / RBAC) y resolución de problemas complejos.",
      educationLabel: "FORMACIÓN ACADÉMICA",
      educationTitle: "Tecnicatura Universitaria en Programación",
      educationMeta: "Graduado · Tucumán, Argentina",
      pillarsLabel: "PILARES DE INGENIERÍA",
    },
    stack: {
      index: "02 // STACK TECNOLÓGICO",
      title: "Herramientas elegidas para construir sistemas sólidos.",
      description:
        "Tecnologías con las que diseño backends confiables, modelos de datos eficientes, interfaces limpias y despliegues automatizados.",
    },
    projects: {
      index: "03 // PROYECTOS & EXPERIENCIA",
      title: "Casos de estudio e impacto medible.",
      description:
        "Sistemas construidos con arquitectura limpia, seguridad transaccional y métricas concretas de rendimiento y automatización.",
      achievementsLabel: "LOGROS TÉCNICOS CLAVE",
      stackLabel: "STACK UTILIZADO",
      repoCta: "Ver código",
      liveCta: "Ver demo",
      githubBannerTitle: "¿Querés explorar más código y repositorios?",
      githubBannerSubtitle:
        "Publico arquitecturas, utilidades backend y nuevos proyectos de forma continua en mi perfil de GitHub.",
      githubBannerCta: "Ver más repositorios en GitHub",
    },
    contact: {
      index: "04 // CONTACTO",
      title: "Construyamos algo sólido.",
      description:
        "¿Tenés un proyecto técnico, una colaboración en mente o querés intercambiar ideas sobre arquitectura y backend? Escribime directamente.",
      directTitle: "Canales directos",
      directSubtitle:
        "Respondo rápido por correo electrónico y también podemos conectar por LinkedIn o GitHub.",
      emailLabel: "CORREO ELECTRÓNICO",
      copyEmail: "Copiar email",
      copied: "Copiado",
      locationLabel: "UBICACIÓN",
      linksLabel: "REDES PROFESIONALES",
      form: {
        title: "Enviar un mensaje",
        nameLabel: "Nombre",
        namePlaceholder: "Tu nombre",
        emailLabel: "Email",
        emailPlaceholder: "tu@email.com",
        subjectLabel: "Asunto (opcional)",
        subjectPlaceholder: "Proyecto, colaboración o consulta técnica",
        messageLabel: "Mensaje",
        messagePlaceholder:
          "Contame brevemente sobre el proyecto, idea o consulta...",
        submit: "Enviar mensaje",
        sending: "Enviando...",
        successTitle: "Mensaje enviado correctamente",
        successMessage:
          "Gracias por escribir. Revisaré tu mensaje y te responderé a la brevedad.",
        sendAnother: "Enviar otro mensaje",
        errorFallback:
          "No se pudo enviar el mensaje en este momento. Probá nuevamente o escribime por correo directo.",
        validation: {
          nameRequired: "Ingresá tu nombre (mínimo 2 caracteres).",
          emailRequired: "Ingresá tu dirección de email.",
          emailInvalid: "Ingresá un email con formato válido.",
          messageTooShort: "El mensaje debe tener al menos 10 caracteres.",
        },
      },
    },
    footer: {
      rights: "Todos los derechos reservados.",
      builtWith: "Diseñado con enfoque en software limpio.",
      backToTop: "Volver arriba",
    },
  },
  en: {
    skipToContent: "Skip to main content",
    nav: {
      openMenu: "Open menu",
      closeMenu: "Close menu",
      languageLabel: "Switch language",
    },
    hero: {
      eyebrow: "Tucumán, AR · Full-Stack & Backend Developer",
      subtitle:
        "Designing and building scalable software architectures, high-performance APIs, and clean production-ready systems.",
      primaryCta: "View projects",
      secondaryCta: "Get in touch",
      specHeader: "system.profile.ts",
      specStatus: "PRODUCTION READY",
      metricsCaption: "Verified engineering impact across real-world systems",
    },
    about: {
      index: "01 // ABOUT ME",
      title: "Software engineering focused on clarity, performance, and structure.",
      lead: "Passionate about clean, well-structured software.",
      paragraph1:
        "I am a Full-Stack and Backend Developer holding a University Technical Degree in Programming, backed by strong technical foundations in designing, building, and optimizing scalable software architectures.",
      paragraph2:
        "I specialize in high-performance RESTful APIs with .NET Core and Node.js, efficient relational and NoSQL database design, and containerized deployments with Docker. My work is driven by clean code principles, transactional security (JWT / RBAC), and solving complex technical challenges.",
      educationLabel: "EDUCATION",
      educationTitle: "University Technical Degree in Programming",
      educationMeta: "Graduated · Tucumán, Argentina",
      pillarsLabel: "ENGINEERING PILLARS",
    },
    stack: {
      index: "02 // TECH STACK",
      title: "Tools chosen to build reliable systems.",
      description:
        "Core technologies I use to architect resilient backends, tuned data layers, responsive interfaces, and automated delivery pipelines.",
    },
    projects: {
      index: "03 // PROJECTS & EXPERIENCE",
      title: "Case studies & measurable impact.",
      description:
        "Systems engineered with clean architecture, transactional security, and concrete gains in latency and delivery speed.",
      achievementsLabel: "KEY ENGINEERING OUTCOMES",
      stackLabel: "TECH STACK",
      repoCta: "View code",
      liveCta: "Live demo",
      githubBannerTitle: "Want to explore more code and repositories?",
      githubBannerSubtitle:
        "I regularly publish architectures, backend utilities, and ongoing engineering projects on GitHub.",
      githubBannerCta: "Explore more repositories on GitHub",
    },
    contact: {
      index: "04 // CONTACT",
      title: "Let's build something solid.",
      description:
        "Have a technical project, collaboration idea, or want to talk backend architecture? Reach out directly.",
      directTitle: "Direct channels",
      directSubtitle:
        "Email is the fastest way to reach me, or connect anytime via LinkedIn and GitHub.",
      emailLabel: "EMAIL ADDRESS",
      copyEmail: "Copy email",
      copied: "Copied",
      locationLabel: "LOCATION",
      linksLabel: "PROFILES",
      form: {
        title: "Send a message",
        nameLabel: "Name",
        namePlaceholder: "Your name",
        emailLabel: "Email",
        emailPlaceholder: "you@email.com",
        subjectLabel: "Subject (optional)",
        subjectPlaceholder: "Project, collaboration, or technical inquiry",
        messageLabel: "Message",
        messagePlaceholder:
          "Tell me briefly about your project, idea, or question...",
        submit: "Send message",
        sending: "Sending...",
        successTitle: "Message sent successfully",
        successMessage:
          "Thanks for reaching out. I will review your message and get back to you shortly.",
        sendAnother: "Send another message",
        errorFallback:
          "Could not send your message right now. Please try again or reach out directly via email.",
        validation: {
          nameRequired: "Please enter your name (at least 2 characters).",
          emailRequired: "Please enter your email address.",
          emailInvalid: "Please enter a valid email address.",
          messageTooShort: "Message must be at least 10 characters long.",
        },
      },
    },
    footer: {
      rights: "All rights reserved.",
      builtWith: "Engineered with a focus on clean software.",
      backToTop: "Back to top",
    },
  },
};
