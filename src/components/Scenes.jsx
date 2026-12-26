// Illustrated backdrops (viewBox 200x170) and small icons for each function.
const Flower = ({ x, y, r = 9, a = '#f29a1f', b = '#ffc94d' }) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => <circle key={d} cx={Math.cos(d * 0.01745) * r * 0.62} cy={Math.sin(d * 0.01745) * r * 0.62} r={r * 0.45} fill={a} />)}
    <circle r={r * 0.6} fill={b} /><circle r={r * 0.25} fill={a} />
  </g>
)
const Diya = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cy="-10" r="17" fill="#ffd978" opacity=".35" />
    <path d="M0-22 Q7-10 0-5 Q-7-10 0-22" fill="#ffb52e" /><path d="M-15-4 Q0 2 15-4 Q11 11 0 11 Q-11 11-15-4" fill="#a94f22" />
  </g>
)
const Swag = ({ y = 0, n = 5, a, b }) => (
  <g>{Array.from({ length: n * 6 + 1 }, (_, i) => <Flower key={i} x={(i * 200) / (n * 6)} y={y + Math.abs(Math.sin((i / 6) * Math.PI)) * 18} r={6} a={i % 2 ? a : undefined} b={i % 2 ? b : undefined} />)}</g>
)
const Dancer = ({ x, skirt, top, flip }) => (
  <g transform={`translate(${x} 0) scale(${flip ? -1 : 1} 1)`} strokeLinecap="round">
    <path d="M0 76 Q-16 62 -10 44 M0 76 Q18 74 22 56" stroke="#8a4b34" strokeWidth="5" fill="none" />
    <path d="M-7 74 H7 L6 96 H-6Z" fill={top} /><circle cy="62" r="8" fill="#8a4b34" /><path d="M-8 61 Q0 47 8 61 Q12 78 9 86 Q4 66 -8 61" fill="#2c1620" />
    <path d="M-6 94 H6 L27 146 Q0 156 -27 146Z" fill={skirt} /><path d="M-24 140 Q0 150 24 140" stroke="#f5cf6b" strokeWidth="3" fill="none" />
  </g>
)
const Hand = ({ x, r }) => (
  <g transform={`translate(${x} 92) rotate(${r})`}>
    <g fill="#e3ab85">
      <rect x="-23" y="-22" width="46" height="60" rx="18" /><rect x="-15" y="26" width="30" height="70" rx="8" />
      {[[-17, -56, 40], [-5.500, -66, 50], [6, -62, 48], [17, -50, 38]].map(([a, b, h]) => <rect key={a} x={a - 5} y={b} width="10.500" height={h + 10} rx="5.200" />)}
      <rect x="20" y="-18" width="11" height="40" rx="5.500" transform="rotate(28 22 10)" />
    </g>
    <g stroke="#7a3218" strokeWidth="2" fill="none">
      <circle cy="5" r="11" /><circle cy="5" r="5.500" /><circle cy="5" r="15" strokeDasharray="2 4" />
      <path d="M-15 42 H15 M-15 48 H15 M-12 55 L-6 61 L0 55 L6 61 L12 55 M-17-44 v14 M-5.500-54 v18 M6-50 v18 M17-38 v14" />
    </g>
  </g>
)

