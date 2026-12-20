import type { CSSProperties } from 'react'
import { Blueprint, type BlueprintPart, type BlueprintMode } from './blueprint'
import { Sheet, words, type T } from './sheet'

/**
 * Thermal and dual-fuel plants: an illustrative side elevation of an inline
 * six-cylinder generating set. Not an MCA engine drawing and not to scale;
 * it carries no ratings or dimensions.
 */
const W = 720, H = 440
const CRANK = 276            // crankshaft centre line
const STROKE = 20            // piston travel in viewBox units (illustrative)
const CYCLE = 1.6            // seconds per crank revolution
const cylinders = [0, 1, 2, 3, 4, 5].map(i => 153 + i * 48)
// Inline-six crank: throws 1&6, 2&5, 3&4 paired, 120° apart.
const phase = [0, 240, 120, 120, 240, 0]
const delay = (i: number) => ({ '--bp-delay': `${-(phase[i] / 360) * CYCLE}s` }) as CSSProperties

export function ThermalBlueprint({ t, bare }: { t: T; bare?: boolean }) {
  const parts: BlueprintPart[] = [
    { id: 'fuel', title: t('Dual-fuel supply'), x: 92, y: 60, tx: 54, ty: 92,
      text: t('The fuel system supports natural gas and diesel operation, subject to engine configuration.') },
    { id: 'engine', title: t('Reciprocating engine'), x: 276, y: 396, tx: 276, ty: 314,
      text: t('Combustion drives the pistons and crankshaft, converting fuel energy into mechanical rotation.') },
    { id: 'exhaust', title: t('Exhaust and turbocharging'), x: 396, y: 52, tx: 436, ty: 62,
      text: t('Exhaust gas drives the turbocharger before leaving through the stack.') },
    { id: 'alternator', title: t('Alternator'), x: 540, y: 396, tx: 540, ty: 338,
      text: t('The alternator converts mechanical rotation into electrical power.') },
    { id: 'output', title: t('Electrical output'), x: 624, y: 178, tx: 664, ty: 146,
      text: t('Power passes through switchgear and a transformer before it reaches the network.') }
  ]
  const modes: BlueprintMode[] = [
    { id: 'gas', label: t('Natural gas'), part: 'fuel',
      text: t('Natural gas provides the primary energy input, typically with pilot diesel ignition.') },
    { id: 'diesel', label: t('Diesel'), part: 'fuel',
      text: t('Diesel supplies fuel for compression-ignition combustion.') }
  ]
  return <Blueprint id="bp-thermal" bare={bare} width={W} height={H} parts={parts} modes={modes} initialPart="engine"
    title={t('Illustrative dual-fuel generating set schematic')}
    description={t('Side elevation of a six-cylinder engine driving an alternator, with gas and diesel supply, exhaust through a turbocharger and electrical output to the grid.')}
    words={{ ...words(t), modes: t('Fuel'), note: t('Illustrative schematic, not to scale. Select a number to explore.') }}>
    <Sheet id="thermal" width={W} height={H} label={t('GENSET — SIDE ELEVATION')}
      block={['MCA ENERGIES', t('THERMAL · DUAL-FUEL'), t('SHEET 01 · NTS')]}
      footer={t('ILLUSTRATIVE SCHEMATIC — NOT TO SCALE')} />

    {/* Skid, mounts and dimension line */}
    <g className="bp-solid">
      <rect x="24" y="340" width="616" height="20" rx="1.5" fill="url(#bp-thermal-hatch)"/>
      <path d="M24 346H640" className="bp-thin"/>
      <circle cx="36" cy="350" r="3.5"/><circle cx="628" cy="350" r="3.5"/>
      {[140, 392, 486, 576].map(x => <g key={x}>
        <rect x={x} y={x < 450 ? 312 : 330} width="22" height={x < 450 ? 22 : 4} rx="1"/>
        <path d={`M${x} 334l4 6l4-6l4 6l4-6l6 6`} className="bp-thin"/>
      </g>)}
    </g>
    <g className="bp-dim" aria-hidden="true">
      <path d="M24 376H640M24 370V382M640 370V382M124 372V380M428 372V380M466 372V380M614 372V380"/>
    </g>

    {/* Cooling: radiator, fan and coolant loop */}
    <g data-part="cooling">
      <g className="bp-solid">
        <rect x="36" y="160" width="38" height="10" rx="2"/>
        <rect x="36" y="170" width="38" height="156" fill="url(#bp-thermal-fins)"/>
        <rect x="36" y="326" width="38" height="10" rx="2"/>
        <circle cx="98" cy="248" r="20" className="bp-dashed"/>
      </g>
      <g className="bp-spin" style={{ '--bp-spin': '1.1s', '--ox': '98px', '--oy': '248px' } as CSSProperties}>
        <circle cx="98" cy="248" r="4" className="bp-solid"/>
        {[0, 60, 120, 180, 240, 300].map(a => <path key={a} className="bp-blade"
          d="M98 248c3-6 6-12 4-17c-3 0-6 2-7 5" transform={`rotate(${a} 98 248)`}/>)}
      </g>
      <path className="bp-pipe bp-coolant" d="M124 176H104V164H74M74 332H108V300H124"/>
      <path className="bp-flow bp-coolant bp-slow" d="M124 176H104V164H74M74 332H108V300H124"/>
    </g>

    {/* Fuel supply: gas train and diesel pump into their rails */}
    <g data-part="fuel">
      <g data-mode-dim="gas">
        <path className="bp-pipe bp-gas" d="M16 96H108V120H424"/>
        <path className="bp-flow bp-gas" d="M16 96H108V120H424"/>
        {cylinders.map(x => <path key={x} className="bp-pipe bp-gas" d={`M${x - 8} 120V136`}/>)}
        <path className="bp-solid" d="M44 90L60 102V90L44 102Z"/>
        <text x="16" y="86" className="bp-label bp-gas-text">{t('NATURAL GAS')}</text>
      </g>
      <g data-mode-dim="diesel">
        <path className="bp-pipe bp-diesel" d="M16 114H100V128H424"/>
        <path className="bp-flow bp-diesel" d="M16 114H100V128H424"/>
        {cylinders.map(x => <path key={x} className="bp-pipe bp-diesel" d={`M${x} 128V136`}/>)}
        <circle cx="52" cy="114" r="6" className="bp-solid"/>
        <path d="M49 110v8l7-4z" className="bp-diesel-fill"/>
        <text x="16" y="134" className="bp-label bp-diesel-text">{t('DIESEL')}</text>
      </g>
    </g>

    {/* Exhaust: ports, manifold, turbocharger, stack and plume */}
    <g data-part="exhaust">
      {cylinders.map(x => <path key={x} className="bp-pipe bp-exhaust" d={`M${x + 8} 136V92`}/>)}
      <path className="bp-pipe bp-exhaust bp-heavy" d="M150 92H430"/>
      <path className="bp-flow bp-exhaust" d="M150 92H430M446 76V44"/>
      <g className="bp-solid">
        <rect x="438" y="44" width="16" height="32" rx="1"/>
        <path d="M434 44H458M436 38H456" className="bp-thin"/>
        <circle cx="446" cy="92" r="16"/>
        <path d="M446 92m-10 0a10 10 0 1 1 10 10" className="bp-thin"/>
      </g>
      <g className="bp-spin" style={{ '--bp-spin': '.45s', '--ox': '446px', '--oy': '92px' } as CSSProperties}>
        {[0, 60, 120, 180, 240, 300].map(a => <path key={a} className="bp-blade" d="M446 92V83" transform={`rotate(${a} 446 92)`}/>)}
      </g>
      {[0, 1, 2].map(i => <circle key={i} className="bp-rise" cx={446 + (i - 1) * 4} cy="32" r={3 + i}
        style={{ '--bp-delay': `${-i * .6}s` } as CSSProperties}/>)}
      <text x="462" y="58" className="bp-label bp-exhaust-text">{t('EXHAUST')}</text>
    </g>

    {/* Engine: rocker cover, heads, block, liners, pistons, crank */}
    <g data-part="engine">
      <g className="bp-solid">
        <rect x="128" y="136" width="296" height="12" rx="3"/>
        {cylinders.map(x => <rect key={x} x={x - 20} y="148" width="40" height="22" rx="1.5"/>)}
        <rect x="124" y="166" width="304" height="86" fill="url(#bp-thermal-hatch)"/>
        {cylinders.map(x => <rect key={x} x={x - 17} y="170" width="34" height="80" className="bp-bore"/>)}
        <path d="M124 252H428V292L410 312H142L124 292Z" fill="url(#bp-thermal-hatch)"/>
        <path d="M428 194L458 212V322L428 312Z"/>
      </g>
      <path className="bp-centre" d={`M110 ${CRANK}H624`}/>
      <text x="586" y={CRANK - 6} className="bp-label bp-sheet-text">C/L</text>
      {cylinders.map((x, i) => <g key={x}>
        <circle cx={x} cy={CRANK} r="14" className="bp-thin"/>
        <circle cx={x} cy={CRANK} r="3.5" className="bp-solid"/>
        <g className="bp-spin" style={{ ...delay(i), '--ox': `${x}px`, '--oy': `${CRANK}px`, '--bp-spin': `${CYCLE}s` } as CSSProperties}>
          <path d={`M${x} ${CRANK}V${CRANK - STROKE / 2}`} className="bp-rod"/>
          <circle cx={x} cy={CRANK - STROKE / 2} r="3" className="bp-pin"/>
        </g>
        <g className="bp-stroke" style={{ ...delay(i), '--bp-travel': `${STROKE}px`, '--bp-cycle': `${CYCLE}s` } as CSSProperties}>
          <path d={`M${x} 188V${CRANK - STROKE / 2}`} className="bp-rod"/>
          <rect x={x - 14} y="176" width="28" height="18" rx="2" className="bp-piston"/>
          <path d={`M${x - 14} 180.5h28M${x - 14} 184.5h28`} className="bp-thin"/>
          <circle cx={x} cy="188" r="2" className="bp-pin"/>
        </g>
      </g>)}
    </g>

    {/* Alternator: coupling, stator, spinning rotor, terminal box */}
    <g data-part="alternator">
      <g className="bp-solid">
        <rect x="458" y="262" width="8" height="28"/>
        <path d="M466 216H586Q614 216 614 276Q614 336 586 336H466Z"/>
        <ellipse cx="466" cy="276" rx="10" ry="60"/>
        <rect x="540" y="186" width="56" height="30" rx="2"/>
        {[552, 568, 584].map(x => <circle key={x} cx={x} cy="201" r="3"/>)}
      </g>
      <path className="bp-thin" d={[...Array(10)].map((_, i) => `M${482 + i * 10} 224V328`).join('')}/>
      <circle cx="532" cy="276" r="38" className="bp-dashed"/>
      <g className="bp-spin" style={{ '--bp-spin': `${CYCLE}s`, '--ox': '532px', '--oy': '276px' } as CSSProperties}>
        <circle cx="532" cy="276" r="30" className="bp-rotor"/>
        {[0, 90, 180, 270].map(a => <rect key={a} x="526" y="248" width="12" height="14" rx="2"
          className="bp-pole" transform={`rotate(${a} 532 276)`}/>)}
        <circle cx="532" cy="276" r="5" className="bp-solid"/>
      </g>
    </g>

    {/* Electrical output: terminal box to breaker, transformer and grid */}
    <g data-part="output">
      <path className="bp-pipe bp-output" d="M568 186V120H636M652 120H676V126M676 160V194"/>
      <path className="bp-flow bp-output" d="M568 186V120H636M652 120H676V126M676 160V194"/>
      <g className="bp-solid">
        <rect x="636" y="114" width="16" height="12" rx="1"/>
        <path d="M639 124L649 116" className="bp-thin"/>
        <circle cx="676" cy="136" r="10"/>
        <circle cx="676" cy="150" r="10"/>
      </g>
      <path d="M670 192L676 202L682 192" className="bp-output-fill"/>
      <text x="572" y="112" className="bp-label bp-output-text">{t('AC OUTPUT')}</text>
      <text x="676" y="218" textAnchor="middle" className="bp-label bp-output-text">{t('GRID')}</text>
    </g>
  </Blueprint>
}
