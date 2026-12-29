import type { PreviewKind } from "@/data/site"

// Drawn placeholders, so the template ships without anyone's screenshots.
const drawings: Record<PreviewKind, React.ReactNode> = {
  landing: (
    <>
      <rect x="60" y="40" width="360" height="280" rx="14" fill="#0f1624" />
      <circle cx="82" cy="60" r="4" fill="#1054f3" />
      <rect x="330" y="54" width="66" height="12" rx="6" fill="#1054f3" />
      <rect x="84" y="104" width="170" height="16" rx="4" fill="#fff" />
      <rect x="84" y="130" width="130" height="16" rx="4" fill="#fff" />
      <rect x="84" y="162" width="150" height="7" rx="3" fill="#64748b" />
      <rect x="84" y="186" width="74" height="22" rx="7" fill="#1054f3" />
      <circle cx="334" cy="150" r="56" fill="#1054f3" />
      <circle cx="352" cy="134" r="34" fill="#7aa2ff" />
      <path d="M84 240h92v80H84zM194 240h92v80h-92zM304 240h92v80h-92z" fill="#1e293b" />
    </>
  ),
  identity: (
    <>
      <rect x="40" y="36" width="190" height="180" rx="14" fill="#1054f3" />
      <path d="M100 80l34 24v68l-34-24zM136 80l34 24v68l-34-24z" fill="#fff" />
      <rect x="246" y="36" width="194" height="82" rx="14" fill="#fff" />
      <text x="343" y="90" textAnchor="middle" fontSize="38" fontWeight="700" fill="#101725">
        Aa Bb
      </text>
      <rect x="246" y="134" width="194" height="82" rx="14" fill="#0f1624" />
      <circle cx="290" cy="175" r="18" fill="#1054f3" />
      <circle cx="343" cy="175" r="18" fill="#7aa2ff" />
      <circle cx="396" cy="175" r="18" fill="#fff" />
      <rect x="40" y="232" width="400" height="90" rx="14" fill="#1e293b" />
      <path d="M70 277h340" stroke="#7aa2ff" strokeWidth="14" strokeDasharray="14 18" />
    </>
  ),
  mobile: (
    <g transform="rotate(-8 240 180)">
      <rect x="160" y="24" width="160" height="330" rx="26" fill="#0f1624" />
      <rect x="170" y="34" width="140" height="310" rx="18" fill="#fff" />
      <rect x="184" y="62" width="80" height="12" rx="4" fill="#101725" />
      <rect x="184" y="82" width="104" height="7" rx="3" fill="#94a3b8" />
      <rect x="184" y="106" width="112" height="76" rx="12" fill="#1054f3" />
      <rect x="184" y="194" width="50" height="50" rx="10" fill="#c7d7ff" />
      <rect x="246" y="194" width="50" height="50" rx="10" fill="#c7d7ff" />
      <rect x="184" y="258" width="112" height="30" rx="10" fill="#101725" />
    </g>
  ),
  dashboard: (
    <>
      <rect x="40" y="40" width="400" height="290" rx="14" fill="#fff" />
      <rect x="40" y="40" width="72" height="290" rx="14" fill="#101725" />
      <path d="M60 80h32M60 104h32M60 128h32" stroke="#64748b" strokeWidth="7" strokeLinecap="round" />
      <rect x="130" y="62" width="136" height="72" rx="10" fill="#1054f3" />
      <rect x="146" y="80" width="50" height="7" rx="3" fill="#c7d7ff" />
      <rect x="146" y="98" width="84" height="16" rx="4" fill="#fff" />
      <rect x="282" y="62" width="136" height="72" rx="10" fill="#e8eefc" />
      <rect x="298" y="80" width="50" height="7" rx="3" fill="#64748b" />
      <rect x="298" y="98" width="70" height="16" rx="4" fill="#101725" />
      <path
        d="M146 306v-52M184 306v-84M222 306v-64M260 306v-110M298 306v-78M336 306v-124M374 306v-96"
        stroke="#1054f3"
        strokeWidth="18"
      />
      <path d="M130 306h288" stroke="#cbd5e1" strokeWidth="2" />
    </>
  ),
}

export function ProjectPreview({ kind }: { kind: PreviewKind }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 480 356"
      preserveAspectRatio="xMidYMid slice"
      className="aspect-[3/2] w-full rounded-2xl bg-gradient-to-br from-[#26345a] to-[#1b3f9c]"
    >
      {drawings[kind]}
    </svg>
  )
}
