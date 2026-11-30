import {
  about,
  company,
  education,
  expertise,
  languages,
  nav,
  profile,
  projects,
  qualities,
  roles,
  stackLine,
  type PlateId,
  type Project,
} from "@/lib/content"
import type { Locale } from "@/lib/locale"

export type Copy = {
  meta: { title: string; description: string; jobTitle: string }
  nav: { id: string; label: string }[]
  header: { close: string; index: string; home: string; sections: string; language: string }
  hero: {
    kicker: string
    roleA: string
    roleB: string
    statement: string
    locationLabel: string
    availableLabel: string
    buildingLabel: string
    location: string
    availability: string
    building: string
  }
  about: {
    kicker: string
    line1: string
    lead: string
    accent: string
    paragraphs: string[]
    role: string
    based: string
    location: string
    languagesLabel: string
    languages: { code: string; name: string; level: string }[]
    studies: string
    earlier: string
    education: { title: string; place: string; years: string }[]
    capabilities: string
    qualities: string[]
    portraitAlt: string
    portraitCaption: string
    portraitName: string
  }
  expertise: {
    kicker: string
    line1: string
    accent: string
    lede: string
    areas: { index: string; title: string; summary: string; tools: string[] }[]
  }
  stack: string[]
  experience: {
    kicker: string
    note: string
    company: string
    roles: { index: string; dates: string; title: string; focus: string[] }[]
  }
  projectsIntro: { kicker: string; line1: string; accent: string; lede: string; open: string }
  projects: Project[]
  plates: Record<PlateId, { title: string; code: string }>
  plateMark: string
  lab: {
    kicker: string
    line1: string
    accent: string
    lede: string
    routes: string
    source: string
    idle: string
    diagram: string
    hold: string
  }
  contact: {
    kicker: string
    line1: string
    line2: string
    sub: string
    email: string
    copy: string
    copied: string
    phone: string
    location: string
    country: string
    place: string
    linkedin: string
    github: string
    profile: string
    empty: string
  }
  footer: string
  work: {
    index: string
    plate: string
    conceptual: string
    category: string
    reserves: string
    stack: string
    disclaimer: string
    all: string
    next: string
    nav: string
  }
  notFound: { kicker: string; title: string; back: string }
  error: { kicker: string; title: string; retry: string }
  loading: string
  skip: string
}

