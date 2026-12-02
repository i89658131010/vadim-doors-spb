import type { SceneKind } from '../data/portfolio'

// Схематичные иллюстрации «до / после», пока нет реальных фото.
// Замена на фото — в src/data/portfolio.ts.

const C = {
  rough: '#C9C3B8',
  roughDark: '#B3AC9F',
  wall: '#EEE9E1',
  wallShade: '#E2DCD2',
  floor: '#CDBBA4',
  floorDark: '#B9A388',
  hole: '#3B3733',
  line: '#1A1918',
  oak: '#9A7049',
  white: '#FAF8F4',
  pine: '#242B27',
}

function Floor({ finished }: { finished: boolean }) {
  return (
    <g>
      <rect x="0" y="258" width="400" height="42" fill={finished ? C.floor : '#A9A398'} />
      {finished &&
        Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1={i * 50 - 10} y1="300" x2={i * 50 + 15} y2="258" stroke={C.floorDark} strokeWidth="1" />
        ))}
      {finished && <rect x="0" y="252" width="400" height="6" fill={C.white} stroke={C.wallShade} />}
    </g>
  )
}

function RoughWall() {
  // штукатурка с пятнами — детерминированный «шум»
  let s = 7
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647)
  const spots = Array.from({ length: 38 }, () => ({ x: rnd() * 400, y: rnd() * 250, r: 3 + rnd() * 14 }))
  return (
    <g>
      <rect width="400" height="258" fill={C.rough} />
      {spots.map((p, i) => (
        <ellipse key={i} cx={p.x} cy={p.y} rx={p.r * 1.6} ry={p.r} fill={C.roughDark} opacity="0.35" />
      ))}
    </g>
  )
}

function Before({ kind }: { kind: SceneKind }) {
  if (kind === 'invisible')
    return (
      <g>
        <RoughWall />
        <Floor finished={false} />
        <path d="M148 46 L253 44 L255 258 L146 258 Z" fill={C.hole} />
        <path d="M148 46 l4 6 l-5 8 l4 10 M253 44 l-4 9 l5 12" stroke={C.roughDark} strokeWidth="3" fill="none" />
        <rect x="160" y="60" width="82" height="198" fill="none" stroke="#8E959A" strokeWidth="5" strokeDasharray="0" />
      </g>
    )
  if (kind === 'classic')
    return (
      <g>
        <RoughWall />
        <Floor finished={false} />
        <path d="M136 58 L266 60 L264 258 L138 258 Z" fill={C.hole} />
        <rect x="120" y="70" width="12" height="188" fill={C.roughDark} />
        <path d="M136 58 l-6 18 l5 20 l-7 30" stroke={C.roughDark} strokeWidth="4" fill="none" />
      </g>
    )
  if (kind === 'sliding')
    return (
      <g>
        <rect width="400" height="258" fill={C.wallShade} />
        <Floor finished={false} />
        <rect x="70" y="60" width="96" height="198" fill={C.hole} />
        <rect x="270" y="80" width="110" height="178" fill="#A89A88" stroke={C.line} strokeWidth="1" />
        <line x1="325" y1="80" x2="325" y2="258" stroke={C.line} strokeWidth="1" />
        <path d="M166 258 A96 96 0 0 1 262 162" stroke={C.oak} strokeWidth="2" strokeDasharray="5 5" fill="none" />
        <circle cx="266" cy="168" r="10" fill="none" stroke="#C0392B" strokeWidth="2" />
      </g>
    )
  return (
    <g>
      <path d="M0 0 H400 V258 H0 Z" fill={C.rough} />
      <rect x="0" y="0" width="400" height="16" fill={C.roughDark} />
      <Floor finished={false} />
      <path d="M150 24 L262 22 L266 258 L144 258 Z" fill={C.hole} />
      <path d="M150 24 L144 258" stroke="#7C756A" strokeWidth="6" />
      <path d="M168 30 L240 30 L244 250 L172 250 Z" fill="#8B7A62" opacity="0.55" transform="rotate(-4 200 140)" />
      <path d="M108 24 L104 258 M292 22 L298 258" stroke="#C0392B" strokeWidth="1" strokeDasharray="4 4" />
    </g>
  )
}

