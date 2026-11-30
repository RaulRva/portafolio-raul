"use client"

import dynamic from "next/dynamic"
import { SculptureStandIn } from "@/components/sculpture-stand-in"

const Sculpture = dynamic(() => import("@/components/sculpture"), {
  ssr: false,
  loading: () => <SculptureStandIn />,
})

export function HeroScene() {
  return (
    <div className="h-full w-full">
      <Sculpture />
    </div>
  )
}
