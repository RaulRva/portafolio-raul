"use client"

import { useLenis } from "lenis/react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { LanguageSwitch } from "@/components/language-switch"
import { getCopy } from "@/lib/copy"
import { localeFromPathname } from "@/lib/locale"

export function SiteHeader() {
  const pathname = usePathname()
  const lenis = useLenis()
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [tone, setTone] = useState<"paper" | "ink">("paper")
  const [active, setActive] = useState("top")
  const buttonRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)
  const hasOpened = useRef(false)
  const locale = localeFromPathname(pathname)
  const copy = getCopy(locale)
  const home = pathname === `/${locale}` || pathname === `/${locale}/`

  useEffect(() => {
    const nodes = [...document.querySelectorAll<HTMLElement>("[data-header]")]
    if (!nodes.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (!visible) return
        const header = visible.target.getAttribute("data-header")
        if (header === "paper" || header === "ink") setTone(header)
        const id = visible.target.id
        if (id) setActive(id)
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: [0, 0.2, 0.5, 1] },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [pathname])

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)")
    const onChange = () => {
      if (media.matches) setOpen(false)
    }
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    if (!lenis) return
    if (open) {
      hasOpened.current = true
      lenis.stop()
      document.body.style.overflow = "hidden"
      firstLinkRef.current?.focus()
      return
    }
    if (hasOpened.current) {
      lenis.start()
      document.body.style.overflow = ""
      buttonRef.current?.focus()
    }
  }, [open, lenis])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const text = open || tone === "ink" ? "text-ink" : "text-paper"
  const hrefFor = (id: string) => (home ? `#${id}` : `/${locale}#${id}`)

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${text}`}>
        <div className="gutter flex h-20 items-center justify-between gap-6">
          <a href={home ? "#top" : `/${locale}`} className="font-display text-2xl leading-none font-bold tracking-[-0.04em]" aria-label={copy.header.home}>
            RR
          </a>
          <div className="flex items-center gap-5">
          <nav className="hidden items-center gap-5 lg:flex" aria-label={copy.header.sections}>
            {copy.nav.map((item) => (
              <a
                key={item.id}
                href={hrefFor(item.id)}
                aria-current={home && active === item.id ? "true" : undefined}
                className={`font-mono text-[11px] tracking-[0.16em] uppercase ${
                  item.id === "contact" && !open && tone === "paper" ? "text-acid" : ""
                }`}
              >
                <span
                  aria-hidden
                  className={`mr-2 inline-block h-1.5 w-1.5 align-middle ${
                    home && active === item.id ? "bg-acid" : "bg-transparent"
                  }`}
                />
                {item.label}
              </a>
            ))}
          </nav>
          <LanguageSwitch locale={locale} label={copy.header.language} />
          <button
            ref={buttonRef}
            type="button"
            className="font-mono text-[11px] tracking-[0.18em] uppercase lg:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? copy.header.close : copy.header.index}
          </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="site-menu"
            initial={reduce ? false : { y: "-100%" }}
            animate={{ y: 0 }}
            exit={reduce ? undefined : { y: "-100%" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto bg-paper text-ink"
          >
            <nav className="gutter flex min-h-full flex-col justify-end gap-2 pt-28 pb-12" aria-label={copy.header.sections}>
              {copy.nav.map((item, index) => (
                <a
                  key={item.id}
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={hrefFor(item.id)}
                  onClick={() => setOpen(false)}
                  className="font-display text-[clamp(2.8rem,12vw,5rem)] leading-[0.88] font-bold tracking-[-0.04em] uppercase"
                >
                  <span className="mr-4 font-mono text-sm tracking-[0.16em] text-ink/40">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </a>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
