"use client"

import { ReactLenis, useLenis } from "lenis/react"
import { useEffect, type ReactNode } from "react"
import "lenis/dist/lenis.css"
import { getGsap } from "@/lib/gsap"
import { sceneMotion } from "@/lib/scene-motion"

const options = {
  autoRaf: true,
  lerp: 0.085,
  anchors: true as const,
  stopInertiaOnNavigate: true,
  allowNestedScroll: true as const,
}

function ScrollBridge() {
  const { ScrollTrigger } = getGsap()

  useLenis((instance) => {
    sceneMotion.scroll = instance.scroll
    ScrollTrigger.update()
  })

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener("load", refresh)
    const fonts = document.fonts?.ready.then(refresh)
    return () => {
      window.removeEventListener("load", refresh)
      void fonts
    }
  }, [ScrollTrigger])

  return null
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={options}>
      <ScrollBridge />
      {children}
    </ReactLenis>
  )
}
