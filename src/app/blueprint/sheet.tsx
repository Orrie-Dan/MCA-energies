import type { BlueprintWords } from './blueprint'

/**
 * Drawing sheet shared by every solution schematic: grid, frame with corner
 * marks, optional title block and the fills the artwork refers to as
 * url(#bp-<id>-hatch), -fins, -steel and -scan (ids are prefixed per drawing
 * so several schematics can share a page).
 */
export type T = (value: string) => string

type Props = {
  id: string; width: number; height: number; label: string; footer: string
  block?: string[]; sheet?: string
}

export function Sheet({ id, width: w, height: h, label, block, footer, sheet = 'A — 01' }: Props) {
  const p = 'bp-' + id
  // Longer translated lines widen the title block.
  const bw = Math.max(148, ...(block || []).map(line => Math.ceil(line.length * 6.2) + 16)), bx = w - 16 - bw
  return <g aria-hidden="true">
    <defs>
      <pattern id={p + '-minor'} width="10" height="10" patternUnits="userSpaceOnUse">
        <path d="M10 0H0V10" className="bp-grid-minor"/>
      </pattern>
      <pattern id={p + '-grid'} width="50" height="50" patternUnits="userSpaceOnUse">
        <rect width="50" height="50" fill={`url(#${p}-minor)`}/>
        <path d="M50 0H0V50" className="bp-grid-major"/>
      </pattern>
      <pattern id={p + '-hatch'} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="7" height="7" className="bp-hatch-bg"/>
        <path d="M0 0V7" className="bp-hatch-line"/>
      </pattern>
      <pattern id={p + '-fins'} width="6" height="6" patternUnits="userSpaceOnUse">
        <rect width="6" height="6" className="bp-hatch-bg"/>
        <path d="M3 0V6" className="bp-hatch-line"/>
      </pattern>
      {/* Brushed-steel face used by the axonometric equipment. */}
      <linearGradient id={p + '-steel'}>
        <stop stopColor="#102744"/><stop offset=".4" stopColor="#3a5d7e"/>
        <stop offset=".65" stopColor="#284968"/><stop offset="1" stopColor="#102744"/>
      </linearGradient>
      <linearGradient id={p + '-scan'}>
        <stop stopColor="#57d8ad" stopOpacity="0"/><stop offset="1" stopColor="#57d8ad" stopOpacity=".18"/>
      </linearGradient>
    </defs>
    <rect x="16" y="16" width={w - 32} height={h - 32} fill={`url(#${p}-grid)`} className="bp-sheet-grid"/>
    <rect x="8" y="8" width={w - 16} height={h - 16} className="bp-frame"/>
    <rect x="16" y="16" width={w - 32} height={h - 32} className="bp-frame bp-thin"/>
    <path className="bp-frame" d={`M8 28H16M28 8V16M${w - 8} 28H${w - 16}M${w - 28} 8V16M8 ${h - 28}H16M28 ${h - 8}V${h - 16}M${w - 8} ${h - 28}H${w - 16}M${w - 28} ${h - 8}V${h - 16}`}/>
    <text x="28" y="36" className="bp-label bp-title bp-sheet-text">{label}</text>
    {block && <g className="bp-block bp-sheet-text">
      <rect x={bx} y="16" width={bw} height="48"/>
      <path d={`M${bx} 32H${bx + bw}M${bx} 48H${bx + bw}`}/>
      {block.map((line, i) => <text key={i} x={bx + 8} y={28 + i * 16} className="bp-label">{line}</text>)}
    </g>}
    <text x="28" y={h - 22} className="bp-label bp-sheet-text">{footer}</text>
    <text x={w - 28} y={h - 22} textAnchor="end" className="bp-label bp-sheet-text">{sheet}</text>
  </g>
}

/** Control wording shared by every schematic. */
export function words(t: T): BlueprintWords {
  return { pause: t('Pause'), resume: t('Resume'), stop: t('Stop'), modes: t('View'),
    parts: t('Components'), note: t('Illustrative engineering, not to scale') }
}
