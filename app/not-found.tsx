"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { getCopy } from "@/lib/copy"
import { localeFromPathname, type Locale } from "@/lib/locale"

export default function NotFound() {
  const [locale, setLocale] = useState<Locale>("en")

  useEffect(() => {
    setLocale(localeFromPathname(window.location.pathname))
  }, [])

  const copy = getCopy(locale).notFound
  return (
    <main id="content" data-header="paper" className="gutter grid min-h-[100svh] content-end bg-ink pt-32 pb-20 text-paper">
      <p className="font-mono text-[11px] tracking-[0.22em] text-acid uppercase">{copy.kicker}</p>
      <h1 className="mt-4 max-w-[12ch] font-display text-[clamp(4rem,12vw,9rem)] leading-[0.82] font-extrabold tracking-[-0.045em] uppercase">
        {copy.title}
      </h1>
      <Link href={`/${locale}`} className="mt-10 w-fit font-mono text-[11px] tracking-[0.2em] text-acid uppercase">
        {copy.back}
      </Link>
    </main>
  )
}
