import type { ReactNode } from "react"
import type { PlateId } from "@/lib/content"

export type PlateLabels = { title: string; code: string; mark: string }

function Sheet({
  title,
  code,
  mark,
  children,
}: PlateLabels & {
  children: ReactNode
}) {
  return (
    <svg
      viewBox="0 0 880 1040"
      className="h-full w-full"
      role="img"
      aria-label={title}
      style={{ fontFamily: "var(--font-mono-family), ui-monospace, monospace" }}
    >
      <rect x="28" y="28" width="824" height="984" fill="none" stroke="currentColor" strokeOpacity="0.35" />
      <rect x="44" y="44" width="792" height="952" fill="none" stroke="currentColor" strokeOpacity="0.12" />
      {children}
      <text x="60" y="960" fill="currentColor" fontSize="13" opacity="0.7">
        {code}
      </text>
      <text x="60" y="982" fill="currentColor" fontSize="12" opacity="0.45">
        {title}
      </text>
      <text x="690" y="982" fill="#d6ff3a" fontSize="12">
        {mark}
      </text>
    </svg>
  )
}

function PlateStorefront(labels: PlateLabels) {
  return (
    <Sheet {...labels}>
      <rect x="110" y="110" width="500" height="340" fill="none" stroke="currentColor" />
      <path d="M110 150 H610" stroke="currentColor" />
      <circle cx="132" cy="130" r="4" fill="currentColor" />
      <circle cx="150" cy="130" r="4" fill="none" stroke="currentColor" />
      <circle cx="168" cy="130" r="4" fill="none" stroke="currentColor" />
      {Array.from({ length: 6 }, (_, index) => {
        const col = index % 3
        const row = Math.floor(index / 3)
        const x = 140 + col * 150
        const y = 176 + row * 120
        const acid = index === 4
        return (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width="128"
            height="96"
            fill={acid ? "#d6ff3a" : "none"}
            stroke={acid ? "#d6ff3a" : "currentColor"}
          />
        )
      })}
      <rect x="190" y="180" width="460" height="360" fill="none" stroke="currentColor" strokeOpacity="0.28" />
      <path d="M360 450 V620 H560 V760" fill="none" stroke="currentColor" />
      <rect x="530" y="730" width="90" height="48" fill="none" stroke="#d6ff3a" />
      <text x="546" y="759" fill="#d6ff3a" fontSize="13">
        API
      </text>
      <text x="128" y="168" fill="currentColor" fontSize="12" opacity="0.55">
        STOREFRONT
      </text>
    </Sheet>
  )
}

function PlateIntegration(labels: PlateLabels) {
  const nodes: { label: string; x: number; y: number; place?: "above" | "left" }[] = [
    { label: "SHOPIFY", x: 130, y: 200, place: "above" },
    { label: "POS", x: 130, y: 420, place: "above" },
    { label: "API GATEWAY", x: 320, y: 310 },
    { label: "HANDLER", x: 320, y: 470 },
    { label: "DYNAMODB", x: 320, y: 630, place: "left" },
    { label: "LAMBDA", x: 500, y: 630, place: "above" },
    { label: "DLQ", x: 500, y: 790, place: "left" },
    { label: "ERP", x: 720, y: 390 },
    { label: "CRM", x: 720, y: 870 },
  ]
  return (
    <Sheet {...labels}>
      <path
        d="M130 200 H320 V310 M130 420 H320 V310 M320 310 V630 H500"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.75"
      />
      <path d="M500 630 H720" fill="none" stroke="currentColor" strokeOpacity="0.75" />
      <path d="M720 390 V870" fill="none" stroke="currentColor" strokeOpacity="0.75" />
      <path d="M500 630 V790" fill="none" stroke="currentColor" strokeDasharray="7 6" strokeOpacity="0.75" />
      <path d="M500 790 H720 V630" fill="none" stroke="currentColor" strokeOpacity="0.75" />
      <rect x="713" y="623" width="14" height="14" fill="#d6ff3a" />
      <text x="516" y="710" fill="currentColor" fontSize="12" opacity="0.55">
        FAIL
      </text>
      <circle className="signal-dot" r="5" fill="#d6ff3a">
        <animateMotion dur="9s" repeatCount="indefinite" path="M130 200 H320 V630 H720" />
      </circle>
      {nodes.map((node) => (
        <g key={node.label}>
          <rect
            x={node.x - 7}
            y={node.y - 7}
            width="14"
            height="14"
            fill={node.label === "HANDLER" ? "#d6ff3a" : "none"}
            stroke={node.label === "HANDLER" ? "#d6ff3a" : "currentColor"}
          />
          <text
            x={node.place === "above" ? node.x : node.place === "left" ? node.x - 16 : node.x + 16}
            y={node.place === "above" ? node.y - 16 : node.y + 4}
            fill="currentColor"
            fontSize="13"
            textAnchor={node.place === "above" ? "middle" : node.place === "left" ? "end" : "start"}
          >
            {node.label}
          </text>
        </g>
      ))}
    </Sheet>
  )
}

function PlateRetail(labels: PlateLabels) {
  return (
    <Sheet {...labels}>
      <path d="M90 860 H790" stroke="currentColor" />
      <rect x="170" y="560" width="520" height="300" fill="none" stroke="currentColor" />
      <path d="M170 620 H690" stroke="currentColor" strokeOpacity="0.45" />
      <rect x="470" y="390" width="150" height="120" fill="none" stroke="currentColor" />
      <path d="M500 430 H590 M500 450 H560" stroke="#d6ff3a" />
      <path d="M530 510 V560" stroke="currentColor" />
      <rect x="500" y="548" width="80" height="12" fill="currentColor" />
      <rect x="220" y="650" width="70" height="46" fill="none" stroke="currentColor" />
      <rect x="310" y="666" width="90" height="30" fill="none" stroke="currentColor" />
      <path d="M545 560 V760 H250 V820" fill="none" stroke="currentColor" strokeOpacity="0.7" />
      <rect x="214" y="820" width="72" height="40" fill="none" stroke="#d6ff3a" />
      <text x="228" y="845" fill="#d6ff3a" fontSize="13">
        API
      </text>
      <text x="486" y="378" fill="currentColor" fontSize="12" opacity="0.6">
        POS
      </text>
      <path d="M150 390 V860" stroke="currentColor" strokeOpacity="0.35" />
      <path d="M142 390 H158 M142 860 H158" stroke="currentColor" strokeOpacity="0.35" />
    </Sheet>
  )
}

const plates = {
  storefront: PlateStorefront,
  integration: PlateIntegration,
  retail: PlateRetail,
} satisfies Record<PlateId, (labels: PlateLabels) => ReactNode>

export function ProjectPlate({
  id,
  labels,
  className = "",
}: {
  id: PlateId
  labels: PlateLabels
  className?: string
}) {
  const Plate = plates[id]
  return (
    <div className={`text-paper ${className}`}>
      <Plate {...labels} />
    </div>
  )
}
