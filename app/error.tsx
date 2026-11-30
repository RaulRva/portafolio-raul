"use client"

import { useEffect, useState } from "react"
import { getCopy } from "@/lib/copy"
import { localeFromPathname, type Locale } from "@/lib/locale"

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const [locale, setLocale] = useState<Locale>("en")

  useEffect(() => {
    setLocale(localeFromPathname(window.location.pathname))
  }, [])

  const copy = getCopy(locale).error
  return (
    <main id="content" data-header="paper" className="gutter grid min-h-[100svh] content-end bg-ink pt-32 pb-20 text-paper">
      <p className="font-mono text-[11px] tracking-[0.22em] text-acid uppercase">{copy.kicker}</p>
      <h1 className="mt-4 max-w-[12ch] font-display text-[clamp(3.4rem,8vw,6.5rem)] leading-[0.84] font-extrabold tracking-[-0.04em] uppercase">
        {copy.title}
      </h1>
      <button
        type="button"
        onClick={reset}
        className="mt-10 w-fit border border-acid px-5 py-3 font-mono text-[11px] tracking-[0.18em] text-acid uppercase"
      >
        {copy.retry}
      </button>
    </main>
  )
}
