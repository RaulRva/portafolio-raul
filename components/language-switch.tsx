"use client"

import { usePathname, useRouter } from "next/navigation"
import { useEffect, useId, useRef, useState } from "react"
import { localeOptions, withLocale, type Locale } from "@/lib/locale"

export function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [box, setBox] = useState({ top: 0, right: 0 })
  const rootRef = useRef<HTMLDivElement>(null)
  const menuId = useId()
  const current = localeOptions.find((option) => option.id === locale) ?? localeOptions[0]

  function place() {
    const rect = rootRef.current?.getBoundingClientRect()
    if (!rect) return
    setBox({ top: rect.bottom + 10, right: Math.max(12, window.innerWidth - rect.right) })
  }

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    const id = window.setTimeout(() => {
      document.addEventListener("pointerdown", onPointer)
      window.addEventListener("keydown", onKey)
    }, 0)
    return () => {
      window.clearTimeout(id)
      document.removeEventListener("pointerdown", onPointer)
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase"
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="true"
        aria-label={label}
        onClick={() => {
          place()
          setOpen((value) => !value)
        }}
      >
        {current.short}
        <span
          aria-hidden
          className={`inline-block border-x-[4px] border-t-[5px] border-x-transparent border-t-current transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open ? (
        <ul
          id={menuId}
          className="fixed z-[80] min-w-44 border border-acid bg-ink text-paper"
          style={{ top: box.top, right: box.right }}
        >
          {localeOptions.map((option) => {
            const active = option.id === locale
            const href = withLocale(pathname, option.id)
            return (
              <li key={option.id}>
                <a
                  href={href}
                  hrefLang={option.id}
                  lang={option.id}
                  aria-current={active ? "true" : undefined}
                  className={`block px-4 py-3 font-mono text-[11px] tracking-[0.16em] uppercase hover:text-acid ${active ? "text-acid" : ""}`}
                  onClick={(event) => {
                    const hash = window.location.hash
                    if (!hash) return
                    event.preventDefault()
                    router.push(`${href}${hash}`)
                    setOpen(false)
                  }}
                >
                  {option.label}
                </a>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}
