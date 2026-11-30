"use client"

import { usePathname } from "next/navigation"
import { getCopy } from "@/lib/copy"
import { localeFromPathname } from "@/lib/locale"

export function SkipLink() {
  const copy = getCopy(localeFromPathname(usePathname()))
  return (
    <a className="skip-link" href="#content">
      {copy.skip}
    </a>
  )
}
