"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { getGsap } from "@/lib/gsap"

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const { gsap } = getGsap()
    const context = gsap.context(() => {
      gsap.from(node, {
        y: 32,
        opacity: 0,
        duration: 1.05,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: node,
          start: "top 88%",
          once: true,
        },
      })
    }, node)

    return () => context.revert()
  }, [delay])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
