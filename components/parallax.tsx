"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { getGsap } from "@/lib/gsap"

export function Parallax({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const { gsap } = getGsap()
    const context = gsap.context(() => {
      gsap.to(node, {
        y: -36,
        ease: "none",
        scrollTrigger: {
          trigger: node,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      })
    }, node)

    return () => context.revert()
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
