export type Language = 'es' | 'en';

export interface GalleryItem {
  url: string;
  description: string;
}

export type ProjectType = "professional" | "academic" | "personal";

export interface ProjectData {
  title: string;
  subtitle?: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  image: string;
  visual?: "iaew-architecture";
  type: ProjectType;
  gallery?: GalleryItem[];
}

export interface ExperienceData {
  title: string;
  company: string;
  period: string;
  roleType?: string;
  description: string[];
  technologies: string[];
}

export interface EducationData {
  degree: string;
  institution: string;
  period: string;
  description: string;
}

export interface CertificationData {
  name: string;
  issuer: string;
  date: string;
  credentialUrl: string;
}

export interface LanguageSkillData {
  name: string;
  level: string;
  proficiency: number;
  certificate?: string;
}

export interface AboutHighlightData {
  label: string;
  value: string;
}

export interface SkillCategoryData {
  category: string;
  skills: string[];
}

export const translations = {
  es: {
    nav: {
      home: "Inicio",
      about: "Sobre mí",
      experience: "Experiencia",
      education: "Formación",
      certifications: "Certificados",
      languages: "Idiomas",
      skills: "Habilidades",
      projects: "Proyectos",
      contact: "Contacto",
    },
    hero: {
      greeting: "Facundo Del Boca",
      role: "Ingeniero en Sistemas",
      rotatingRoles: [
        "Desarrollador Full Stack",
        "Arquitecturas Backend",
        "APIs & Microservicios",
      ],
      bio: "Especializado en el desarrollo de aplicaciones completas, APIs robustas y arquitecturas escalables utilizando Java (Spring Boot), React y Node.js.",
      viewProjects: "Ver Proyectos",
      contactMe: "Contacto",
      downloadCv: "Descargar CV",
      cvUrl: "/CV_Facundo_Del_Boca_Dev_ES.pdf",
      cvTitle: "Descargar CV (Español)",
    },
    about: {
      eyebrow: "Perfil",
      title: "Sobre mí",
      p1: "Ingeniero en Sistemas de Información (UTN FRC) con inglés avanzado (C1), actualmente en búsqueda activa de nuevas oportunidades laborales para aportar valor y seguir creciendo profesionalmente.",
      p2: "Cuento con experiencia en desarrollo backend y arquitecturas de microservicios, así como en proyectos Full Stack independientes, diseñando soluciones a medida desde el modelado de bases de datos hasta la integración de pasarelas de pago y logística.",
      gpaPrefix: "Ing. en Sistemas · ",
      gpaSuffix: "",
      highlights: [
        { label: "Título", value: "Ing. en Sistemas · Promedio 8,49" },
        { label: "Idioma", value: "Inglés C1 (Cambridge)" },
        { label: "Especialidad", value: "Backend & Full Stack" },
        { label: "Ubicación", value: "Córdoba, Argentina" },
      ] as AboutHighlightData[],
    },
    experience: {
      eyebrow: "Trayectoria",
      title: "Experiencia",
      items: [
        {
          title: "Desarrollador Backend",
          company: "Kenility",
          period: "Abril 2026 - Agosto 2026",
          description: [
            "Participé en el proceso de migración de un sistema monolítico hacia una arquitectura de microservicios, integrando un equipo enfocado en un servicio específico del dominio.",
            "Desarrollé y mantuve APIs REST, colaborando en la implementación de endpoints, resolución de bugs y tareas de refactorización.",
            "Colaboré en la integración con bases de datos y en el aseguramiento de buenas prácticas de código dentro de un entorno de trabajo ágil.",
          ],
          technologies: ["Java", "Spring Boot", "Microservicios", "APIs RESTful", "Bases de Datos", "Git", "Metodologías Ágiles"],
        },
        {
          title: "Desarrollador Full Stack",
          company: "SHIM",
          period: "Marzo 2026 - Abril 2026",
          roleType: "Freelance",
          description: [
            "Desarrollo integral de plataforma e-commerce con catálogo de variantes, personalización de bordados y cotización automática de logística.",
            "Construcción de la infraestructura y backend sobre Firebase / Cloud Functions con Node.js, implementando checkout seguro y flujos de pago.",
            "Diseño de panel administrativo con métricas y analíticas de ventas en tiempo real.",
          ],
          technologies: ["React", "Node.js", "Firebase", "Cloud Firestore", "Vite", "Cloudflare", "Git"],
        },
        {
          title: "Desarrollador Full Stack",
          company: "De Novo S.A.S",
          period: "Agosto 2025 - Febrero 2026",
          description: [
            "Sistema de Compras: Diseño y desarrollo integral de un sistema interno desde cero. Construcción del backend con Java y Spring Boot, garantizando una API REST robusta y segura para el control de pedidos y remitos.",
            "Sitio Web Corporativo: Desarrollo y mantenimiento del sitio institucional, implementando mejoras de rendimiento, arquitectura y experiencia de usuario.",
          ],
          technologies: ["Java", "Spring Boot", "MySQL", "APIs RESTful", "React", "Tailwind CSS", "Git"],
        },
      ] as ExperienceData[],
    },
    education: {
      eyebrow: "Credenciales",
      title: "Formación",
      subtitle: "Educación universitaria, idiomas y certificaciones técnicas.",
      academicTitle: "Educación",
      items: [
        {
          degree: "Ingeniero en Sistemas de Información",
          institution: "Universidad Tecnológica Nacional (UTN FRC)",
          period: "Marzo de 2021 - Diciembre de 2026",
          description: "Graduado · Promedio general: 8,49",
        },
        {
          degree: "Bachiller en Lenguas (Formación Bilingüe)",
          institution: "Colegio Cinco Ríos",
          period: "Marzo de 2009 - Diciembre de 2020",
          description: "",
        },
      ] as EducationData[],
    },
    certifications: {
      title: "Certificados",
      viewCredential: "Ver credencial",
      items: [
        {
          name: "Certificate in Advanced English (CAE) - Nivel C1",
          issuer: "Cambridge English",
          date: "2020",
          credentialUrl: "/StatementOfResult.pdf",
        },
        {
          name: "Universidad Java",
          issuer: "Udemy",
          date: "2025",
          credentialUrl: "https://www.udemy.com/certificate/UC-87d67d79-25be-4a23-aef5-6f8c53bc0055/",
        },
        {
          name: "Cloud Practitioner Essentials",
          issuer: "Amazon Web Services",
          date: "2026",
          credentialUrl: "/Certificate.pdf",
        },
        {
          name: "Introducción a la Ciberseguridad",
          issuer: "Cisco",
          date: "2025",
          credentialUrl: "/Ciberseguridad.pdf",
        },
      ] as CertificationData[],
    },
    languages: {
      title: "Idiomas",
      items: [
        {
          name: "Español",
          level: "Nativo",
          proficiency: 100,
        },
        {
          name: "Inglés",
          level: "C1 - Avanzado",
          proficiency: 90,
          certificate: "Certificate in Advanced English (CAE) - Cambridge",
        },
      ] as LanguageSkillData[],
    },
    skills: {
      eyebrow: "Stack Técnico",
      title: "Habilidades",
      subtitle: "Tecnologías y herramientas con las que diseño, desarrollo y despliego aplicaciones.",
      categories: [
        {
          category: "Backend & Bases de Datos",
          skills: ["Java", "Spring Boot", "Node.js", "APIs RESTful", "WebSockets", "RabbitMQ", "Auth0", "PostgreSQL", "MySQL", "Prisma ORM", "Cloud Firestore (NoSQL)", "Firebase"],
        },
        {
          category: "Frontend",
          skills: ["React", "Next.js", "TypeScript", "JavaScript", "Vite", "Tailwind CSS", "HTML5 / CSS3", "Bootstrap"],
        },
        {
          category: "DevOps & Cloud",
          skills: ["Git / GitHub", "Docker", "CI/CD", "Cloudflare", "Railway", "Vercel"],
        },
      ] as SkillCategoryData[],
    },
    projects: {
      eyebrow: "Trabajo Seleccionado",
      title: "Proyectos",
      diagramHint: "Tocá un nodo para inspeccionar",
      subtitle: "Una selección de soluciones comerciales, proyectos universitarios de ingeniería y desarrollos personales.",
      realClient: "Comercial",
      academicProject: "Académico",
      personalProject: "Personal",
      filterAll: "Todos",
      filterProfessional: "Comerciales",
      filterAcademic: "Académicos",
      filterPersonal: "Personales",
      code: "Código",
      demo: "Ver demo",
      viewMore: "Ver capturas",
      galleryPhotos: "capturas",
      viewMoreGithub: "Ver más en GitHub",
      closeGallery: "Cerrar galería",
      prevImage: "Imagen anterior",
      nextImage: "Siguiente imagen",
      items: [
        {
          title: "Sistema de compras",
          subtitle: "De Novo S.A.S · Sistema interno",
          description:
            "Sistema web para una constructora que optimiza la cadena de suministros mediante el control de pedidos, digitalización de remitos y automatización de alertas por correo para agilizar el flujo de trabajo.",
          technologies: ["Spring Boot (Java)", "React", "TailwindCSS", "MySQL", "Git", "Railway"],
          githubUrl: "",
          liveUrl: "",
          image: "/p-compras.jpg",
          type: "professional",
          gallery: [
            { url: "/c1.jpg", description: "Pantalla de inicio de sesión y autenticación de usuarios." },
            { url: "/c2.jpg", description: "Panel principal: Resumen general y control del estado de pedidos." },
            { url: "/c3.jpg", description: "Registro de Pedidos: Formulario para la solicitud de nuevos materiales." },
            { url: "/c4.jpg", description: "Administración: Configuración y generación de reportes personalizados." },
            { url: "/c5.jpg", description: "Recepción de Pedidos: Visualización de entregas y carga de archivos adjuntos." },
          ],
        },
        {
          title: "SHIM E-commerce",
          subtitle: "Cliente Freelance · Producción",
          description:
            "E-commerce para indumentaria médica con catálogo de variantes, personalización de bordados y cotización automática de logística. Incluye checkout seguro y un panel administrativo con analíticas en tiempo real.",
          technologies: ["React", "Node.js", "Cloud Firestore (NoSQL)", "Firebase", "Vite", "Git", "Cloudflare"],
          githubUrl: "",
          liveUrl: "https://www.shim.com.ar/",
          image: "/p-shim.jpg",
          type: "professional",
        },
        {
          title: "Labora",
          subtitle: "Proyecto Final · UTN FRC",
          description:
            "PWA para descubrir, evaluar y reservar espacios de trabajo remoto y estudio. Incluye mapa interactivo con geolocalización y rutas, medición de calidad de Wi-Fi, gestión de reservas y pagos, chat directo en tiempo real y panel de administración.",
          technologies: ["React", "Vite", "Tailwind CSS", "PWA", "MapLibre GL", "WebSockets", "Node.js", "Vercel"],
          githubUrl: "",
          liveUrl: "https://uselabora.vercel.app/",
          image: "/p-labora.jpg",
          type: "academic",
        },
        {
          title: "Sistema de Turnos de Salud",
          subtitle: "Integración de Aplicaciones Web (IAEW) · UTN FRC",
          description:
            "Backend resiliente para reserva de turnos médicos con transacciones ACID y bloqueo pesimista, idempotencia, mensajería asincrónica con RabbitMQ (Outbox + DLQ), agenda en vivo por WebSockets, seguridad OAuth2 con Auth0 y observabilidad en Prometheus y Grafana.",
          technologies: ["Node.js (Express)", "PostgreSQL", "RabbitMQ", "WebSockets", "Auth0", "Docker", "Prometheus", "Grafana"],
          githubUrl: "https://github.com/facudelboca/tpi-iaew-turnos",
          liveUrl: "",
          image: "",
          visual: "iaew-architecture",
          type: "academic",
        },
        {
          title: "Planificador de menús",
          subtitle: "Aplicación Web Full Stack",
          description:
            "Planificador de menú semanal y lista de compras inteligente. Permite diseñar planes de alimentación, consolidar ingredientes automáticamente mediante equivalencias de unidades y previsualizar e importar recetas internacionales traducidas al español en tiempo real.",
          technologies: ["React", "Node.js (Express)", "PostgreSQL", "Prisma ORM", "Vercel", "Git"],
          githubUrl: "https://github.com/facudelboca/mealcrafter",
          liveUrl: "https://mealcrafter.vercel.app",
          image: "/p-mealcrafter.jpg",
          type: "personal",
        },
        {
          title: "Gestor de gastos",
          subtitle: "Aplicación de Finanzas Personales",
          description:
            "Aplicación de finanzas personales que registra, edita y categoriza transacciones en tiempo real. Cuenta con gráficos interactivos y un dashboard dinámico para el análisis visual del balance financiero.",
          technologies: ["Spring Boot (Java)", "PostgreSQL", "React", "Docker", "Git"],
          githubUrl: "https://github.com/facudelboca/gestorgastos",
          liveUrl: "",
          image: "/p-gastos.jpg",
          type: "personal",
          gallery: [
            { url: "/g1.jpg", description: "Pantalla de inicio de sesión y acceso seguro a la cuenta." },
            { url: "/g2.jpg", description: "Panel general: Resumen de saldos, cuentas y registro de transacciones." },
            { url: "/g3.jpg", description: "Historial de Transacciones: Listado detallado y cronológico de movimientos." },
            { url: "/g4.jpg", description: "Planificación Financiera: Seguimiento de operaciones y metas de ahorro." },
            { url: "/g5.jpg", description: "Evolución Mensual: Gráficos interactivos de ingresos y egresos." },
            { url: "/g6.jpg", description: "Administración: Configuración de cuentas y categorías personalizadas." },
          ],
        },
      ] as ProjectData[],
    },
    contact: {
      eyebrow: "Conectemos",
      title: "Contacto",
      subtitle: "¡Hablemos! Estoy disponible para nuevas oportunidades laborales, proyectos freelance o simplemente para conectar.",
      socialCardTitle: "Redes y Ubicación",
      locationLabel: "Ubicación",
      locationValue: "Córdoba, Argentina",
      emailCardTitle: "Escríbeme por correo",
      emailCardSubtitle: "Puedes copiar mi dirección de email aquí abajo con un solo clic:",
      copy: "Copiar",
      copied: "¡Copiado!",
      sendEmail: "Enviar correo",
    },
    footer: {
      rights: "Todos los derechos reservados.",
      backToTop: "Volver arriba",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      experience: "Experience",
      education: "Education",
      certifications: "Certifications",
      languages: "Languages",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      greeting: "Facundo Del Boca",
      role: "Information Systems Engineer",
      rotatingRoles: [
        "Full Stack Developer",
        "Backend Architectures",
        "APIs & Microservices",
      ],
      bio: "Specialized in building full-stack web applications, robust APIs, and scalable architectures using Java (Spring Boot), React, and Node.js.",
      viewProjects: "View Projects",
      contactMe: "Contact",
      downloadCv: "Download CV",
      cvUrl: "/CV_Facundo_Del_Boca_Dev_EN.pdf",
      cvTitle: "Download Resume (English)",
    },
    about: {
      eyebrow: "Profile",
      title: "About Me",
      p1: "Information Systems Engineer graduated from Universidad Tecnológica Nacional (UTN FRC) with advanced English proficiency (C1), currently actively seeking new professional opportunities to contribute value and continue growing as a developer.",
      p2: "I have experience in backend development and microservices architectures, as well as independent Full Stack projects where I designed custom solutions ranging from database modeling to payment gateway and logistics integrations.",
      gpaPrefix: "Systems Eng. · GPA ",
      gpaSuffix: " / 10",
      highlights: [
        { label: "Degree", value: "Systems Engineer · GPA 8.49 / 10" },
        { label: "Language", value: "English C1 (Cambridge)" },
        { label: "Focus", value: "Backend & Full Stack" },
        { label: "Location", value: "Córdoba, Argentina" },
      ] as AboutHighlightData[],
    },
    experience: {
      eyebrow: "Career",
      title: "Experience",
      items: [
        {
          title: "Backend Developer",
          company: "Kenility",
          period: "April 2026 - August 2026",
          description: [
            "Contributed to migrating a legacy monolithic system into a microservices architecture within a dedicated domain service team.",
            "Developed and maintained RESTful APIs, implementing new endpoints, resolving bugs, and performing code refactoring.",
            "Assisted in database integrations and ensured high code quality and best practices within an agile team environment.",
          ],
          technologies: ["Java", "Spring Boot", "Microservices", "RESTful APIs", "Databases", "Git", "Agile Methodologies"],
        },
        {
          title: "Full Stack Developer",
          company: "SHIM",
          period: "March 2026 - April 2026",
          roleType: "Freelance",
          description: [
            "Full Stack development of an e-commerce platform with product variant catalogs, custom embroidery options, and automated shipping calculations.",
            "Engineered backend infrastructure on Firebase and Cloud Functions with Node.js, integrating secure checkout and payment gateways.",
            "Created an administrative management dashboard with real-time sales and order analytics.",
          ],
          technologies: ["React", "Node.js", "Firebase", "Cloud Firestore", "Vite", "Cloudflare", "Git"],
        },
        {
          title: "Full Stack Developer",
          company: "De Novo S.A.S",
          period: "August 2025 - February 2026",
          description: [
            "Purchasing & Supply Chain System: Designed and built an internal end-to-end management system from scratch. Developed a robust and secure RESTful API backend using Java and Spring Boot for purchase orders and delivery tracking.",
            "Corporate Website: Developed and maintained the corporate website, implementing UI/UX enhancements and performance optimizations.",
          ],
          technologies: ["Java", "Spring Boot", "MySQL", "RESTful APIs", "React", "Tailwind CSS", "Git"],
        },
      ] as ExperienceData[],
    },
    education: {
      eyebrow: "Credentials",
      title: "Education & Credentials",
      subtitle: "University degree, language proficiency, and technical certifications.",
      academicTitle: "Education",
      items: [
        {
          degree: "Information Systems Engineer",
          institution: "Universidad Tecnológica Nacional (UTN FRC)",
          period: "March 2021 - December 2026",
          description: "Graduated · Overall GPA: 8.49 / 10",
        },
        {
          degree: "High School Diploma in Languages (Bilingual Education)",
          institution: "Colegio Cinco Ríos",
          period: "March 2009 - December 2020",
          description: "",
        },
      ] as EducationData[],
    },
    certifications: {
      title: "Certifications",
      viewCredential: "View Credential",
      items: [
        {
          name: "Certificate in Advanced English (CAE) - Level C1",
          issuer: "Cambridge English",
          date: "2020",
          credentialUrl: "/StatementOfResult.pdf",
        },
        {
          name: "Java Masterclass (Universidad Java)",
          issuer: "Udemy",
          date: "2025",
          credentialUrl: "https://www.udemy.com/certificate/UC-87d67d79-25be-4a23-aef5-6f8c53bc0055/",
        },
        {
          name: "Cloud Practitioner Essentials",
          issuer: "Amazon Web Services",
          date: "2026",
          credentialUrl: "/Certificate.pdf",
        },
        {
          name: "Introduction to Cybersecurity",
          issuer: "Cisco",
          date: "2025",
          credentialUrl: "/Ciberseguridad.pdf",
        },
      ] as CertificationData[],
    },
    languages: {
      title: "Languages",
      items: [
        {
          name: "Spanish",
          level: "Native",
          proficiency: 100,
        },
        {
          name: "English",
          level: "C1 - Advanced",
          proficiency: 90,
          certificate: "Certificate in Advanced English (CAE) - Cambridge",
        },
      ] as LanguageSkillData[],
    },
    skills: {
      eyebrow: "Tech Stack",
      title: "Skills",
      subtitle: "Technologies and tools I use to design, build, and deploy applications.",
      categories: [
        {
          category: "Backend & Databases",
          skills: ["Java", "Spring Boot", "Node.js", "RESTful APIs", "WebSockets", "RabbitMQ", "Auth0", "PostgreSQL", "MySQL", "Prisma ORM", "Cloud Firestore (NoSQL)", "Firebase"],
        },
        {
          category: "Frontend",
          skills: ["React", "Next.js", "TypeScript", "JavaScript", "Vite", "Tailwind CSS", "HTML5 / CSS3", "Bootstrap"],
        },
        {
          category: "DevOps & Cloud",
          skills: ["Git / GitHub", "Docker", "CI/CD", "Cloudflare", "Railway", "Vercel"],
        },
      ] as SkillCategoryData[],
    },
    projects: {
      eyebrow: "Selected Work",
      title: "Projects",
      diagramHint: "Click any node to inspect",
      subtitle: "A curated selection of commercial solutions, engineering university projects, and personal builds.",
      realClient: "Commercial",
      academicProject: "Academic",
      personalProject: "Personal",
      filterAll: "All",
      filterProfessional: "Commercial",
      filterAcademic: "Academic",
      filterPersonal: "Personal",
      code: "Code",
      demo: "Live Demo",
      viewMore: "View Screenshots",
      galleryPhotos: "screenshots",
      viewMoreGithub: "View More on GitHub",
      closeGallery: "Close gallery",
      prevImage: "Previous image",
      nextImage: "Next image",
      items: [
        {
          title: "Purchasing & Supply Chain System",
          subtitle: "De Novo S.A.S · Internal Platform",
          description:
            "Web system for a construction firm that streamlines supply chains via order management, delivery note digitization, and automated email alerts to expedite workflows.",
          technologies: ["Spring Boot (Java)", "React", "TailwindCSS", "MySQL", "Git", "Railway"],
          githubUrl: "",
          liveUrl: "",
          image: "/p-compras.jpg",
          type: "professional",
          gallery: [
            { url: "/c1.jpg", description: "Login screen & user authentication." },
            { url: "/c2.jpg", description: "Main dashboard: Overview and order status tracking." },
            { url: "/c3.jpg", description: "Order Registration: Request form for new materials." },
            { url: "/c4.jpg", description: "Administration: Custom configuration and report generation." },
            { url: "/c5.jpg", description: "Order Reception: Delivery tracking and document uploads." },
          ],
        },
        {
          title: "SHIM Medical E-Commerce",
          subtitle: "Freelance Client · Production",
          description:
            "Medical apparel e-commerce platform with variant catalog, custom embroidery options, and automated shipping calculations. Includes secure checkout and real-time analytics dashboard.",
          technologies: ["React", "Node.js", "Cloud Firestore (NoSQL)", "Firebase", "Vite", "Git", "Cloudflare"],
          githubUrl: "",
          liveUrl: "https://www.shim.com.ar/",
          image: "/p-shim.jpg",
          type: "professional",
        },
        {
          title: "Labora",
          subtitle: "Final Capstone Project · UTN FRC",
          description:
            "PWA for discovering, reviewing, and booking remote work and study spaces. Features an interactive geolocation map with routing, Wi-Fi speed and quality testing, booking and payment flows, real-time direct chat, and an admin moderation dashboard.",
          technologies: ["React", "Vite", "Tailwind CSS", "PWA", "MapLibre GL", "WebSockets", "Node.js", "Vercel"],
          githubUrl: "",
          liveUrl: "https://uselabora.vercel.app/",
          image: "/p-labora.jpg",
          type: "academic",
        },
        {
          title: "Healthcare Appointment System",
          subtitle: "Web Application Integration (IAEW) · UTN FRC",
          description:
            "Resilient backend for medical appointment booking featuring ACID transactions with pessimistic locking, idempotency keys, asynchronous RabbitMQ messaging (Outbox + DLQ), live WebSocket schedule updates, Auth0 OAuth2 security, and Prometheus/Grafana observability.",
          technologies: ["Node.js (Express)", "PostgreSQL", "RabbitMQ", "WebSockets", "Auth0", "Docker", "Prometheus", "Grafana"],
          githubUrl: "https://github.com/facudelboca/tpi-iaew-turnos",
          liveUrl: "",
          image: "",
          visual: "iaew-architecture",
          type: "academic",
        },
        {
          title: "Smart Meal Planner",
          subtitle: "Full Stack Web App",
          description:
            "Weekly meal planner and intelligent grocery list generator. Enables personalized meal planning, unit-converted ingredient aggregation, and real-time preview and translation of international recipes.",
          technologies: ["React", "Node.js (Express)", "PostgreSQL", "Prisma ORM", "Vercel", "Git"],
          githubUrl: "https://github.com/facudelboca/mealcrafter",
          liveUrl: "https://mealcrafter.vercel.app",
          image: "/p-mealcrafter.jpg",
          type: "personal",
        },
        {
          title: "Expense & Finance Manager",
          subtitle: "Personal Finance App",
          description:
            "Personal finance application to record, edit, and categorize transactions in real-time. Features interactive charts and a dynamic dashboard for visual financial health analysis.",
          technologies: ["Spring Boot (Java)", "PostgreSQL", "React", "Docker", "Git"],
          githubUrl: "https://github.com/facudelboca/gestorgastos",
          liveUrl: "",
          image: "/p-gastos.jpg",
          type: "personal",
          gallery: [
            { url: "/g1.jpg", description: "Login screen and secure account access." },
            { url: "/g2.jpg", description: "Overview Dashboard: Balances, accounts, and recent transactions." },
            { url: "/g3.jpg", description: "Transaction History: Chronological and filtered ledger of financial movements." },
            { url: "/g4.jpg", description: "Financial Planning: Budget tracking and savings goals." },
            { url: "/g5.jpg", description: "Monthly Trends: Interactive income vs expense charts." },
            { url: "/g6.jpg", description: "Settings: Account and custom category management." },
          ],
        },
      ] as ProjectData[],
    },
    contact: {
      eyebrow: "Get in Touch",
      title: "Contact",
      subtitle: "Let's connect! I am open to new career opportunities, freelance projects, or simply networking.",
      socialCardTitle: "Social & Location",
      locationLabel: "Location",
      locationValue: "Córdoba, Argentina",
      emailCardTitle: "Send me an email",
      emailCardSubtitle: "You can copy my email address below with just one click:",
      copy: "Copy",
      copied: "Copied!",
      sendEmail: "Send Email",
    },
    footer: {
      rights: "All rights reserved.",
      backToTop: "Back to top",
    },
  },
};
