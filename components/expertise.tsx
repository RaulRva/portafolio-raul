import { SectionIndex } from "@/components/section-index"
import { getCopy } from "@/lib/copy"
import type { Locale } from "@/lib/locale"

export function Expertise({ locale }: { locale: Locale }) {
  const copy = getCopy(locale)
  return (
    <section id="expertise" data-header="paper" className="section-space bg-ink text-paper">
      <div className="gutter">
        <SectionIndex index="03" label={copy.expertise.kicker} surface="dark" />
        <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
          <h2 className="font-display text-[clamp(3.3rem,8vw,7.2rem)] leading-[0.82] font-extrabold tracking-[-0.04em] uppercase lg:col-span-8">
            {copy.expertise.line1}
            <span className="stroke-paper block">{copy.expertise.accent}</span>
          </h2>
          <p className="max-w-[34ch] text-sm leading-relaxed text-metal lg:col-span-4 lg:mb-3">
            {copy.expertise.lede}
          </p>
        </div>
      </div>

      <div className="gutter mt-14">
        <div className="relative">
          <div aria-hidden className="absolute top-0 bottom-0 left-0 w-px bg-paper/20" />
          <div aria-hidden className="spine-pulse absolute top-0 left-0 h-16 w-px bg-acid" />
          <div>
            {copy.expertise.areas.map((area, index) => (
              <article
                key={area.index}
                className={`group relative grid grid-cols-1 gap-4 border-t border-paper/15 py-8 md:grid-cols-12 md:gap-6 ${
                  index % 2 === 1 ? "pl-10 md:pl-28" : "pl-10"
                } ${index === copy.expertise.areas.length - 1 ? "border-b" : ""}`}
              >
                <span
                  aria-hidden
                  className="absolute top-12 left-[-4px] h-[9px] w-[9px] border border-paper bg-ink transition-colors duration-300 group-hover:border-acid group-hover:bg-acid"
                />
                <p className="font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-none font-bold text-metal transition-colors duration-300 group-hover:text-acid md:col-span-2">
                  {area.index}
                </p>
                <div className="md:col-span-4">
                  <h3 className="font-display text-[clamp(1.7rem,3vw,2.7rem)] leading-[0.9] font-bold tracking-[-0.03em] uppercase">
                    {area.title}
                  </h3>
                  <span className="mt-4 block h-px origin-left scale-x-0 bg-acid transition-transform duration-500 ease-out group-hover:scale-x-100" />
                </div>
                <div className="md:col-span-6">
                  <p className="max-w-[46ch] text-sm leading-relaxed text-paper/75">{area.summary}</p>
                  <p className="mt-4 font-mono text-[11px] tracking-[0.14em] text-metal uppercase">
                    {area.tools.join("  ·  ")}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className="gutter mt-10">
        <p className="border-t border-paper/15 pt-5 font-mono text-[11px] leading-loose tracking-[0.14em] text-metal uppercase">
          {copy.stack.join("  ·  ")}
        </p>
      </div>
    </section>
  )
}