const en: Copy = {
  meta: {
    title: "Raúl Rivera — Full Stack Developer & Shopify POS Specialist",
    description:
      "Full stack developer in Badalona. I build Shopify and Shopify POS products, APIs and the AWS integrations that connect them.",
    jobTitle: profile.role,
  },
  nav: nav.map((item) => ({ id: item.id, label: item.label })),
  header: {
    close: "Close",
    index: "Index",
    home: "Raúl Rivera, home",
    sections: "Sections",
    language: "Language",
  },
  hero: {
    kicker: "Introduction",
    roleA: "Full Stack Developer",
    roleB: "& Shopify POS Specialist",
    statement: profile.statement,
    locationLabel: "Location",
    availableLabel: "Available for projects",
    buildingLabel: "Currently building",
    location: profile.location,
    availability: profile.availability,
    building: profile.building,
  },
  about: {
    kicker: "Profile",
    line1: "More than code.",
    lead: "I build",
    accent: "systems.",
    paragraphs: [...about],
    role: profile.role,
    based: "Based",
    location: profile.location,
    languagesLabel: "Languages",
    languages: languages.map((language) => ({ ...language })),
    studies: "Studies",
    earlier: "Earlier",
    education: education.map((item) => ({ ...item })),
    capabilities: "Capabilities",
    qualities: [...qualities],
    portraitAlt: "Portrait of Raúl Rivera",
    portraitCaption: "Portrait forthcoming",
    portraitName: "Raúl Rivera",
  },
  expertise: {
    kicker: "Expertise",
    line1: "Five disciplines.",
    accent: "One system.",
    lede: "Move across a discipline. The bus on the left is the through-line: interface, service, integration, cloud, and the shop floor.",
    areas: expertise.map((area) => ({
      index: area.index,
      title: area.title,
      summary: area.summary,
      tools: [...area.tools],
    })),
  },
  stack: [...stackLine],
  experience: {
    kicker: "Experience",
    note: company.note,
    company: company.name,
    roles: roles.map((role) => ({
      index: role.index,
      dates: role.dates,
      title: role.title,
      focus: [...role.focus],
    })),
  },
  projectsIntro: {
    kicker: "Selected work",
    line1: "Conceptual",
    accent: "plates.",
    lede: "Three drawings reserved for real projects. They describe the kind of system, not a client engagement. Each one opens as a case-study page you can replace.",
    open: "Open",
  },
  projects: projects.map((project) => ({ ...project, focus: [...project.focus], stack: [...project.stack] })),
  plates: {
    storefront: { title: "E-commerce & Shopify", code: "PLATE 01  /  STOREFRONT" },
    integration: { title: "Enterprise integrations", code: "PLATE 02  /  SIGNAL BUS" },
    retail: { title: "Shopify POS & retail", code: "PLATE 03  /  COUNTER" },
  },
  plateMark: "CONCEPTUAL",
  lab: {
    kicker: "Laboratory",
    line1: "Signal",
    accent: "field.",
    lede: "A working sketch of an integration: platforms as nodes, APIs as edges, a signal that has to arrive intact. Move across the field. The nearest system becomes the source.",
    routes: "Orthogonal routes",
    source: "SOURCE",
    idle: "SOURCE  —",
    diagram: "Interactive diagram linking Shopify, POS, API, ERP, CRM, Lambda and SQS.",
    hold: "Hold a system as the signal source",
  },
  contact: {
    kicker: "Contact",
    line1: "Have a complex",
    line2: "problem to solve?",
    sub: "Let's build something meaningful.",
    email: "Email",
    copy: "Copy",
    copied: "Copied",
    phone: "Phone",
    location: "Location",
    country: profile.countryLine,
    place: profile.location,
    linkedin: "LinkedIn",
    github: "GitHub",
    profile: "Profile",
    empty: "—",
  },
  footer: "Full stack / Shopify POS",
  work: {
    index: "Index",
    plate: "Plate",
    conceptual: "Conceptual demonstration",
    category: "Category",
    reserves: "What this plate reserves",
    stack: "Stack",
    disclaimer:
      "No client, metric or outcome is attached to this page. It is a slot in the portfolio — a drawing of the work, ready to be exchanged for a real case study.",
    all: "← All plates",
    next: "Next plate",
    nav: "Project",
  },
  notFound: {
    kicker: "404 / Off the map",
    title: "This route does not exist.",
    back: "Return home →",
  },
  error: {
    kicker: "Error",
    title: "This view failed to load.",
    retry: "Try again",
  },
  loading: "Opening plate",
  skip: "Skip to content",
}

