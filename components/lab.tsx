"use client"

import { useEffect, useRef, useState } from "react"
import { SectionIndex } from "@/components/section-index"
import { getCopy } from "@/lib/copy"
import type { Locale } from "@/lib/locale"

type NodeId = "shopify" | "pos" | "api" | "erp" | "crm" | "lambda" | "sqs"

type FieldNode = {
  id: NodeId
  label: string
  x: number
  y: number
}

const NODES: FieldNode[] = [
  { id: "shopify", label: "Shopify", x: 0.16, y: 0.3 },
  { id: "pos", label: "POS", x: 0.2, y: 0.72 },
  { id: "api", label: "API", x: 0.48, y: 0.46 },
  { id: "erp", label: "ERP", x: 0.8, y: 0.24 },
  { id: "crm", label: "CRM", x: 0.82, y: 0.62 },
  { id: "lambda", label: "Lambda", x: 0.58, y: 0.78 },
  { id: "sqs", label: "SQS", x: 0.34, y: 0.16 },
]

const EDGES: [NodeId, NodeId][] = [
  ["shopify", "api"],
  ["pos", "api"],
  ["shopify", "pos"],
  ["api", "erp"],
  ["api", "crm"],
  ["api", "lambda"],
  ["lambda", "sqs"],
]

export function Lab({ locale }: { locale: Locale }) {
  const copy = getCopy(locale).lab
  const sourceRef = useRef(copy)
  sourceRef.current = copy
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const readoutRef = useRef<HTMLParagraphElement>(null)
  const pinned = useRef<NodeId | null>(null)
  const hovered = useRef<NodeId | null>(null)
  const pointer = useRef({ x: -999, y: -999, inside: false })
  const [pressed, setPressed] = useState<NodeId | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext("2d")
    if (!context) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const parent = canvas.parentElement
    if (!parent) return

    let frame = 0
    let running = false
    const positions = new Map<NodeId, { x: number; y: number }>()

    const resize = () => {
      const rect = parent.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      canvas.width = Math.max(1, rect.width * dpr)
      canvas.height = Math.max(1, rect.height * dpr)
      canvas.style.width = `${rect.width}px`
      canvas.style.height = `${rect.height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (reduced && running) draw(performance.now())
    }

    const draw = (now: number) => {
      if (!running) return
      const width = parent.clientWidth
      const height = parent.clientHeight
      context.clearRect(0, 0, width, height)

      context.strokeStyle = "rgba(231,225,214,0.06)"
      context.lineWidth = 1
      for (let x = 0; x <= width; x += 48) {
        context.beginPath()
        context.moveTo(x, 0)
        context.lineTo(x, height)
        context.stroke()
      }
      for (let y = 0; y <= height; y += 48) {
        context.beginPath()
        context.moveTo(0, y)
        context.lineTo(width, y)
        context.stroke()
      }

      positions.clear()
      for (const node of NODES) {
        positions.set(node.id, { x: node.x * width, y: node.y * height })
      }

      const seconds = now / 1000
      const cycle = NODES[Math.floor(seconds / 2.6) % NODES.length]
      const active = pinned.current ?? hovered.current ?? (pointer.current.inside ? null : cycle.id)

      const mono =
        getComputedStyle(document.documentElement).getPropertyValue("--font-mono-family").trim() ||
        "ui-monospace, monospace"

      for (const [from, to] of EDGES) {
        const a = positions.get(from)
        const b = positions.get(to)
        if (!a || !b) continue
        const hot = active === from || active === to
        context.strokeStyle = hot ? "rgba(214,255,58,0.9)" : "rgba(231,225,214,0.28)"
        context.lineWidth = hot ? 1.5 : 1
        context.beginPath()
        context.moveTo(a.x, a.y)
        context.lineTo(b.x, a.y)
        context.lineTo(b.x, b.y)
        context.stroke()

        if (hot && !reduced) {
          const phase = (seconds * 0.28) % 1
          const midX = a.x + (b.x - a.x) * Math.min(phase * 2, 1)
          const midY = phase < 0.5 ? a.y : a.y + (b.y - a.y) * ((phase - 0.5) * 2)
          context.fillStyle = "#d6ff3a"
          context.fillRect(midX - 3, midY - 3, 6, 6)
        }
      }

      for (const node of NODES) {
        const point = positions.get(node.id)
        if (!point) continue
        const hot = node.id === active
        context.strokeStyle = hot ? "#d6ff3a" : "#e7e1d6"
        context.lineWidth = 1
        context.strokeRect(point.x - 8, point.y - 8, 16, 16)
        if (hot) context.fillRect(point.x - 2.5, point.y - 2.5, 5, 5)
        context.fillStyle = hot ? "#d6ff3a" : "#a39e94"
        context.font = `500 11px ${mono}`
        context.textBaseline = "bottom"
        context.fillText(node.label.toUpperCase(), point.x + 14, point.y - 8)
      }

      if (pointer.current.inside) {
        context.strokeStyle = "rgba(214,255,58,0.8)"
        context.strokeRect(pointer.current.x - 4, pointer.current.y - 4, 8, 8)
      }

      if (readoutRef.current) {
        const label = NODES.find((node) => node.id === active)?.label
        readoutRef.current.textContent = label
          ? `${sourceRef.current.source}  ${label.toUpperCase()}`
          : sourceRef.current.idle
      }

      if (!reduced) frame = requestAnimationFrame(draw)
    }

    const hit = (x: number, y: number) => {
      let best: NodeId | null = null
      let bestDistance = 56
      for (const node of NODES) {
        const point = positions.get(node.id)
        if (!point) continue
        const distance = Math.hypot(point.x - x, point.y - y)
        if (distance < bestDistance) {
          best = node.id
          bestDistance = distance
        }
      }
      return best
    }

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      pointer.current = { x, y, inside: true }
      if (!pinned.current) hovered.current = hit(x, y)
    }

    const onLeave = () => {
      pointer.current.inside = false
      if (!pinned.current) hovered.current = null
    }

    const onDown = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const id = hit(event.clientX - rect.left, event.clientY - rect.top)
      if (!id) return
      const next = pinned.current === id ? null : id
      pinned.current = next
      hovered.current = next
      setPressed(next)
    }

    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting
      if (visible === running) return
      running = visible
      cancelAnimationFrame(frame)
      if (running) frame = requestAnimationFrame(draw)
    })

    resize()
    observer.observe(parent)
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(parent)
    canvas.addEventListener("pointermove", onPointer)
    canvas.addEventListener("pointerdown", onDown)
    canvas.addEventListener("pointerleave", onLeave)
    if (reduced) draw(0)

    return () => {
      running = false
      cancelAnimationFrame(frame)
      observer.disconnect()
      resizeObserver.disconnect()
      canvas.removeEventListener("pointermove", onPointer)
      canvas.removeEventListener("pointerdown", onDown)
      canvas.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return (
    <section id="lab" data-header="paper" className="section-space gutter bg-ink text-paper">
      <div className="grid items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <SectionIndex index="06" label={copy.kicker} surface="dark" />
          <h2 className="mt-6 font-display text-[clamp(3.4rem,8vw,7.2rem)] leading-[0.82] font-extrabold tracking-[-0.04em] uppercase">
            {copy.line1}
            <span className="stroke-paper block">{copy.accent}</span>
          </h2>
        </div>
        <p className="max-w-[38ch] text-sm leading-relaxed text-metal lg:col-span-4 lg:mb-3">
          {copy.lede}
        </p>
      </div>

      <div className="relative mt-12 h-[72vh] min-h-[440px] border border-paper/20">
        <canvas
          ref={canvasRef}
          className="h-full w-full touch-none"
          aria-label={copy.diagram}
        />
        <p
          ref={readoutRef}
          className="pointer-events-none absolute bottom-4 left-4 font-mono text-[11px] tracking-[0.2em] text-acid"
        >
          {copy.idle}
        </p>
        <p className="pointer-events-none absolute top-4 right-4 font-mono text-[10px] tracking-[0.18em] text-metal uppercase">
          {copy.routes}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label={copy.hold}>
        {NODES.map((node) => {
          const on = pressed === node.id
          return (
            <button
              key={node.id}
              type="button"
              aria-pressed={on}
              onClick={() => {
                const next = pinned.current === node.id ? null : node.id
                pinned.current = next
                hovered.current = next
                setPressed(next)
              }}
              className={`border px-3 py-2 font-mono text-[11px] tracking-[0.16em] uppercase ${
                on ? "border-acid bg-acid text-ink" : "border-paper/25 text-paper"
              }`}
            >
              {node.label}
            </button>
          )
        })}
      </div>
    </section>
  )
}
