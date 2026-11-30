import { Parallax } from "@/components/parallax"
import { Portrait } from "@/components/portrait"
import { Reveal } from "@/components/reveal"
import { SectionIndex } from "@/components/section-index"
import { getCopy } from "@/lib/copy"
import type { Locale } from "@/lib/locale"

export function About({ locale }: { locale: Locale }) {
  const copy = getCopy(locale).about
  return (
    <section id="about" data-header="ink" className="section-space gutter bg-paper text-ink">
      <div className="grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <SectionIndex index="02" label={copy.kicker} surface="light" />
          <h2 className="mt-6 font-display text-[clamp(3.4rem,8.4vw,7.6rem)] leading-[0.82] font-extrabold tracking-[-0.04em] uppercase">
            <span className="block">{copy.line1}</span>
            <span className="mt-1 block md:pl-[8vw]">
              {copy.lead} <span className="stroke-ink">{copy.accent}</span>
            </span>
          </h2>
        </div>
        <div className="lg:col-span-4 lg:row-span-2 lg:pt-10">
          <Parallax>
            <Portrait locale={locale} />
          </Parallax>
        </div>
        <div className="max-w-[46ch] lg:col-span-6 lg:-mt-4">
          {copy.paragraphs.map((paragraph, index) => (
            <Reveal key={paragraph.slice(0, 24)} delay={index * 0.04}>
              <p className="mb-5 text-[1.02rem] leading-[1.7] font-light">{paragraph}</p>
            </Reveal>
          ))}
          <p className="mt-8 font-mono text-[11px] tracking-[0.18em] text-ink/50 uppercase">
            {copy.role}
          </p>
        </div>
      </div>

      <dl className="mt-16 grid border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-4">
        <div className="border-b border-ink/15 py-6 lg:border-r lg:border-b-0 lg:pr-6">
          <dt className="font-mono text-[10px] tracking-[0.2em] text-ink/45 uppercase">{copy.based}</dt>
          <dd className="mt-3 font-display text-2xl leading-none tracking-[-0.03em] uppercase">
            {copy.location}
          </dd>
        </div>
        <div className="border-b border-ink/15 py-6 sm:pl-6 lg:border-r lg:border-b-0 lg:pr-6">
          <dt className="font-mono text-[10px] tracking-[0.2em] text-ink/45 uppercase">{copy.languagesLabel}</dt>
          <dd className="mt-3 space-y-1 text-sm leading-relaxed">
            {copy.languages.map((language) => (
              <p key={language.code}>
                <span className="mr-2 font-mono text-[10px] tracking-[0.14em]">{language.code}</span>
                {language.name}
                <span className="text-ink/50"> — {language.level}</span>
              </p>
            ))}
          </dd>
        </div>
        {copy.education.map((item, index) => (
          <div
            key={item.place}
            className={`py-6 ${index === 0 ? "sm:pl-6 lg:border-r lg:border-ink/15 lg:pr-6" : "lg:pl-6"}`}
          >
            <dt className="font-mono text-[10px] tracking-[0.2em] text-ink/45 uppercase">
              {index === 0 ? copy.studies : copy.earlier}
            </dt>
            <dd className="mt-3 font-display text-xl leading-[0.95] tracking-[-0.03em] uppercase">
              {item.title}
            </dd>
            <dd className="mt-2 font-mono text-[11px] tracking-[0.12em] text-ink/55 uppercase">
              {item.place} · {item.years}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 border-t border-ink/15 pt-6">
        <p className="font-mono text-[10px] tracking-[0.2em] text-ink/45 uppercase">{copy.capabilities}</p>
        <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
          {copy.qualities.map((quality, index) => (
            <li
              key={quality}
              className="flex gap-4 border-b border-ink/10 py-3 font-display text-lg tracking-[-0.03em] uppercase"
            >
              <span className="font-mono text-[11px] tracking-[0.14em] text-ink/40">
                {String(index + 1).padStart(2, "0")}
              </span>
              {quality}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
