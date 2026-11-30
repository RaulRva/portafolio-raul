import type { ReactNode } from "react"

export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <div aria-hidden className="page-wipe" />
      {children}
    </>
  )
}
