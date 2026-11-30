import { HeroScene } from "@/components/hero-scene"
import { getCopy } from "@/lib/copy"
import type { Locale } from "@/lib/locale"

export function Hero({ locale }: { locale: Locale }) {
  const copy = getCopy(locale)
  const meta = [
    { label: copy.hero.locationLabel, value: copy.hero.location, live: false },
    { label: copy.hero.availableLabel, value: copy.hero.availability, live: true },
    { label: copy.hero.buildingLabel, value: copy.hero.building, live: false },
  ]
  return (
    <section
      id="top"
      data-header="paper"
      className="relative overflow-hidden bg-ink text-paper"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
        <div className="absolute top-0 left-1/2 h-full w-px bg-paper/10" />
        <div className="absolute top-[18%] left-0 h-px w-full bg-paper/10" />
      </div>

      <div className="relative h-[34svh] w-full md:absolute md:inset-y-16 md:right-0 md:h-auto md:w-[54%]">
        <HeroScene />
      </div>

      <div className="gutter relative z-10 flex flex-col pt-8 pb-8 md:min-h-[100svh] md:pt-28">
        <p className="rise rise-3 font-mono text-[11px] tracking-[0.22em] text-metal uppercase">
          <span className="text-acid">01</span>
          <span className="mx-3 opacity-40">/</span>
          {copy.hero.kicker}
        </p>

        <h1 className="mt-6 font-display text-[clamp(4.2rem,16vw,14.5rem)] leading-[0.8] font-extrabold tracking-[-0.03em] uppercase md:mt-auto">
          <span className="block overflow-hidden pb-[0.04em]">
            <span className="rise rise-1 block">Raúl</span>
          </span>
          <span className="block overflow-hidden pb-[0.04em] md:pl-[7vw]">
            <span className="rise rise-2 stroke-paper block">Rivera</span>
          </span>
        </h1>

        <div className="mt-8 grid gap-8 border-t border-paper/20 pt-6 md:grid-cols-12 md:items-end">
          <p className="rise rise-4 font-display text-[clamp(1.45rem,2.5vw,2.15rem)] leading-[0.92] font-bold tracking-[-0.03em] uppercase md:col-span-6">
            {copy.hero.roleA}
            <span className="mt-1 block">{copy.hero.roleB}</span>
          </p>
          <p className="rise rise-5 max-w-[36ch] text-[0.98rem] leading-relaxed font-light text-paper/80 md:col-span-4 md:col-start-9">
            {copy.hero.statement}
          </p>
        </div>

        <dl className="rise rise-6 mt-8 grid grid-cols-1 gap-6 border-t border-paper/20 pt-5 sm:grid-cols-3">
          {meta.map((item) => (
            <div key={item.label}>
              <dt className="font-mono text-[10px] tracking-[0.2em] text-metal uppercase">
                {item.live ? (
                  <span className="status-led mr-2 inline-block h-1.5 w-1.5 bg-acid align-middle" />
                ) : null}
                {item.label}
              </dt>
              <dd className="mt-2 font-display text-xl tracking-[-0.03em] uppercase">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
