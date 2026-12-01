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
  storefronts,
  type PlateId,
  type Project,
  type Storefront,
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
    scope: string
    openSite: string
    capture: string
    groups: {
      index: string
      title: string
      note: string
      sites: Storefront[]
      items: { system: string; detail: string }[]
    }[]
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
    scope: "Scope",
    openSite: "Open site",
    capture: "Homepage capture. The shop does not allow an embedded frame.",
    groups: [
      {
        index: "01",
        title: "Frontend web",
        note: "Storefronts in Liquid, React and TypeScript.",
        sites: storefronts.map((site) => ({ ...site })),
        items: [],
      },
      {
        index: "02",
        title: "Backend",
        note: "On the ERP, the same contract: orders, products, stock, customers and tracking URLs.",
        sites: [],
        items: [
          { system: "SAP", detail: "Orders, products, stock, customers and tracking URLs." },
          {
            system: "Microsoft Dynamics 365 Business Central",
            detail: "Orders, products, stock, customers and tracking URLs.",
          },
          { system: "B2B middleware", detail: "Orders and customer codes, synced with the B2B middleware." },
          { system: "Splio", detail: "Abandoned Shopify carts, sent to Splio." },
          { system: "Holded", detail: "Orders, products, stock, customers and tracking URLs." },
          { system: "ICP", detail: "Pickup points exposed in checkout." },
          { system: "AS/400", detail: "Orders, products, stock, customers and tracking URLs." },
        ],
      },
      {
        index: "03",
        title: "Apps / POS",
        note: "POS hardware, checkout-screen extensions and Shopify apps.",
        sites: [],
        items: [
          {
            system: "Hardware installation",
            detail:
              "Shopify POS hardware installed and brought online for SAIGU (Barcelona, Mallorca and Bilbao), Beatriz Furest, Polo Club and Maksu.",
          },
          {
            system: "Shopify POS",
            detail: "POS UI extension for the checkout screen, receipt templates and gift cards.",
          },
          {
            system: "Paytef + Shopify POS",
            detail: "Card-terminal integration with Shopify POS. Launch still pending.",
          },
          {
            system: "Tax Free app",
            detail: "App migrated to Polaris, then kept under maintenance.",
          },
          {
            system: "Checkout extensions",
            detail: "Checkout UI extensions: fields, messages and validation outside the theme.",
          },
          {
            system: "Cart transforms",
            detail: "Cart Transform API: bundles, line-item prices and grouping before payment.",
          },
          {
            system: "Shopify Functions",
            detail: "Discount, delivery customization and payment customization functions.",
          },
        ],
      },
    ],
  },
  projectsIntro: {
    kicker: "Selected work",
    line1: "Three",
    accent: "cases.",
    lede: "Storefronts, the ERP contract, and the shop floor. Each one opens as a case.",
    open: "Open",
  },
  projects: projects.map((project) => ({ ...project, focus: [...project.focus], stack: [...project.stack] })),
  plates: {
    storefront: { title: "Shopify storefronts", code: "CASE 01  /  STOREFRONT" },
    integration: { title: "ERP sync", code: "CASE 02  /  SIGNAL BUS" },
    retail: { title: "Shop floor", code: "CASE 03  /  COUNTER" },
  },
  plateMark: "CASE",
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
    plate: "Case",
    conceptual: "Case study",
    category: "Category",
    reserves: "Scope",
    stack: "Stack",
    disclaimer: "Delivered at Jungle Rocket. The drawing is the plate; the text is the engagement.",
    all: "← All cases",
    next: "Next case",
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
          "Temas y storefront en Liquid, React y TypeScript",
          "Apps públicas y privadas sobre la Admin API, con webhooks",
          "Pedidos, productos, stock, clientes y URL de seguimiento contra el ERP, por REST, GraphQL y colas en Lambda y SQS",
          "Checkout UI extensions, Cart Transform y Shopify Functions",
        ],
      },
      {
        index: "02",
        dates: "2025 — Actualidad",
        title: "Especialista en Shopify POS",
        focus: [
          "Instalación y configuración del hardware de Shopify POS",
          "Extensiones de POS: pantalla de caja, recibos y tarjetas regalo",
          "Datáfonos Paytef contra el POS, y la app Tax Free migrada a Polaris",
        ],
      },
    ],
    scope: "Ámbito",
    openSite: "Abrir sitio",
    capture: "Captura de la portada. La tienda no permite incrustar el sitio.",
    groups: [
      {
        index: "01",
        title: "Desarrollo web frontend",
        note: "Storefront en Liquid, React y TypeScript.",
        sites: storefronts.map((site) => ({ ...site })),
        items: [],
      },
      {
        index: "02",
        title: "Backend",
        note: "En el ERP, el mismo contrato: pedidos, productos, stock, clientes y URL de seguimiento.",
        sites: [],
        items: [
          { system: "SAP", detail: "Pedidos, productos, stock, clientes y URL de seguimiento." },
          {
            system: "Microsoft Dynamics 365 Business Central",
            detail: "Pedidos, productos, stock, clientes y URL de seguimiento.",
          },
          { system: "Middleware B2B", detail: "Pedidos y códigos de cliente, sincronizados con el middleware." },
          { system: "Splio", detail: "Carritos abandonados de Shopify, enviados a Splio." },
          { system: "Holded", detail: "Pedidos, productos, stock, clientes y URL de seguimiento." },
          { system: "ICP", detail: "Puntos de recogida expuestos en el checkout." },
          { system: "AS/400", detail: "Pedidos, productos, stock, clientes y URL de seguimiento." },
        ],
      },
      {
        index: "03",
        title: "Apps / POS",
        note: "Hardware de POS, extensiones de caja y apps de Shopify.",
        sites: [],
        items: [
          {
            system: "Montaje de hardware",
            detail:
              "Hardware de Shopify POS instalado y puesto en marcha en SAIGU (Barcelona, Mallorca y Bilbao), Beatriz Furest, Polo Club y Maksu.",
          },
          {
            system: "Shopify POS",
            detail: "Extensión de la pantalla de caja, plantillas de recibo y tarjetas regalo.",
          },
          {
            system: "Paytef + Shopify POS",
            detail: "Integración del datáfono con Shopify POS. Puesta en marcha pendiente.",
          },
          {
            system: "App Tax Free",
            detail: "Migración de la app a Polaris y mantenimiento.",
          },
          {
            system: "Extensiones de checkout",
            detail: "Checkout UI extensions: campos, mensajes y validaciones fuera del tema.",
          },
          {
            system: "Cart transforms",
            detail: "Cart Transform API: packs, precios de línea y agrupación antes del pago.",
          },
          {
            system: "Shopify Functions",
            detail: "Functions de descuento, delivery customization y payment customization.",
          },
        ],
      },
    ],
  },
  projectsIntro: {
    kicker: "Trabajo",
    line1: "Tres",
    accent: "casos.",
    lede: "Escaparates, el contrato con el ERP y la tienda física. Cada uno abre un caso.",
    open: "Abrir",
  },
  projects: [
    {
      slug: "ecommerce-shopify",
      index: "01",
      category: "Frontend",
      title: "Escaparates Shopify",
      summary:
        "Frontend en siete tiendas Shopify: GIGI Studios, ATLANT, Cold Culture, Simorra, HOKO, Hannun y NOIRFONCE.",
      description:
        "La tienda pública, en Liquid, React y TypeScript. Siete marcas, un trabajo: el storefront tiene que seguir rápido mientras habla con el checkout, las apps y los sistemas que hay detrás del tema.",
      focus: [
        "Temas Liquid y la UI del storefront",
        "React y TypeScript en el escaparate",
        "GIGI Studios, ATLANT, Cold Culture, Simorra, HOKO, Hannun, NOIRFONCE",
      ],
      stack: [...projects[0].stack],
      plate: "storefront",
    },
    {
      slug: "enterprise-integrations",
      index: "02",
      category: "Integraciones de sistemas",
      title: "Sincronización ERP",
      summary:
        "Un contrato — pedidos, productos, stock, clientes y URL de seguimiento — contra SAP, Business Central, Holded y AS/400.",
      description:
        "Shopify no lleva la contabilidad. Pedidos, productos, stock, clientes y la URL de seguimiento pasan a SAP, Microsoft Dynamics 365 Business Central, Holded y AS/400 por REST, GraphQL, webhooks y colas en Lambda y SQS. El mismo payload, cuatro sistemas.",
      focus: [
        "Pedidos, productos, stock, clientes y URL de seguimiento",
        "SAP, Business Central, Holded y AS/400",
        "REST, GraphQL, webhooks, Lambda y SQS",
      ],
      stack: [...projects[1].stack],
      plate: "integration",
    },
    {
      slug: "shopify-pos-retail",
      index: "03",
      category: "Shopify POS",
      title: "Tienda física",
      summary:
        "Hardware de POS para SAIGU, Beatriz Furest, Polo Club y Maksu, más la pantalla de caja, los recibos, las tarjetas regalo y Paytef.",
      description:
        "El mostrador es el otro extremo del mismo stack. Hardware de Shopify POS instalado y puesto en marcha en SAIGU (Barcelona, Mallorca y Bilbao), Beatriz Furest, Polo Club y Maksu. En software: una extensión de POS para la pantalla de caja, plantillas de recibo y tarjetas regalo, datáfonos Paytef con la puesta en marcha pendiente, y la app Tax Free migrada a Polaris.",
      focus: [
        "Hardware de POS en SAIGU, Beatriz Furest, Polo Club y Maksu",
        "Pantalla de caja, plantillas de recibo y tarjetas regalo",
        "Datáfonos Paytef, puesta en marcha pendiente",
        "App Tax Free migrada a Polaris",
      ],
      stack: [...projects[2].stack],
      plate: "retail",
    },
  ],
  plates: {
    storefront: { title: "Escaparates Shopify", code: "CASO 01  /  ESCAPARATE" },
    integration: { title: "Sincronización ERP", code: "CASO 02  /  BUS DE SEÑAL" },
    retail: { title: "Tienda física", code: "CASO 03  /  MOSTRADOR" },
  },
  plateMark: "CASO",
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
    plate: "Caso",
    conceptual: "Caso",
    category: "Categoría",
    reserves: "Alcance",
    stack: "Stack",
    disclaimer: "Hecho en Jungle Rocket. El dibujo es la lámina; el texto es el encargo.",
    all: "← Todos los casos",
    next: "Siguiente caso",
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
