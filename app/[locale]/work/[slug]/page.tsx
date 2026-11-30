import type { Metadata } from "next"
import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ProjectPlate } from "@/components/plates"
import { getCopy, getProject } from "@/lib/copy"
import { isLocale, locales, type Locale } from "@/lib/locale"
import { projects } from "@/lib/content"

type Props = {
  params: Promise<{ locale: string; slug: string }>
}

export const instant = false

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((project) => ({ locale, slug: project.slug })))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const project = getProject(locale, slug)
  if (!project) return {}
  const other: Locale = locale === "en" ? "es" : "en"
  return {
    title: project.title,
    description: project.summary,
    alternates: {
      languages: {
        en: `/en/work/${slug}`,
        es: `/es/work/${slug}`,
        [locale]: `/${locale}/work/${slug}`,
        [other]: `/${other}/work/${slug}`,
      },
    },
  }
}

export default function ProjectPage({ params }: Props) {
  return (
    <Suspense fallback={<main id="content" className="min-h-svh bg-ink" />}>
      <ProjectContent params={params} />
    </Suspense>
  )
}

async function ProjectContent({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const copy = getCopy(locale)
  const project = getProject(locale, slug)
  if (!project) notFound()

  const index = copy.projects.findIndex((item) => item.slug === project.slug)
  const next = copy.projects[(index + 1) % copy.projects.length]

  return (
    <main id="content" data-header="paper" className="bg-ink pt-28 text-paper">
      <header className="gutter pb-12">
        <p className="font-mono text-[11px] tracking-[0.2em] text-metal uppercase">
          <Link href={`/${locale}#work`} className="text-acid">
            {copy.work.index}
          </Link>
          <span className="mx-3 opacity-40">/</span>
          {copy.work.plate} {project.index}
          <span className="mx-3 opacity-40">/</span>
          {copy.work.conceptual}
        </p>
        <h1 className="mt-6 max-w-[14ch] font-display text-[clamp(3.2rem,8vw,7.4rem)] leading-[0.82] font-extrabold tracking-[-0.045em] uppercase">
          {project.title}
        </h1>
        <p className="mt-8 max-w-[46ch] text-base leading-relaxed font-light text-paper/80">
          {project.description}
        </p>
      </header>

      <div className="border-y border-paper/15 bg-ink-2">
        <div className="mx-auto max-w-[1100px] px-6 py-10 md:py-16">
          <ProjectPlate id={project.plate} labels={{ ...copy.plates[project.plate], mark: copy.plateMark }} />
        </div>
      </div>

      <section className="gutter grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-mono text-[10px] tracking-[0.2em] text-metal uppercase">{copy.work.category}</p>
          <p className="mt-3 font-display text-3xl tracking-[-0.03em] uppercase">{project.category}</p>
          <p className="mt-10 font-mono text-[10px] tracking-[0.2em] text-metal uppercase">{copy.work.reserves}</p>
          <ul className="mt-4">
            {project.focus.map((item) => (
              <li key={item} className="grid grid-cols-[1rem_1fr] gap-3 border-t border-paper/15 py-3 text-sm leading-relaxed">
                <span aria-hidden className="mt-2 h-px w-3 bg-acid" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <p className="font-mono text-[10px] tracking-[0.2em] text-metal uppercase">{copy.work.stack}</p>
          <p className="mt-4 font-mono text-sm leading-loose tracking-[0.12em] uppercase">
            {project.stack.join("  ·  ")}
          </p>
          <p className="mt-10 max-w-[42ch] text-sm leading-relaxed text-paper/75">{copy.work.disclaimer}</p>
        </div>
      </section>

      <nav className="gutter grid border-t border-paper/15 md:grid-cols-2" aria-label={copy.work.nav}>
        <Link href={`/${locale}#work`} className="border-b border-paper/15 py-10 font-mono text-[11px] tracking-[0.18em] uppercase md:border-r md:border-b-0">
          {copy.work.all}
        </Link>
        <Link href={`/${locale}/work/${next.slug}`} className="py-10 md:pl-10">
          <span className="font-mono text-[11px] tracking-[0.18em] text-metal uppercase">{copy.work.next}</span>
          <span className="mt-3 block font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-none font-bold tracking-[-0.03em] uppercase">
            {next.title}
          </span>
        </Link>
      </nav>
    </main>
  )
}
