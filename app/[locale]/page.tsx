import { Suspense } from "react"
import { notFound } from "next/navigation"
import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Experience } from "@/components/experience"
import { Expertise } from "@/components/expertise"
import { Hero } from "@/components/hero"
import { Lab } from "@/components/lab"
import { Projects } from "@/components/projects"
import { isLocale } from "@/lib/locale"

export const instant = false

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <Suspense fallback={<main id="content" className="min-h-svh bg-ink" />}>
      <Home params={params} />
    </Suspense>
  )
}

async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  return (
    <main id="content">
      <Hero locale={locale} />
      <About locale={locale} />
      <Expertise locale={locale} />
      <Experience locale={locale} />
      <Projects locale={locale} />
      <Lab locale={locale} />
      <Contact locale={locale} />
    </main>
  )
}