const es: Copy = {
  meta: {
    title: "Raúl Rivera — Desarrollador full stack y especialista en Shopify POS",
    description:
      "Desarrollador full stack en Badalona. Construyo productos de Shopify y Shopify POS, APIs y las integraciones en AWS que los conectan.",
    jobTitle: "Desarrollador full stack y especialista en Shopify POS",
  },
  nav: [
    { id: "about", label: "Perfil" },
    { id: "expertise", label: "Especialidad" },
    { id: "experience", label: "Experiencia" },
    { id: "work", label: "Trabajo" },
    { id: "lab", label: "Laboratorio" },
    { id: "contact", label: "Contacto" },
  ],
  header: {
    close: "Cerrar",
    index: "Índice",
    home: "Raúl Rivera, inicio",
    sections: "Secciones",
    language: "Idioma",
  },
  hero: {
    kicker: "Introducción",
    roleA: "Desarrollador full stack",
    roleB: "y especialista en Shopify POS",
    statement:
      "Construyo productos digitales, conecto sistemas complejos y convierto retos técnicos en soluciones que escalan.",
    locationLabel: "Ubicación",
    availableLabel: "Disponible para proyectos",
    buildingLabel: "Ahora mismo",
    location: profile.location,
    availability: "Sí",
    building: "Shopify POS e integraciones",
  },
  about: {
    kicker: "Perfil",
    line1: "Más que código.",
    lead: "Construyo",
    accent: "sistemas.",
    paragraphs: [
      "Diseño y construyo aplicaciones web, APIs y los enlaces entre ellas. Los problemas que me interesan están en el medio: un escaparate, un back office y un servicio en la nube que tienen que comportarse como un solo producto.",
      "En Jungle Rocket construyo tiendas y aplicaciones de Shopify, y las conecto con sistemas ERP y CRM mediante REST, GraphQL y AWS — Lambda, DynamoDB y SQS.",
      "El mismo trabajo llega ahora a la tienda física. Instalo y configuro hardware de Shopify POS, y desarrollo las extensiones y las integraciones de retail que una tienda necesita.",
      "Me importa el límite tanto como la función: qué debe ser síncrono, qué pertenece a una cola y qué decisión seguirá en pie dentro de un año.",
    ],
    role: "Desarrollador full stack y especialista en Shopify POS",
    based: "Base",
    location: profile.location,
    languagesLabel: "Idiomas",
    languages: [
      { code: "ES", name: "Español", level: "Nativo" },
      { code: "CA", name: "Catalán", level: "Nativo" },
      { code: "EN", name: "Inglés", level: "Intermedio" },
    ],
    studies: "Estudios",
    earlier: "Antes",
    education: [
      {
        title: "Grado superior en Desarrollo de Aplicaciones Web",
        place: "FP Llefià",
        years: "2022–2024",
      },
      {
        title: "Bachillerato tecnológico",
        place: "Jesuitinas Badalona",
        years: "2020–2022",
      },
    ],
    capabilities: "Capacidades",
    qualities: [
      "Desarrollo full stack",
      "Arquitectura y decisiones técnicas",
      "Integraciones de sistemas y APIs",
      "Resolución de problemas",
      "Gestión de proyectos",
      "Adaptabilidad tecnológica",
      "Trabajo en equipo",
    ],
    portraitAlt: "Retrato de Raúl Rivera",
    portraitCaption: "Retrato pendiente",
    portraitName: "Raúl Rivera",
  },
  expertise: {
    kicker: "Especialidad",
    line1: "Cinco disciplinas.",
    accent: "Un sistema.",
    lede: "Recorre una disciplina. El bus de la izquierda es el hilo: interfaz, servicio, integración, nube y tienda.",
    areas: [
      {
        index: "01",
        title: "Ingeniería frontend",
        summary:
          "Interfaces para comercio. React, Next.js y TypeScript, claras cuando el sistema que hay detrás no lo es.",
        tools: [...expertise[0].tools],
      },
      {
        index: "02",
        title: "Desarrollo backend",
        summary: "Servicios en Node.js y Python. REST y GraphQL como contrato entre productos.",
        tools: [...expertise[1].tools],
      },
      {
        index: "03",
        title: "Integraciones de sistemas",
        summary:
          "Shopify, ERP y CRM puestos de acuerdo — mediante APIs, webhooks y las colas que hay entre ellos.",
        tools: [...expertise[2].tools],
      },
      {
        index: "04",
        title: "Nube e infraestructura",
        summary:
          "AWS Lambda, SQS y DynamoDB, con Docker cuando un contenedor es el límite más simple. CI/CD para publicarlo.",
        tools: [...expertise[3].tools],
      },
      {
        index: "05",
        title: "Comercio y retail",
        summary: "Shopify y Shopify POS, de Liquid y aplicaciones a medida al hardware de la tienda.",
        tools: [...expertise[4].tools],
      },
    ],
  },
  stack: [...stackLine],
  experience: {
    kicker: "Experiencia",
    note: "Dos roles actuales, en paralelo.",
    company: company.name,
    roles: [
      {
        index: "01",
        dates: "2023 — Actualidad",
        title: "Desarrollador full stack",
        focus: [
          "Frontend para tiendas de comercio electrónico",
          "Aplicaciones públicas y privadas de Shopify",
          "Integraciones con sistemas externos mediante APIs y AWS",
          "APIs REST y GraphQL",
          "Backend e integraciones de servidor",
        ],
      },
      {
        index: "02",
        dates: "2025 — Actualidad",
        title: "Especialista en Shopify POS",
        focus: [
          "Instalación, configuración e integración de hardware Shopify POS",
          "Aplicaciones y extensiones a medida para Shopify POS",
          "Integraciones y soluciones a medida para entornos de retail",
        ],
      },
    ],
  },
  projectsIntro: {
    kicker: "Trabajo",
    line1: "Láminas",
    accent: "conceptuales.",
    lede: "Tres dibujos reservados para proyectos reales. Describen el tipo de sistema, no un encargo de cliente. Cada uno abre una página de caso que puedes sustituir.",
    open: "Abrir",
  },
  projects: [
    {
      slug: "ecommerce-shopify",
      index: "01",
      category: "Comercio y Shopify",
      title: "Desarrollo de comercio y Shopify",
      summary:
        "Una lámina reservada para trabajo de escaparate: themes, experiencias de compra y aplicaciones de Shopify.",
      description:
        "Esta demostración ocupa el lugar de un desarrollo de comercio de extremo a extremo — la interfaz pública, la aplicación de Shopify que hay detrás y un frontend que tiene que seguir siendo rápido mientras habla con el resto del stack. Aquí no se nombra ningún cliente. La estructura está lista para un caso real.",
      focus: [
        "Experiencias de escaparate",
        "Aplicaciones públicas y privadas de Shopify",
        "Ingeniería de theme y frontend",
      ],
      stack: [...projects[0].stack],
      plate: "storefront",
    },
    {
      slug: "enterprise-integrations",
      index: "02",
      category: "Integraciones de sistemas",
      title: "Integraciones de sistemas empresariales",
      summary: "Una lámina reservada para el trabajo de conectar Shopify con sistemas ERP y CRM.",
      description:
        "Esta demostración describe el tipo de integración que construyo: contratos REST y GraphQL, webhooks y servicios de AWS — Lambda, DynamoDB, SQS — que llevan datos entre una tienda y los sistemas que la rodean. Cifras, clientes y resultados se añadirán con un proyecto real.",
      focus: [
        "Conexiones con ERP y CRM",
        "Contratos REST y GraphQL",
        "Colas, webhooks y funciones serverless",
      ],
      stack: [...projects[1].stack],
      plate: "integration",
    },
    {
      slug: "shopify-pos-retail",
      index: "03",
      category: "Shopify POS y retail",
      title: "Shopify POS y soluciones de retail",
      summary: "Una lámina reservada para hardware, configuración y extensiones a medida en la tienda.",
      description:
        "Esta demostración es la parte de retail de la misma práctica: hardware de Shopify POS en una tienda física, la configuración que lo rodea y las extensiones que conectan el mostrador con los sistemas de detrás. Se sustituirá por un encargo real.",
      focus: [
        "Instalación y configuración de hardware POS",
        "Extensiones POS a medida",
        "Integraciones de sistemas de retail",
      ],
      stack: [...projects[2].stack],
      plate: "retail",
    },
  ],
  plates: {
    storefront: { title: "Comercio y Shopify", code: "LÁMINA 01  /  ESCAPARATE" },
    integration: { title: "Integraciones empresariales", code: "LÁMINA 02  /  BUS DE SEÑAL" },
    retail: { title: "Shopify POS y retail", code: "LÁMINA 03  /  MOSTRADOR" },
  },
  plateMark: "CONCEPTUAL",
  lab: {
    kicker: "Laboratorio",
    line1: "Campo",
    accent: "de señal.",
    lede: "Un esquema de una integración: plataformas como nodos, APIs como aristas, una señal que tiene que llegar intacta. Muévete por el campo. El sistema más cercano se convierte en la fuente.",
    routes: "Rutas ortogonales",
    source: "FUENTE",
    idle: "FUENTE  —",
    diagram: "Diagrama interactivo que une Shopify, POS, API, ERP, CRM, Lambda y SQS.",
    hold: "Fija un sistema como fuente de la señal",
  },
  contact: {
    kicker: "Contacto",
    line1: "¿Tienes un problema",
    line2: "complejo que resolver?",
    sub: "Construyamos algo con sentido.",
    email: "Correo",
    copy: "Copiar",
    copied: "Copiado",
    phone: "Teléfono",
    location: "Ubicación",
    country: "Barcelona, España",
    place: profile.location,
    linkedin: "LinkedIn",
    github: "GitHub",
    profile: "Perfil",
    empty: "—",
  },
  footer: "Full stack / Shopify POS",
  work: {
    index: "Índice",
    plate: "Lámina",
    conceptual: "Demostración conceptual",
    category: "Categoría",
    reserves: "Lo que reserva esta lámina",
    stack: "Stack",
    disclaimer:
      "Esta página no lleva cliente, cifra ni resultado. Es un hueco del portafolio — un dibujo del trabajo, listo para cambiarse por un caso real.",
    all: "← Todas las láminas",
    next: "Siguiente lámina",
    nav: "Proyecto",
  },
  notFound: {
    kicker: "404 / Fuera del mapa",
    title: "Esta ruta no existe.",
    back: "Volver al inicio →",
  },
  error: {
    kicker: "Error",
    title: "Esta vista no ha cargado.",
    retry: "Reintentar",
  },
  loading: "Abriendo lámina",
  skip: "Saltar al contenido",
}

const dictionaries: Record<Locale, Copy> = { en, es }

export function getCopy(locale: Locale) {
  return dictionaries[locale]
}

export function getProject(locale: Locale, slug: string) {
  return getCopy(locale).projects.find((project) => project.slug === slug)
}
