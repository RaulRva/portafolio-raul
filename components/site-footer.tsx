"use client"

import { usePathname } from "next/navigation"
import { profile } from "@/lib/content"
import { getCopy } from "@/lib/copy"
import { localeFromPathname } from "@/lib/locale"

export function SiteFooter() {
  const locale = localeFromPathname(usePathname())
  const copy = getCopy(locale)
  return (
    <footer data-header="paper" className="gutter flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 bg-ink py-6 text-paper">
      <p className="font-mono text-[10px] tracking-[0.18em] uppercase">{profile.name}</p>
      <p className="font-mono text-[10px] tracking-[0.18em] text-metal uppercase">{profile.location}</p>
      <p className="font-mono text-[10px] tracking-[0.18em] text-metal uppercase">{copy.footer}</p>
    </footer>
  )
}
