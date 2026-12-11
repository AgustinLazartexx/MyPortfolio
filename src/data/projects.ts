import type { ProjectItem } from "@/types/portfolio";

/**
 * Fuente centralizada de proyectos y casos de estudio.
 * Para agregar un nuevo proyecto, añadí un objeto siguiendo la interfaz `ProjectItem`.
 * Los campos `repoUrl` y `liveUrl` son opcionales y renderizan botones automáticamente si están definidos.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "saas-b2b-school-management",
    code: "CASE 01",
    featured: true,
    title: {
      es: "Sistema SaaS B2B / Gestión Escolar",
      en: "B2B SaaS / School Management System",
    },
    role: {
      es: "Desarrollador Full-Stack / Backend",
      en: "Full-Stack / Backend Developer",
    },
    type: {
      es: "Proyecto Autónomo",
      en: "Independent Project",
    },
    period: {
      es: "Junio 2025 – Diciembre 2025",
      en: "June 2025 – December 2025",
    },
    location: "Tucumán, AR",
    summary: {
      es: "Plataforma SaaS multi-módulo diseñada de punta a punta con foco en arquitectura limpia, baja latencia de respuesta, seguridad por roles y despliegues automatizados.",
      en: "End-to-end multi-module SaaS platform engineered with a strong focus on clean architecture, low response latency, role-based security, and automated deployments.",
    },
    metrics: [
      {
        value: "-35%",
        label: {
          es: "Latencia en respuestas DB",
          en: "DB response latency",
        },
      },
      {
        value: "-72%",
        label: {
          es: "Tiempo de liberación",
          en: "Release cycle time",
        },
      },
      {
        value: "JWT + RBAC",
        label: {
          es: "Seguridad transaccional",
          en: "Transactional security",
        },
      },
    ],
    achievements: [
      {
        title: {
          es: "Desarrollo End-to-End",
          en: "End-to-End Development",
        },
        description: {
          es: "Lideré el diseño y arquitectura de APIs REST robustas utilizando .NET Core y Node.js con Express, garantizando flujos seguros y modulares.",
          en: "Led the design and architecture of robust REST APIs using .NET Core and Node.js with Express, ensuring secure and modular workflows.",
        },
      },
      {
        title: {
          es: "Optimización de Bases de Datos",
          en: "Database Optimization",
        },
        description: {
          es: "Modelé esquemas relacionales avanzados (MySQL / SQL Server) y no relacionales (MongoDB), logrando una reducción del 35% en la latencia de respuesta.",
          en: "Modeled advanced relational schemas (MySQL / SQL Server) and NoSQL collections (MongoDB), reducing response latency by 35%.",
        },
        highlight: "-35%",
      },
      {
        title: {
          es: "Automatización y Despliegues",
          en: "Automation & Deployments",
        },
        description: {
          es: "Implementé contenedores Docker y pipelines de integración continua (CI/CD con GitHub Actions), reduciendo el tiempo de liberación en un 72%.",
          en: "Implemented Docker containers and continuous integration pipelines (CI/CD with GitHub Actions), cutting release time by 72%.",
        },
        highlight: "-72%",
      },
      {
        title: {
          es: "Seguridad y Control",
          en: "Security & Access Control",
        },
        description: {
          es: "Integré autenticación segura mediante JWT y control de accesos basado en roles (RBAC), asegurando altos estándares de calidad en QA.",
          en: "Integrated secure JWT authentication and Role-Based Access Control (RBAC), maintaining rigorous QA standards.",
        },
      },
    ],
    stack: [
      ".NET Core",
      "C#",
      "Node.js",
      "Express",
      "SQL Server",
      "MySQL",
      "MongoDB",
      "Docker",
      "GitHub Actions",
      "JWT",
      "RBAC",
    ],
  },
  {
    id: "data-processing-automation",
    code: "CASE 02",
    featured: true,
    title: {
      es: "Procesamiento de Datos y Automatización",
      en: "Data Processing & Automation",
    },
    role: {
      es: "Backend & Data Engineer",
      en: "Backend & Data Engineer",
    },
    type: {
      es: "Freelance",
      en: "Freelance",
    },
    period: {
      es: "Julio 2023 – Presente",
      en: "July 2023 – Present",
    },
    location: "Tucumán, AR",
    summary: {
      es: "Ingeniería de pipelines de datos de alto rendimiento e integración de servicios backend con modelos analíticos operando con estrictos objetivos de latencia en producción.",
      en: "High-performance data pipeline engineering and backend service integration with analytical models operating under strict production latency targets.",
    },
    metrics: [
      {
        value: "-30%",
        label: {
          es: "Ejecución en consultas masivas",
          en: "Bulk query execution time",
        },
      },
      {
        value: "P95 < 200 ms",
        label: {
          es: "Latencia en producción",
          en: "Production latency",
        },
      },
    ],
    achievements: [
      {
        title: {
          es: "Optimización de Rendimiento",
          en: "Performance Optimization",
        },
        description: {
          es: "Construí pipelines de datos optimizados en Python y SQL, logrando una reducción del 30% en los tiempos de ejecución de consultas masivas.",
          en: "Built optimized data pipelines in Python and SQL, achieving a 30% reduction in bulk query execution times.",
        },
        highlight: "-30%",
      },
      {
        title: {
          es: "Integración de Servicios",
          en: "Service Integration",
        },
        description: {
          es: "Conecté componentes backend con modelos analíticos manteniendo bajas latencias (P95 < 200 ms) en entornos de producción.",
          en: "Connected backend components with analytical models while sustaining low latencies (P95 < 200 ms) in production environments.",
        },
        highlight: "P95 < 200 ms",
      },
    ],
    stack: [
      "Python",
      "SQL",
      "Data Pipelines",
      "Backend Integration",
      "Performance Optimization",
    ],
  },
];
