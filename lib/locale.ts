export const locales = ["en", "es"] as const

export type Locale = (typeof locales)[number]

export const localeOptions: { id: Locale; label: string; short: string }[] = [
  { id: "en", label: "English", short: "EN" },
  { id: "es", label: "Español", short: "ES" },
]

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

export function localeFromPathname(pathname: string): Locale {
  const segment = pathname.split("/")[1] ?? ""
  return isLocale(segment) ? segment : "en"
}

export function withLocale(pathname: string, locale: Locale) {
  const parts = pathname.split("/")
  if (isLocale(parts[1] ?? "")) {
    parts[1] = locale
    return parts.join("/") || `/${locale}`
  }
  return `/${locale}`
}
