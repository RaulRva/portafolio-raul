import type { Metadata } from "next"
import { Suspense, type ReactNode } from "react"
import { DocumentLang } from "@/components/document-lang"
import { contact, profile } from "@/lib/content"
import { getCopy } from "@/lib/copy"
import { isLocale, locales, type Locale } from "@/lib/locale"

type Props = {
  children: ReactNode
  params: Promise<{ locale: string }>
}

export const instant = false

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const copy = getCopy(locale)
  return {
    title: {
      default: copy.meta.title,
      template: "%s — Raúl Rivera",
    },
    description: copy.meta.description,
    openGraph: {
      title: copy.meta.title,
      description: copy.meta.description,
      type: "website",
      locale: locale === "es" ? "es_ES" : "en_US",
      siteName: profile.name,
    },
    twitter: {
      card: "summary_large_image",
      title: copy.meta.title,
      description: copy.meta.description,
    },
    alternates: {
      languages: {
        en: "/en",
        es: "/es",
      },
    },
  }
}

async function LocaleMeta({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) return null
  const copy = getCopy(locale)

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: copy.meta.jobTitle,
    email: `mailto:${contact.email}`,
    telephone: "+34640537095",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Badalona",
      addressRegion: "Barcelona",
      addressCountry: "ES",
    },
    knowsLanguage: ["es", "ca", "en"],
    knowsAbout: [
      "Shopify",
      "Shopify POS",
      "React",
      "TypeScript",
      "Node.js",
      "Python",
      "AWS Lambda",
      "Amazon SQS",
      "DynamoDB",
      "PostgreSQL",
      "Next.js",
      "Supabase",
    ],
    alumniOf: [
      { "@type": "EducationalOrganization", name: "FP Llefià" },
      { "@type": "EducationalOrganization", name: "Jesuitinas Badalona" },
    ],
    worksFor: { "@type": "Organization", name: "Jungle Rocket" },
    inLanguage: locale,
  }

  return (
    <>
      <DocumentLang locale={locale as Locale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  )
}

export default function LocaleLayout({ children, params }: Props) {
  return (
    <>
      <Suspense fallback={null}>
        <LocaleMeta params={params} />
      </Suspense>
      {children}
    </>
  )
}
