import type { MetadataRoute } from "next"
import { projects } from "@/lib/content"
import { locales } from "@/lib/locale"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "")
  if (!base) return []
  const lastModified = new Date()
  return locales.flatMap((locale) => [
    { url: `${base}/${locale}`, lastModified },
    ...projects.map((project) => ({
      url: `${base}/${locale}/work/${project.slug}`,
      lastModified,
    })),
  ])
}
