import { profile } from "@/lib/content"

export function SculptureStandIn() {
  return (
    <div className="relative h-full min-h-[34svh] w-full" aria-hidden>
      <svg viewBox="0 0 480 640" className="h-full w-full">
        <ellipse cx="240" cy="300" rx="150" ry="52" fill="none" stroke="#e7e1d6" strokeOpacity="0.35" />
        <ellipse cx="240" cy="300" rx="112" ry="150" fill="none" stroke="#e7e1d6" strokeOpacity="0.28" transform="rotate(28 240 300)" />
        <ellipse cx="240" cy="300" rx="78" ry="168" fill="none" stroke="#a39e94" strokeOpacity="0.45" transform="rotate(-18 240 300)" />
        <polygon
          points="240,214 292,244 292,312 240,346 188,312 188,244"
          fill="none"
          stroke="#e7e1d6"
          strokeOpacity="0.8"
        />
        <rect x="232" y="168" width="16" height="16" fill="#d6ff3a" />
        <rect x="338" y="248" width="10" height="10" fill="none" stroke="#e7e1d6" />
        <rect x="300" y="390" width="10" height="10" fill="none" stroke="#e7e1d6" />
        <rect x="150" y="360" width="10" height="10" fill="none" stroke="#e7e1d6" />
        <rect x="132" y="250" width="10" height="10" fill="none" stroke="#e7e1d6" />
        <path d="M240 184 L348 253 L305 395 L155 365 L137 255 Z" fill="none" stroke="#e7e1d6" strokeOpacity="0.35" />
      </svg>
      <p className="absolute bottom-3 left-1 font-mono text-[10px] uppercase tracking-[0.22em] text-metal">
        {profile.coordinates}
      </p>
    </div>
  )
}