const scenes = {
  pujan: (
    <><rect width="200" height="170" fill="#f0a35c" /><rect y="50" width="200" height="60" fill="#c93a26" /><rect y="48" width="200" height="6" fill="#f3c55a" />
      <Swag a="#fff1d6" b="#ffd98a" /><path d="M78 92 Q70 122 100 124 Q130 122 122 92Z" fill="#c98a35" /><rect x="82" y="84" width="36" height="9" rx="4" fill="#e2ad52" />
      <path d="M100 84 Q78 74 74 56 Q94 60 100 84 Q122 74 126 56 Q106 60 100 84 Q92 62 100 44 Q108 62 100 84" fill="#5f8a45" /><circle cx="100" cy="76" r="11" fill="#8a5630" />
      <Diya x={36} y={112} /><Diya x={164} y={112} /></>
  ),
  haldi: (
    <><rect width="200" height="170" fill="#fbd65d" /><circle cx="100" cy="70" r="62" fill="#fff0ae" opacity=".7" /><Swag /><Swag y={22} n={4} a="#fff3cf" b="#ffe08a" />
      <path d="M60 92 H140 Q136 128 100 128 Q64 128 60 92" fill="#c77f2c" /><ellipse cx="100" cy="92" rx="40" ry="10" fill="#f4b41c" /><ellipse cx="94" cy="90" rx="18" ry="4" fill="#ffd54f" />
      {[[24, 118], [44, 132], [160, 128], [180, 114], [22, 76], [178, 74]].map(([x, y]) => <Flower key={x} x={x} y={y} r={14} />)}</>
  ),
  mehendi: (
    <><rect width="200" height="170" fill="#bcd6a4" /><circle cx="30" cy="30" r="46" fill="#dcebcb" opacity=".7" /><circle cx="180" cy="110" r="50" fill="#9fc088" opacity=".6" />
      {[[14, 20, 40], [186, 24, 140], [12, 130, -30], [190, 140, 210]].map(([x, y, r]) => <path key={x} transform={`translate(${x} ${y}) rotate(${r})`} d="M0 0 Q18-16 40 0 Q18 16 0 0" fill="#6e9455" />)}
      <Hand x={66} r={-14} /><Hand x={134} r={14} /></>
  ),
  sangeet: (
    <><rect width="200" height="170" fill="#5a2478" /><path d="M20 0 L-10 170 H70Z M100 0 L60 170 H140Z M180 0 L130 170 H210Z" fill="#c25ec9" opacity=".32" />
      {[[30, 24], [70, 14], [120, 26], [165, 16], [186, 50], [14, 60]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" fill="#ffd98a" />)}
      <rect y="136" width="200" height="34" fill="#3b1552" /><Dancer x={40} skirt="#e84e8a" top="#ffc44d" /><Dancer x={100} skirt="#f29a1f" top="#c92a5e" /><Dancer x={160} skirt="#2fa6a0" top="#e84e8a" flip /></>
  ),
  pheras: (
    <><rect width="200" height="170" fill="#4f0f1f" /><path d="M0 0 H200 V26 Q150 52 100 26 Q50 52 0 26Z" fill="#8f1b30" /><Swag y={18} n={3} />
      {[30, 170].map((x) => <g key={x}><rect x={x - 5} y="20" width="10" height="126" fill="#d6a748" />{[40, 62, 84, 106, 128].map((y) => <Flower key={y} x={x} y={y} r={9} />)}</g>)}
      <circle cx="100" cy="96" r="42" fill="#ff9d2e" opacity=".3" /><path d="M100 52 Q128 88 114 114 H86 Q72 88 92 78 Q90 64 100 52" fill="#ff8b1f" /><path d="M101 78 Q115 98 107 114 H93 Q87 98 101 78" fill="#ffdf6b" />
      <path d="M68 114 H132 L122 138 H78Z" fill="#a85a2a" /><path d="M64 110 H136 V117 H64Z" fill="#d6a748" /></>
  ),
}

const icons = {
  pujan: <><path d="M12 22 Q8 38 24 39 Q40 38 36 22Z" fill="#c98a35" /><path d="M24 21 Q12 15 13 7 Q23 10 24 21 Q36 15 35 7 Q25 10 24 21" fill="#5f8a45" /><circle cx="24" cy="17" r="5" fill="#8a5630" /><path d="M14 28 H34" stroke="#c4302b" strokeWidth="2.500" /></>,
  haldi: <><path d="M7 23 H41 Q39 40 24 40 Q9 40 7 23" fill="#c77f2c" /><ellipse cx="24" cy="23" rx="17" ry="5" fill="#f4b41c" /><Flower x={15} y={14} r={6} /><Flower x={33} y={13} r={7} /></>,
  mehendi: <><path d="M34 6 L42 13 L17 37 L13 40 L15 35Z" fill="#5f8a45" /><path d="M31 9 L39 16" stroke="#d6a748" strokeWidth="3" /><path d="M13 40 Q6 42 8 34 Q11 27 6 23" stroke="#7a3218" strokeWidth="2" fill="none" strokeLinecap="round" /></>,
  sangeet: <><path d="M9 16 Q24 10 39 16 V32 Q24 38 9 32Z" fill="#b8402f" /><ellipse cx="9" cy="24" rx="4" ry="8" fill="#f3dfb8" /><ellipse cx="39" cy="24" rx="4" ry="8" fill="#f3dfb8" /><path d="M13 15 L20 35 L27 13 L34 35" stroke="#f5cf6b" strokeWidth="2" fill="none" /></>,
  pheras: <><path d="M24 6 Q37 21 31 31 H17 Q11 20 20 17 Q19 11 24 6" fill="#ff8b1f" /><path d="M24 18 Q30 26 27 31 H21 Q18 26 24 18" fill="#ffdf6b" /><path d="M10 31 H38 L34 41 H14Z" fill="#a85a2a" /></>,
}

export const Scene = ({ name }) => (
  <svg className="scene" viewBox="0 0 200 170" preserveAspectRatio="xMidYMin slice" aria-hidden="true">{scenes[name] || scenes.pujan}</svg>
)
export const SceneIcon = ({ name }) => <svg viewBox="0 0 48 48" aria-hidden="true">{icons[name] || icons.pujan}</svg>
