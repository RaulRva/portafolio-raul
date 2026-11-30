export function SectionIndex({
  index,
  label,
  surface,
}: {
  index: string
  label: string
  surface: "dark" | "light"
}) {
  return (
    <p
      className={`font-mono text-[11px] uppercase tracking-[0.22em] ${
        surface === "dark" ? "text-metal" : "text-ink/55"
      }`}
    >
      <span className={surface === "dark" ? "text-acid" : "text-ink"}>{index}</span>
      <span className="mx-3 opacity-40" aria-hidden>
        /
      </span>
      {label}
    </p>
  )
}
