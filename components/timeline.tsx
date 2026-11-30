"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { getGsap } from "@/lib/gsap"

export function Timeline({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const line = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const scope = root.current
    const rule = line.current
    if (!scope || !rule) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const { gsap } = getGsap()
    const context = gsap.context(() => {
      gsap.from(rule, {
        scaleY: 0,
        transformOrigin: "top center",
        ease: "none",
        scrollTrigger: {
          trigger: scope,
          start: "top 75%",
          end: "bottom 70%",
          scrub: 0.65,
        },
      })
    }, scope)

    return () => context.revert()
  }, [])

  return (
    <div ref={root} className="relative">
      <span aria-hidden className="absolute top-0 bottom-0 left-0 w-px bg-ink/15" />
      <span ref={line} aria-hidden className="absolute top-0 bottom-0 left-0 w-px origin-top bg-acid" />
      <div className="pl-6 md:pl-12">{children}</div>
    </div>
  )
}