function After({ kind }: { kind: SceneKind }) {
  if (kind === 'invisible')
    return (
      <g>
        <rect width="400" height="258" fill={C.wall} />
        <Floor finished />
        <rect x="155" y="52" width="90" height="200" fill="none" stroke={C.wallShade} strokeWidth="1.5" />
        <rect x="231" y="150" width="3" height="16" rx="1" fill={C.line} opacity="0.55" />
        <rect x="290" y="70" width="70" height="90" fill={C.white} stroke={C.wallShade} />
      </g>
    )
  if (kind === 'classic')
    return (
      <g>
        <rect width="400" height="258" fill={C.wall} />
        <Floor finished />
        <rect x="124" y="46" width="152" height="206" fill={C.white} stroke={C.line} strokeWidth="1" />
        <line x1="124" y1="46" x2="138" y2="60" stroke={C.line} strokeWidth="1" />
        <line x1="276" y1="46" x2="262" y2="60" stroke={C.line} strokeWidth="1" />
        <rect x="138" y="60" width="124" height="192" fill="#F3F0EA" stroke={C.line} strokeWidth="0.8" />
        <rect x="152" y="76" width="96" height="70" fill="none" stroke={C.wallShade} strokeWidth="2" />
        <rect x="152" y="160" width="96" height="78" fill="none" stroke={C.wallShade} strokeWidth="2" />
        <rect x="240" y="152" width="14" height="3" rx="1.5" fill={C.oak} />
      </g>
    )
  if (kind === 'sliding')
    return (
      <g>
        <rect width="400" height="258" fill={C.wall} />
        <Floor finished />
        <rect x="70" y="60" width="96" height="192" fill="#5A534B" />
        <rect x="24" y="60" width="86" height="192" fill="none" stroke={C.oak} strokeDasharray="4 4" />
        <rect x="110" y="60" width="56" height="192" fill="#D9C7AE" stroke={C.line} strokeWidth="0.8" />
        <rect x="114" y="150" width="3" height="20" fill={C.oak} />
        <path d="M128 40 H60 m8 -5 l-8 5 l8 5" stroke={C.oak} strokeWidth="1.5" fill="none" />
        <rect x="270" y="80" width="110" height="172" fill="#A89A88" stroke={C.line} strokeWidth="1" />
        <line x1="325" y1="80" x2="325" y2="252" stroke={C.line} strokeWidth="1" />
      </g>
    )
  return (
    <g>
      <rect width="400" height="258" fill={C.wall} />
      <rect x="0" y="0" width="400" height="16" fill={C.white} stroke={C.wallShade} />
      <Floor finished />
      <rect x="132" y="22" width="136" height="230" fill={C.white} stroke={C.line} strokeWidth="1" />
      <rect x="146" y="34" width="108" height="40" fill="#C9D3CE" stroke={C.line} strokeWidth="0.8" />
      <line x1="200" y1="34" x2="200" y2="74" stroke={C.line} strokeWidth="0.8" />
      <rect x="146" y="82" width="108" height="170" fill="#F3F0EA" stroke={C.line} strokeWidth="0.8" />
      <rect x="158" y="96" width="84" height="64" fill="none" stroke={C.wallShade} strokeWidth="2" />
      <rect x="158" y="172" width="84" height="66" fill="none" stroke={C.wallShade} strokeWidth="2" />
      <rect x="236" y="166" width="12" height="3" rx="1.5" fill={C.oak} />
    </g>
  )
}

export function Scene({ kind, state }: { kind: SceneKind; state: 'before' | 'after' }) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      {state === 'before' ? <Before kind={kind} /> : <After kind={kind} />}
    </svg>
  )
}
