import Image from "next/image"
import { portraitSrc } from "@/lib/content"
import { getCopy } from "@/lib/copy"
import type { Locale } from "@/lib/locale"

function Marks() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-3 text-ink/45">
      <span className="absolute top-0 left-0 h-3.5 w-3.5 border-t border-l border-current" />
      <span className="absolute top-0 right-0 h-3.5 w-3.5 border-t border-r border-current" />
      <span className="absolute bottom-0 left-0 h-3.5 w-3.5 border-b border-l border-current" />
      <span className="absolute right-0 bottom-0 h-3.5 w-3.5 border-r border-b border-current" />
    </div>
  )
}

export function Portrait({ locale }: { locale: Locale }) {
  const copy = getCopy(locale).about
  return (
    <figure>
      <div className="relative aspect-square overflow-hidden bg-paper">
        {portraitSrc ? (
          <Image
            src={portraitSrc}
            alt={copy.portraitAlt}
            fill
            sizes="(min-width: 1024px) 32vw, 90vw"
            className="origin-center scale-110 object-cover [clip-path:circle(50%)]"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center">
            <span className="stroke-ink font-display text-[7.5rem] leading-none font-extrabold md:text-[8.5rem]">
              RR
            </span>
          </div>
        )}
        <Marks />
      </div>
      <figcaption className="mt-3 flex items-baseline justify-between gap-4 font-mono text-[10px] tracking-[0.18em] text-ink/55 uppercase">
        <span>Fig. 01</span>
        <span>{portraitSrc ? copy.portraitName : copy.portraitCaption}</span>
      </figcaption>
    </figure>
  )
}
