/**
 * Portfolio content.
 *
 * Replace demonstration projects in `projects` when real work is ready.
 * Set `portraitSrc` to "/portrait.jpg" after adding a photograph to /public.
 * Paste full https URLs into `contact.linkedin` and `contact.github`, or leave them empty.
 */

export const profile = {
  name: "Raúl Rivera",
  role: "Full Stack Developer & Shopify POS Specialist",
  location: "Badalona, Barcelona",
  countryLine: "Barcelona, Spain",
  coordinates: "41.45°N / 2.25°E",
  statement:
    "I build digital products, connect complex systems and turn technical challenges into scalable solutions.",
  availability: "Yes",
  building: "Shopify POS & integrations",
} as const

export const about = [
  "I design and build web applications, APIs and the links between them. The problems I like sit in the middle: a storefront, a back office and a cloud service that have to behave as one product.",
  "At Jungle Rocket I build Shopify storefronts and applications, and I connect them to ERP and CRM systems through REST, GraphQL and AWS — Lambda, DynamoDB and SQS.",
  "The same work now reaches the shop floor. I install and configure Shopify POS hardware, and I develop the extensions and retail integrations a physical store needs.",
  "I care about the boundary as much as the feature: what should be synchronous, what belongs in a queue, and which decision will still hold a year from now.",
] as const

export const qualities = [
  "Full stack development",
  "Architecture and technical decisions",
  "System and API integrations",
  "Problem solving",
  "Project management",
  "Technological adaptability",
  "Teamwork",
] as const

export const languages = [
  { code: "ES", name: "Spanish", level: "Native" },
  { code: "CA", name: "Catalan", level: "Native" },
  { code: "EN", name: "English", level: "Intermediate" },
] as const

export const education = [
  {
    title: "Higher Degree in Web Application Development",
    place: "FP Llefià",
    years: "2022–2024",
  },
  {
    title: "Technological Baccalaureate",
    place: "Jesuitinas Badalona",
    years: "2020–2022",
  },
] as const

export type Expertise = {
  index: string
  title: string
  summary: string
  tools: string[]
}

export const expertise: Expertise[] = [
  {
    index: "01",
    title: "Frontend engineering",
    summary:
      "Interfaces for commerce. React, Next.js and TypeScript, kept clear when the system behind them is not.",
    tools: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3"],
  },
  {
    index: "02",
    title: "Backend development",
    summary:
      "Services in Node.js and Python. REST and GraphQL as the contract between products.",
    tools: ["Node.js", "Python", "REST APIs", "GraphQL"],
  },
  {
    index: "03",
    title: "System integrations",
    summary:
      "Shopify, ERP and CRM platforms made to agree — through APIs, webhooks and the queues between them.",
    tools: ["Shopify", "ERP", "CRM", "Webhooks", "API integrations"],
  },
  {
    index: "04",
    title: "Cloud & infrastructure",
    summary:
      "AWS Lambda, SQS and DynamoDB, with Docker where a container is the simpler boundary. CI/CD to ship it.",
    tools: ["AWS Lambda", "Amazon SQS", "DynamoDB", "AWS", "Docker", "CI/CD"],
  },
  {
    index: "05",
    title: "E-commerce & retail",
    summary:
      "Shopify and Shopify POS, from Liquid and custom apps to hardware on the shop floor.",
    tools: ["Shopify", "Shopify POS", "Liquid", "Custom apps", "Extensions"],
  },
]

export const stackLine = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Python",
  "REST",
  "GraphQL",
  "PostgreSQL",
  "DynamoDB",
  "Supabase",
  "AWS Lambda",
  "Amazon SQS",
  "Docker",
  "CI/CD",
  "Shopify",
  "Shopify POS",
  "Liquid",
  "Webhooks",
] as const

export type Role = {
  index: string
  dates: string
  title: string
  focus: string[]
}

export const company = {
  name: "Jungle Rocket",
  note: "Two current roles, held in parallel.",
} as const

export const roles: Role[] = [
  {
    index: "01",
    dates: "2023 — Present",
    title: "Full Stack Developer",
    focus: [
      "Frontend for e-commerce stores",
      "Public and private Shopify applications",
      "Integrations with external systems through APIs and AWS",
      "REST and GraphQL APIs",
      "Backend and server integrations",
    ],
  },
  {
    index: "02",
    dates: "2025 — Present",
    title: "Shopify POS Specialist",
    focus: [
      "Installation, configuration and integration of Shopify POS hardware",
      "Custom applications and extensions for Shopify POS",
      "Integrations and tailored solutions for retail environments",
    ],
  },
]

export type PlateId = "storefront" | "integration" | "retail"

export type Project = {
  slug: string
  index: string
  category: string
  title: string
  summary: string
  description: string
  focus: string[]
  stack: string[]
  plate: PlateId
}

export const projects: Project[] = [
  {
    slug: "ecommerce-shopify",
    index: "01",
    category: "E-commerce & Shopify",
    title: "E-commerce & Shopify Development",
    summary:
      "A plate reserved for storefront work: themes, shopping experiences and Shopify applications.",
    description:
      "This demonstration stands in for end-to-end commerce builds — the public interface, the Shopify application behind it, and a frontend that has to stay fast while it talks to the rest of the stack. No client is claimed here. The structure is ready for a real case study.",
    focus: [
      "Storefront experiences",
      "Public and private Shopify applications",
      "Theme and frontend engineering",
    ],
    stack: ["Shopify", "Liquid", "React", "Next.js", "TypeScript"],
    plate: "storefront",
  },
  {
    slug: "enterprise-integrations",
    index: "02",
    category: "System integrations",
    title: "Enterprise System Integrations",
    summary:
      "A plate reserved for the work of connecting Shopify with ERP and CRM systems.",
    description:
      "This demonstration describes the kind of integration I build: REST and GraphQL contracts, webhooks, and AWS services — Lambda, DynamoDB, SQS — carrying data between a store and the systems around it. Figures, clients and outcomes will be added with a real project.",
    focus: [
      "ERP and CRM connections",
      "REST and GraphQL contracts",
      "Queues, webhooks and serverless handlers",
    ],
    stack: ["Node.js", "Python", "AWS Lambda", "Amazon SQS", "DynamoDB", "GraphQL"],
    plate: "integration",
  },
  {
    slug: "shopify-pos-retail",
    index: "03",
    category: "Shopify POS & retail",
    title: "Shopify POS & Retail Solutions",
    summary:
      "A plate reserved for hardware, configuration and custom extensions on the shop floor.",
    description:
      "This demonstration is the retail counterpart of the same practice: Shopify POS hardware in a physical store, the configuration around it, and the extensions that connect the counter to the systems behind the shop. It will be replaced by a real engagement.",
    focus: [
      "POS hardware installation and configuration",
      "Custom POS extensions",
      "Retail system integrations",
    ],
    stack: ["Shopify POS", "Shopify", "Custom extensions", "APIs", "Retail hardware"],
    plate: "retail",
  },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export const contact = {
  email: "raulriveranava10@gmail.com",
  phoneDisplay: "+34 640 537 095",
  phoneHref: "tel:+34640537095",
  linkedin: "",
  github: "",
} as const

/** Public path of a portrait in /public, or null until the photograph exists. */
export const portraitSrc: string | null = null

export const nav = [
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "lab", label: "Lab" },
  { id: "contact", label: "Contact" },
] as const
