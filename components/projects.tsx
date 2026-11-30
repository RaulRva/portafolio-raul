import Link from "next/link"
import { ProjectPlate } from "@/components/plates"
import { SectionIndex } from "@/components/section-index"
import { getCopy } from "@/lib/copy"
import type { Locale } from "@/lib/locale"

export function Projects({ locale }: { locale: Locale }) {
  const copy = getCopy(locale)
  return (
    <section id="work" data-header="paper" className="section-space bg-ink text-paper">
      <div className="gutter grid items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <SectionIndex index="05" label={copy.projectsIntro.kicker} surface="dark" />
          <h2 className="mt-6 font-display text-[clamp(3.4rem,8.5vw,7.6rem)] leading-[0.82] font-extrabold tracking-[-0.04em] uppercase">
            {copy.projectsIntro.line1}
            <span className="stroke-paper block">{copy.projectsIntro.accent}</span>
          </h2>
        </div>
        <p className="max-w-[36ch] text-sm leading-relaxed text-metal lg:col-span-4 lg:mb-3">
          {copy.projectsIntro.lede}
        </p>
      </div>

      <div className="mt-16 border-t border-paper/15">
        {copy.projects.map((project, index) => {
          const flip = index % 2 === 1
          return (
            <article
              key={project.slug}
              className="plate-link group relative border-b border-paper/15 md:grid md:min-h-[78vh] md:grid-cols-12"
            >
              <div className={`bg-ink-2 md:col-span-7 ${flip ? "md:order-2" : ""}`}>
                <div className="plate-shift h-full min-h-[62vw] p-6 md:min-h-full md:p-10">
                  <ProjectPlate
                    id={project.plate}
                    labels={{ ...copy.plates[project.plate], mark: copy.plateMark }}
                    className="h-full"
                  />
                </div>
              </div>
              <div className="flex flex-col justify-between gap-10 px-[clamp(1.25rem,4vw,4.5rem)] py-10 md:col-span-5 md:py-14">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.2em] text-metal uppercase">
                    <span className="text-acid">{project.index}</span>
                    <span className="mx-3 opacity-40">/</span>
                    {project.category}
                  </p>
                  <h3 className="mt-5 font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.9] font-bold tracking-[-0.03em] uppercase">
                    <Link
                      href={`/${locale}/work/${project.slug}`}
                      className="after:absolute after:inset-0 focus-visible:outline-none"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-5 max-w-[38ch] text-sm leading-relaxed text-paper/75">{project.summary}</p>
                </div>
                <div className="flex items-end justify-between gap-6">
                  <p className="font-mono text-[11px] leading-relaxed tracking-[0.14em] text-metal uppercase">
                    {project.stack.join("  ·  ")}
                  </p>
                  <p className="shrink-0 font-mono text-[11px] tracking-[0.18em] text-acid uppercase">
                    {copy.projectsIntro.open}
                    <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </p>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
