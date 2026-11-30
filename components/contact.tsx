"use client"

import { useEffect, useRef, useState } from "react"
import { contact } from "@/lib/content"
import { SectionIndex } from "@/components/section-index"
import { getCopy } from "@/lib/copy"
import type { Locale } from "@/lib/locale"

export function Contact({ locale }: { locale: Locale }) {
  const copy = getCopy(locale).contact
  const slots = [
    {
      label: copy.phone,
      value: contact.phoneDisplay,
      href: contact.phoneHref,
    },
    {
      label: copy.location,
      value: copy.country,
      href: "",
      detail: copy.place,
    },
    {
      label: copy.linkedin,
      value: contact.linkedin ? copy.profile : copy.empty,
      href: contact.linkedin,
    },
    {
      label: copy.github,
      value: contact.github ? copy.profile : copy.empty,
      href: contact.github,
    },
  ]
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const emailRef = useRef<HTMLAnchorElement>(null)
  const arrowRef = useRef<HTMLSpanElement>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    const canvas = canvasRef.current
    const email = emailRef.current
    if (!section || !canvas || !email) return
    const context = canvas.getContext("2d")
    if (!context) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    let frame = 0
    let running = false
    const pointer = { x: 0, y: 0, inside: false }
    let auto = 0

    const resize = () => {
      const rect = section.getBoundingClientRect()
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
      const width = section.clientWidth
      const height = section.clientHeight
      context.clearRect(0, 0, width, height)

      const sectionBox = section.getBoundingClientRect()
      const emailBox = email.getBoundingClientRect()
      const targetX = emailBox.left - sectionBox.left + emailBox.width * 0.12
      const targetY = emailBox.top - sectionBox.top + emailBox.height / 2

      let x = pointer.x
      let y = pointer.y
      if (!pointer.inside || !fine) {
        auto = reduced ? 0.35 : (now / 4000) % 1
        x = width * (0.12 + auto * 0.5)
        y = height * 0.22
      }

      context.strokeStyle = "rgba(14,14,12,0.45)"
      context.lineWidth = 1
      context.beginPath()
      context.moveTo(x, y)
      context.lineTo(targetX, y)
      context.lineTo(targetX, targetY)
      context.stroke()
      context.fillStyle = "#d6ff3a"
      context.fillRect(x - 4, y - 4, 8, 8)
      context.fillStyle = "#0e0e0c"
      context.fillRect(targetX - 3, targetY - 3, 6, 6)

      if (!reduced) frame = requestAnimationFrame(draw)
    }

    const onMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      pointer.inside = true
      const emailBox = email.getBoundingClientRect()
      const dx = event.clientX - (emailBox.left + emailBox.width / 2)
      const dy = event.clientY - (emailBox.top + emailBox.height / 2)
      const near = Math.hypot(dx, dy) < 280
      if (arrowRef.current && !reduced) {
        arrowRef.current.style.transform = near
          ? `translate3d(${dx * 0.04}px, ${dy * 0.06}px, 0)`
          : "translate3d(0,0,0)"
      }
    }

    const onLeave = () => {
      pointer.inside = false
      if (arrowRef.current) arrowRef.current.style.transform = "translate3d(0,0,0)"
    }

    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting
      if (visible === running) return
      running = visible
      cancelAnimationFrame(frame)
      if (running) frame = requestAnimationFrame(draw)
    })

    resize()
    observer.observe(section)
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(section)
    section.addEventListener("pointermove", onMove)
    section.addEventListener("pointerleave", onLeave)
    if (reduced) draw(0)

    return () => {
      running = false
      cancelAnimationFrame(frame)
      observer.disconnect()
      resizeObserver.disconnect()
      section.removeEventListener("pointermove", onMove)
      section.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      data-header="ink"
      className="section-space gutter relative overflow-hidden bg-paper text-ink"
    >
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />
      <div className="relative">
        <SectionIndex index="07" label={copy.kicker} surface="light" />
        <h2 className="mt-6 max-w-[14ch] font-display text-[clamp(3.3rem,8.6vw,8rem)] leading-[0.82] font-extrabold tracking-[-0.045em] uppercase">
          {copy.line1}
          <span className="block md:pl-[6vw]">{copy.line2}</span>
        </h2>
        <p className="mt-8 max-w-[28ch] text-lg leading-relaxed font-light">{copy.sub}</p>

        <div className="mt-14 flex flex-col border-y border-ink md:flex-row">
          <a
            ref={emailRef}
            href={`mailto:${contact.email}`}
            className="group flex flex-1 items-end justify-between gap-6 px-1 py-6 transition-colors hover:bg-ink hover:text-paper md:px-4"
          >
            <span className="font-display text-[clamp(1.15rem,3.4vw,3rem)] leading-none font-bold tracking-[-0.03em] uppercase break-all sm:break-normal">
              {contact.email}
            </span>
            <span
              ref={arrowRef}
              className="shrink-0 font-mono text-[11px] tracking-[0.2em] uppercase group-hover:text-acid"
            >
              {copy.email} →
            </span>
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="border-t border-ink px-6 py-6 text-left font-mono text-[11px] tracking-[0.18em] uppercase md:border-t-0 md:border-l"
          >
            {copied ? copy.copied : copy.copy}
          </button>
        </div>

        <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {slots.map((slot) => (
            <div key={slot.label}>
              <dt className="font-mono text-[10px] tracking-[0.2em] text-ink/45 uppercase">{slot.label}</dt>
              <dd className="mt-2 font-display text-2xl tracking-[-0.03em] uppercase">
                {slot.href ? (
                  <a
                    href={slot.href}
                    className="hover:text-ink/70"
                    {...(slot.href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer noopener" }
                      : {})}
                  >
                    {slot.value}
                  </a>
                ) : (
                  slot.value
                )}
              </dd>
              {"detail" in slot && slot.detail ? (
                <dd className="mt-1 font-mono text-[11px] tracking-[0.12em] text-ink/50 uppercase">{slot.detail}</dd>
              ) : null}
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
