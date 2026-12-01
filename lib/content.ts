/**
 * Portfolio content.
 *
 * Replace demonstration projects in `projects` when real work is ready.
 * Set `portraitSrc` to "/portrait.jpg" after adding a photograph to /public.
 * `contact.linkedin` is the public profile URL. The visible name is `contact.linkedinName`.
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
      "Shopify themes and storefronts in Liquid, React and TypeScript",
      "Public and private apps on the Admin API, with webhooks",
      "Orders, products, stock, customers and tracking URLs synced to the ERP over REST, GraphQL and queues on Lambda and SQS",
      "Checkout UI extensions, Cart Transform and Shopify Functions",
    ],
  },
  {
    index: "02",
    dates: "2025 — Present",
    title: "Shopify POS Specialist",
    focus: [
      "Installation and configuration of Shopify POS hardware",
      "POS UI extensions: checkout screen, receipts and gift cards",
      "Paytef card terminals against POS, and the Tax Free app migrated to Polaris",
    ],
  },
]

export type Storefront = {
  name: string
  host: string
  href: string
  shot: string
}

export const storefronts: Storefront[] = [
  { name: "GIGI Studios", host: "gigistudios.com", href: "https://gigistudios.com", shot: "/clients/gigi.png" },
  { name: "ATLANT", host: "atlanteyewear.com", href: "https://atlanteyewear.com", shot: "/clients/atlant.png" },
  { name: "Cold Culture", host: "coldcultureworldwide.com", href: "https://coldcultureworldwide.com", shot: "/clients/cold-culture.png" },
  { name: "Simorra", host: "simorra.com", href: "https://simorra.com", shot: "/clients/simorra.png" },
  { name: "HOKO", host: "hokosport.com", href: "https://hokosport.com", shot: "/clients/hoko.png" },
  { name: "Hannun", host: "hannun.com", href: "https://hannun.com", shot: "/clients/hannun.png" },
  { name: "NOIRFONCE", host: "noirfonce.eu", href: "https://noirfonce.eu", shot: "/clients/noirfonce.png" },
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
    category: "Frontend",
    title: "Shopify storefronts",
    summary:
      "Frontend on seven Shopify shops: GIGI Studios, ATLANT, Cold Culture, Simorra, HOKO, Hannun and NOIRFONCE.",
    description:
      "The public shop, in Liquid, React and TypeScript. Seven brands, one job: the storefront has to stay fast while it talks to checkout, the apps and the systems behind the theme.",
    focus: [
      "Liquid themes and storefront UI",
      "React and TypeScript on the storefront",
      "GIGI Studios, ATLANT, Cold Culture, Simorra, HOKO, Hannun, NOIRFONCE",
    ],
    stack: ["Shopify", "Liquid", "React", "TypeScript"],
    plate: "storefront",
  },
  {
    slug: "enterprise-integrations",
    index: "02",
    category: "System integrations",
    title: "ERP sync",
    summary:
      "One contract — orders, products, stock, customers and tracking URLs — against SAP, Business Central, Holded and AS/400.",
    description:
      "Shopify does not keep the books. Orders, products, stock, customers and the tracking URL move to SAP, Microsoft Dynamics 365 Business Central, Holded and AS/400 over REST, GraphQL, webhooks and queues on Lambda and SQS. Same payload, four systems.",
    focus: [
      "Orders, products, stock, customers and tracking URLs",
      "SAP, Business Central, Holded and AS/400",
      "REST, GraphQL, webhooks, Lambda and SQS",
    ],
    stack: ["Node.js", "REST", "GraphQL", "Webhooks", "AWS Lambda", "Amazon SQS"],
    plate: "integration",
  },
  {
    slug: "shopify-pos-retail",
    index: "03",
    category: "Shopify POS",
    title: "Shop floor",
    summary:
      "POS hardware for SAIGU, Beatriz Furest, Polo Club and Maksu, plus the checkout screen, receipts, gift cards and Paytef.",
    description:
      "The counter is the other end of the same stack. Shopify POS hardware installed and brought online for SAIGU (Barcelona, Mallorca and Bilbao), Beatriz Furest, Polo Club and Maksu. On the software side: a POS UI extension for the checkout screen, receipt templates and gift cards, Paytef card terminals with launch still pending, and the Tax Free app migrated to Polaris.",
    focus: [
      "POS hardware at SAIGU, Beatriz Furest, Polo Club and Maksu",
      "Checkout screen, receipt templates and gift cards",
      "Paytef terminals, launch still pending",
      "Tax Free app migrated to Polaris",
    ],
    stack: ["Shopify POS", "POS UI extensions", "Paytef", "Polaris"],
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
  linkedin: "https://www.linkedin.com/in/raul-rivera-navarrete-0a8196269",
  linkedinName: "Raul Rivera Navarrete",
} as const

/** Public path of a portrait in /public, or null until the photograph exists. */
export const portraitSrc: string | null = "/portrait.jpg"

export const nav = [
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "lab", label: "Lab" },
  { id: "contact", label: "Contact" },
] as const
