"use client"

import { useEffect, useRef } from "react"
import { sceneMotion } from "@/lib/scene-motion"

export function PointerLayer() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    sceneMotion.reduced = reduced
    const enabled = fine && !reduced
    if (enabled) document.documentElement.classList.add("has-fine-cursor")

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let ringX = x
    let ringY = y
    let frame = 0
    let running = enabled
    let shown = false

    const onMove = (event: PointerEvent) => {
      x = event.clientX
      y = event.clientY
      sceneMotion.nx = (x / window.innerWidth) * 2 - 1
      sceneMotion.ny = (y / window.innerHeight) * 2 - 1
      const target = event.target
      const hot = target instanceof Element && Boolean(target.closest("a, button"))
      ring.current?.classList.toggle("is-hot", hot)
      if (!shown && dot.current && ring.current) {
        dot.current.style.opacity = "1"
        ring.current.style.opacity = "1"
        shown = true
      }
    }

    const loop = () => {
      if (!running) return
      ringX += (x - ringX) * 0.18
      ringY += (y - ringY) * 0.18
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      if (ring.current) ring.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      frame = requestAnimationFrame(loop)
    }

    const onVisibility = () => {
      if (document.hidden) {
        running = false
        cancelAnimationFrame(frame)
        return
      }
      if (enabled) {
        running = true
        frame = requestAnimationFrame(loop)
      }
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("visibilitychange", onVisibility)
    if (enabled) frame = requestAnimationFrame(loop)

    return () => {
      document.documentElement.classList.remove("has-fine-cursor")
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("visibilitychange", onVisibility)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden />
      <div ref={dot} className="cursor-dot" aria-hidden />
    </>
  )
}
