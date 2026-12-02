"use client"

import { useState } from "react"
import type { Storefront } from "@/lib/content"

export function Storefronts({
  sites,
  label,
  openLabel,
  capture,
  more,
}: {
  sites: Storefront[]
  label: string
  openLabel: string
  capture: string
  more: string
}) {
  const [active, setActive] = useState(0)
  const site = sites[active] ?? sites[0]

  if (!site) return null

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-4" role="group" aria-label={label}>
        {sites.map((item, index) => {
          const selected = index === active
          return (
            <button
              key={item.host}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(index)}
              className="flex w-full items-baseline gap-4 border-t border-ink/15 py-3 text-left last:border-b focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              <span className={`font-mono text-[11px] tracking-[0.16em] ${selected ? "text-ink" : "text-ink/35"}`}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span
                className={`font-display text-[clamp(1.35rem,2vw,1.8rem)] leading-none font-bold tracking-[-0.03em] uppercase ${
                  selected ? "text-ink" : "text-ink/40"
                }`}
              >
                {item.name}
              </span>
            </button>
          )
        })}
        <p className="border-b border-ink/15 py-3 font-mono text-[11px] tracking-[0.16em] text-ink/45 uppercase">
          {more}
        </p>
      </div>

      <figure className="border border-ink bg-ink text-paper lg:col-span-8">
        <figcaption className="flex items-center justify-between gap-4 border-b border-paper/20 px-4 py-3">
          <p className="truncate font-mono text-[11px] tracking-[0.16em] uppercase">
            <span className="text-acid">{site.host}</span>
          </p>
          <a
            href={site.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${openLabel}, ${site.host}`}
            className="shrink-0 font-mono text-[11px] tracking-[0.16em] text-acid uppercase"
          >
            {openLabel}
            <span aria-hidden className="ml-2">
              →
            </span>
          </a>
        </figcaption>
        <div className="relative aspect-[16/10] overflow-hidden bg-[#d8d1c3]">
          <img src={site.shot} alt={site.name} className="absolute inset-0 h-full w-full object-cover object-top" />
        </div>
        <p className="border-t border-paper/20 px-4 py-3 font-mono text-[10px] tracking-[0.14em] text-metal uppercase">
          {capture}
        </p>
      </figure>
    </div>
  )
}
