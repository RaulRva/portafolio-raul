import { ImageResponse } from "next/og"

export const alt = "Raúl Rivera — Full Stack Developer & Shopify POS Specialist"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0e0e0c",
          color: "#e7e1d6",
          padding: "64px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 4 }}>
          <span>RAÚL RIVERA</span>
          <span style={{ color: "#d6ff3a" }}>BADALONA</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: 0.88, fontWeight: 700 }}>
          <span>FULL STACK</span>
          <span>DEVELOPER</span>
        </div>
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 2 }}>
          SHOPIFY POS SPECIALIST
        </div>
      </div>
    ),
    { ...size },
  )
}
