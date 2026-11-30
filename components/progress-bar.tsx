"use client"

import { useLenis } from "lenis/react"
import { useRef } from "react"

export function ProgressBar() {
  const ref = useRef<HTMLDivElement>(null)

  useLenis((instance) => {
    if (ref.current) ref.current.style.transform = `scaleX(${instance.progress})`
  })

  return (
    <div
      ref={ref}
      aria-hidden
      className="fixed top-0 left-0 z-[60] h-px w-full origin-left scale-x-0 bg-acid"
    />
  )
}
