export function GoldDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c0903c" /><stop offset=".45" stopColor="#ecd08e" /><stop offset="1" stopColor="#b07f30" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export default function Ganesh({ ring = false, className = '' }) {
  return (
    <svg className={`ganesh ${className}`} viewBox="0 0 120 120" role="img" aria-label="Ganesh ji" fill="none" stroke="url(#gold)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      {ring && <><circle cx="60" cy="60" r="57" strokeWidth="1.6" /><circle cx="60" cy="60" r="52.5" strokeWidth=".8" strokeDasharray="1 3.4" /></>}
      <g transform="translate(60 61) scale(.86) translate(-60 -60)">
        {/* crown */}
        <path d="M46 38 Q43 27 50 23 Q54 20 60 9 Q66 20 70 23 Q77 27 74 38" />
        <path d="M44 39 Q60 32 76 39" /><path d="M53 31 Q60 26 67 31" />
        <circle cx="60" cy="6" r="1.6" fill="url(#gold)" />
        {/* ears */}
        <path d="M44 41 C30 30 14 36 15 52 C16 66 31 74 42 64" /><path d="M39 46 C30 41 23 45 24 53 C25 60 32 63 38 59" strokeWidth="1.5" />
        <path d="M76 41 C90 30 106 36 105 52 C104 66 89 74 78 64" /><path d="M81 46 C90 41 97 45 96 53 C95 60 88 63 82 59" strokeWidth="1.5" />
        {/* face and trunk */}
        <path d="M44 39 C40 50 41 60 48 67 C52 72 50 82 51 90 C53 104 73 107 78 95 C81 86 70 81 67 88" />
        <path d="M76 39 C80 50 79 60 72 67 C66 73 65 78 63 86 C62 93 68 95 70 92" />
        {/* eyes, tilak, tusks, trunk folds */}
        <path d="M48 53 Q52 49 56 53" /><path d="M64 53 Q68 49 72 53" />
        <path d="M60 41 V48 M56 41 Q56 48 60 49 Q64 48 64 41" strokeWidth="1.6" />
        <path d="M46 68 Q41 74 36 74" /><path d="M74 68 Q78 72 82 72" />
        <path d="M53 73 Q58 75 63 73 M52.500 80 Q57 82 62 80 M53 88 Q57 89 61 87" strokeWidth="1.3" />
      </g>
    </svg>
  )
}
