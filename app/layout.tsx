import type { Metadata, Viewport } from "next"
import { Suspense } from "react"
import { Big_Shoulders, IBM_Plex_Mono, Outfit } from "next/font/google"
import { PointerLayer } from "@/components/pointer-layer"
import { ProgressBar } from "@/components/progress-bar"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { SkipLink } from "@/components/skip-link"
import { SmoothScroll } from "@/components/smooth-scroll"
import { profile } from "@/lib/content"
import "./globals.css"

const display = Big_Shoulders({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-display-family",
  display: "swap",
  adjustFontFallback: false,
})

const sans = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans-family",
  display: "swap",
})

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-family",
  display: "swap",
})

const title = "Raúl Rivera — Full Stack Developer & Shopify POS Specialist"
const description =
  "Full stack developer in Badalona. I build Shopify and Shopify POS products, APIs and the AWS integrations that connect them."

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL

export const metadata: Metadata = {
  title: {
    absolute: title,
  },
  description,
  applicationName: "Raúl Rivera",
  authors: [{ name: profile.name }],
  creator: profile.name,
  keywords: [
    "Raúl Rivera",
    "Full Stack Developer",
    "Shopify",
    "Shopify POS",
    "Barcelona",
    "Badalona",
    "system integrations",
  ],
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_ES",
    siteName: profile.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: "#0e0e0c",
  colorScheme: "dark",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SmoothScroll>
          <Suspense fallback={null}>
            <SkipLink />
          </Suspense>
          <PointerLayer />
          <ProgressBar />
          <Suspense fallback={<div className="h-20" aria-hidden />}>
            <SiteHeader />
          </Suspense>
          <div className="flex-1">{children}</div>
          <Suspense fallback={null}>
            <SiteFooter />
          </Suspense>
          <div className="grain" aria-hidden />
        </SmoothScroll>
      </body>
    </html>
  )
}
