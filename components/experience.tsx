import { SectionIndex } from "@/components/section-index"
import { Storefronts } from "@/components/storefronts"
import { Timeline } from "@/components/timeline"
import { getCopy } from "@/lib/copy"
import type { Locale } from "@/lib/locale"

export function Experience({ locale }: { locale: Locale }) {
  const copy = getCopy(locale).experience
  return (
    <section id="experience" data-header="ink" className="section-space gutter bg-paper text-ink">
      <SectionIndex index="04" label={copy.kicker} surface="light" />
      <div className="mt-6 grid items-end gap-6 lg:grid-cols-12">
        <h2 className="font-display text-[clamp(3.6rem,10vw,8.5rem)] leading-[0.8] font-extrabold tracking-[-0.045em] uppercase lg:col-span-8">
          Jungle
          <span className="block md:pl-[10vw]">Rocket</span>
        </h2>
        <p className="max-w-[28ch] font-mono text-[11px] tracking-[0.16em] text-ink/55 uppercase lg:col-span-4 lg:mb-3">
          {copy.note}
        </p>
      </div>

      <div className="mt-16">
        <Timeline>
          {copy.roles.map((role) => (
            <article key={role.title} className="grid gap-6 border-b border-ink/15 py-12 md:grid-cols-12">
              <div className="md:col-span-4">
                <p className="font-mono text-[11px] tracking-[0.18em] text-ink/50 uppercase">
                  {role.index} / {role.dates}
                </p>
                <h3 className="mt-3 font-display text-[clamp(2rem,4vw,3.4rem)] leading-[0.9] font-bold tracking-[-0.03em] uppercase">
                  {role.title}
                </h3>
                <p className="mt-3 font-mono text-[11px] tracking-[0.16em] uppercase">{copy.company}</p>
              </div>
              <ul className="md:col-span-7 md:col-start-6">
                {role.focus.map((item) => (
                  <li key={item} className="grid grid-cols-[1rem_1fr] gap-3 border-t border-ink/10 py-3 text-[0.98rem] leading-relaxed first:border-t-0">
                    <span aria-hidden className="mt-[0.7rem] h-px w-3 bg-ink" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </Timeline>
      </div>

      <div className="mt-8 border-t border-ink/15">
        {copy.groups.map((group) => (
          <article key={group.index} className="border-b border-ink/15 py-16">
            <div className="grid items-end gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] tracking-[0.18em] text-ink/50 uppercase">
                  <span className="text-ink">{group.index}</span>
                  <span className="mx-3 opacity-40" aria-hidden>
                    /
                  </span>
                  {copy.scope}
                </p>
                <h3 className="mt-3 max-w-[12ch] font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.84] font-extrabold tracking-[-0.04em] uppercase">
                  {group.title}
                </h3>
              </div>
              <p className="max-w-[32ch] text-sm leading-relaxed text-ink/70 lg:col-span-4 lg:col-start-9 lg:mb-2">
                {group.note}
              </p>
            </div>

            {group.sites.length > 0 ? (
              <div className="mt-12">
                <Storefronts
                  sites={group.sites}
                  label={group.title}
                  openLabel={copy.openSite}
                  capture={copy.capture}
                  more={copy.moreStores}
                />
              </div>
            ) : null}

            {group.items.length > 0 ? (
              <ul className="mt-12">
                {group.items.map((item) => (
                  <li key={item.system} className="grid gap-2 border-t border-ink/15 py-5 md:grid-cols-12 md:gap-8">
                    <p className="font-display text-[clamp(1.25rem,2vw,1.7rem)] leading-[0.95] font-bold tracking-[-0.03em] uppercase md:col-span-5">
                      {item.system}
                    </p>
                    <p className="text-sm leading-relaxed text-ink/75 md:col-span-7 md:pt-1">{item.detail}</p>
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  )
}
