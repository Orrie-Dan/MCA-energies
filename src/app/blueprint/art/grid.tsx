import type { T } from '../sheet'

/**
 * Artwork for the grid schematic, converted from the illustrative prototype
 * 04-grid-connection-and-substations.html (geometry kept; ids became data attributes, labels go
 * through t()). Regenerate rather than hand-edit large changes.
 */
export const GridLabel = "SUBSTATION / SYSTEM ARCHITECTURE"
export const GridHotspots = [{"x": 68.0, "y": 126.0, "tx": 68.0, "ty": 166.0}, {"x": 235.0, "y": 75.0, "tx": 235.0, "ty": 115.0}, {"x": 472.0, "y": 141.0, "tx": 452.0, "ty": 190.0}, {"x": 558.0, "y": 63.0, "tx": 584.0, "ty": 95.0}]

export function GridArt({ t }: { t: T }) {
  return <>
    <path d="M28 250L326 78L650 249L352 406Z" stroke="#567695" fill="#0b203b" strokeWidth="0.9" strokeDasharray="4 5"/>
    <g>
      <path d="M28 250l324 171" stroke="#365674" fill="none" strokeWidth="0.55"/>
      <path d="M78 221l324 171" stroke="#365674" fill="none" strokeWidth="0.55"/>
      <path d="M128 192l324 171" stroke="#365674" fill="none" strokeWidth="0.55"/>
      <path d="M178 163l324 171" stroke="#365674" fill="none" strokeWidth="0.55"/>
      <path d="M228 134l324 171" stroke="#365674" fill="none" strokeWidth="0.55"/>
      <path d="M278 105l324 171" stroke="#365674" fill="none" strokeWidth="0.55"/>
      <path d="M328 76l324 171" stroke="#365674" fill="none" strokeWidth="0.55"/>
      <path d="M82 276l298 -172" stroke="#365674" fill="none" strokeWidth="0.55"/>
      <path d="M136 302l298 -172" stroke="#365674" fill="none" strokeWidth="0.55"/>
      <path d="M190 328l298 -172" stroke="#365674" fill="none" strokeWidth="0.55"/>
      <path d="M244 354l298 -172" stroke="#365674" fill="none" strokeWidth="0.55"/>
      <path d="M298 380l298 -172" stroke="#365674" fill="none" strokeWidth="0.55"/>
    </g>
    <g transform="translate(34 166)">
      <path d="M0 0H76L101 -15H25Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
      <path d="M0 0H76V76H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
      <path d="M76 0L101 -15V61L76 76Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
      <path d="M0 4H76" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
    </g>
    <ellipse cx="72" cy="201" rx="21" ry="21" fill="#0b1d35" stroke="#a0bddd"/>
    <path d="M54 201Q63 181 72 201T90 201" stroke="#57d8ad" fill="none" strokeWidth="2"/>
    <g transform="translate(190 172)">
      <g transform="translate(0 0)">
        <path d="M0 0H104L138 -20H34Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
        <path d="M0 0H104V93H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
        <path d="M104 0L138 -20V73L104 93Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
        <path d="M0 4H104" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
      </g>
      <rect x="-12" y="14" width="13" height="68" fill="#10243e" stroke="#7899bb"/>
      <rect x="7" y="14" width="13" height="68" fill="#10243e" stroke="#7899bb"/>
      <rect x="26" y="14" width="13" height="68" fill="#10243e" stroke="#7899bb"/>
      <rect x="45" y="14" width="13" height="68" fill="#10243e" stroke="#7899bb"/>
      <rect x="64" y="14" width="13" height="68" fill="#10243e" stroke="#7899bb"/>
      <rect x="83" y="14" width="13" height="68" fill="#10243e" stroke="#7899bb"/>
      <path d="M115 8L130 -1V62L115 71Z" stroke="#a0bddd" fill="#10243e" strokeWidth="1.2"/>
    </g>
    <path d="M215 167V122" stroke="#a0bddd" fill="none" strokeWidth="3"/>
    <ellipse cx="215" cy="160" rx="7" ry="2.6" fill="#1b3b5b" stroke="#a0bddd"/>
    <ellipse cx="215" cy="153" rx="7" ry="2.6" fill="#1b3b5b" stroke="#a0bddd"/>
    <ellipse cx="215" cy="146" rx="7" ry="2.6" fill="#1b3b5b" stroke="#a0bddd"/>
    <ellipse cx="215" cy="139" rx="7" ry="2.6" fill="#1b3b5b" stroke="#a0bddd"/>
    <ellipse cx="215" cy="132" rx="7" ry="2.6" fill="#1b3b5b" stroke="#a0bddd"/>
    <ellipse cx="215" cy="122" rx="3" ry="3" fill="#a0bddd" stroke="#a0bddd"/>
    <path d="M249 167V122" stroke="#a0bddd" fill="none" strokeWidth="3"/>
    <ellipse cx="249" cy="160" rx="7" ry="2.6" fill="#1b3b5b" stroke="#a0bddd"/>
    <ellipse cx="249" cy="153" rx="7" ry="2.6" fill="#1b3b5b" stroke="#a0bddd"/>
    <ellipse cx="249" cy="146" rx="7" ry="2.6" fill="#1b3b5b" stroke="#a0bddd"/>
    <ellipse cx="249" cy="139" rx="7" ry="2.6" fill="#1b3b5b" stroke="#a0bddd"/>
    <ellipse cx="249" cy="132" rx="7" ry="2.6" fill="#1b3b5b" stroke="#a0bddd"/>
    <ellipse cx="249" cy="122" rx="3" ry="3" fill="#a0bddd" stroke="#a0bddd"/>
    <path d="M283 167V122" stroke="#a0bddd" fill="none" strokeWidth="3"/>
    <ellipse cx="283" cy="160" rx="7" ry="2.6" fill="#1b3b5b" stroke="#a0bddd"/>
    <ellipse cx="283" cy="153" rx="7" ry="2.6" fill="#1b3b5b" stroke="#a0bddd"/>
    <ellipse cx="283" cy="146" rx="7" ry="2.6" fill="#1b3b5b" stroke="#a0bddd"/>
    <ellipse cx="283" cy="139" rx="7" ry="2.6" fill="#1b3b5b" stroke="#a0bddd"/>
    <ellipse cx="283" cy="132" rx="7" ry="2.6" fill="#1b3b5b" stroke="#a0bddd"/>
    <ellipse cx="283" cy="122" rx="3" ry="3" fill="#a0bddd" stroke="#a0bddd"/>
    <g transform="translate(376 201)">
      <path d="M0 0H100L128 -16H28Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
      <path d="M0 0H100V78H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
      <path d="M100 0L128 -16V62L100 78Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
      <path d="M0 4H100" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
    </g>
    <rect x="383" y="209" width="23" height="61" fill="#0a1d35" stroke="#a0bddd"/>
    <rect x="388" y="217" width="13" height="10" fill="#2a4d70" stroke="#a0bddd"/>
    <ellipse cx="394" cy="235" rx="3" ry="3" fill="#57d8ad" stroke="none" data-el="lamp"/>
    <path d="M388 260H401" stroke="#557b9f" fill="none" strokeWidth="1.2"/>
    <rect x="414" y="209" width="23" height="61" fill="#0a1d35" stroke="#a0bddd"/>
    <rect x="419" y="217" width="13" height="10" fill="#2a4d70" stroke="#a0bddd"/>
    <ellipse cx="425" cy="235" rx="3" ry="3" fill="#57d8ad" stroke="none" data-el="lamp"/>
    <path d="M419 260H432" stroke="#557b9f" fill="none" strokeWidth="1.2"/>
    <rect x="445" y="209" width="23" height="61" fill="#0a1d35" stroke="#a0bddd"/>
    <rect x="450" y="217" width="13" height="10" fill="#2a4d70" stroke="#a0bddd"/>
    <ellipse cx="456" cy="235" rx="3" ry="3" fill="#57d8ad" stroke="none" data-el="lamp"/>
    <path d="M450 260H463" stroke="#557b9f" fill="none" strokeWidth="1.2"/>
    <g transform="translate(584 63) scale(1)">
      <path d="M0 0L-30 143H30Z M-9 43H9 M-16 77H16 M-23 110H23 M-30 143L23 110L-16 77L9 43L0 0 M30 143L-23 110L16 77L-9 43 M-8 40H-43L-9 52H9L43 40H8 M-16 77H-50L-17 89H17L50 77H16 M-43 40V54M43 40V54M-50 77V91M50 77V91" stroke="#a0bddd" fill="none" strokeWidth="1.2"/>
    </g>
    <g opacity=".55">
      <g transform="translate(632 39) scale(0.63)">
        <path d="M0 0L-30 143H30Z M-9 43H9 M-16 77H16 M-23 110H23 M-30 143L23 110L-16 77L9 43L0 0 M30 143L-23 110L16 77L-9 43 M-8 40H-43L-9 52H9L43 40H8 M-16 77H-50L-17 89H17L50 77H16 M-43 40V54M43 40V54M-50 77V91M50 77V91" stroke="#a0bddd" fill="none" strokeWidth="1.2"/>
      </g>
    </g>
    <path d="M110 203L147 224L178 206 M283 122H342V167H426V201" stroke="#416889" fill="none" strokeWidth="2"/>
    <path className="bp-dash" d="M110 203L147 224L178 206 M283 122H342V167H426V201" stroke="#57d8ad" fill="none" strokeWidth="2.3"/>
    <path d="M476 240L524 213V117H541" stroke="#416889" fill="none" strokeWidth="2"/>
    <path className="bp-dash" d="M476 240L524 213V117H541" stroke="#57d8ad" fill="none" strokeWidth="2.3" data-mode-only="normal"/>
    <path d="M541 117Q565 135 605 73 M627 117Q648 125 659 73" stroke="#416889" fill="none" strokeWidth="2"/>
    <path className="bp-dash" d="M541 117Q565 135 605 73 M627 117Q648 125 659 73" stroke="#57d8ad" fill="none" strokeWidth="2.3" data-mode-only="normal"/>
    <ellipse cx="524" cy="174" rx="15" ry="15" fill="#0b1d35" stroke="#7e9ebf"/>
    <ellipse cx="524" cy="166" rx="2.5" ry="2.5" fill="#a0bddd" stroke="#a0bddd"/>
    <ellipse cx="524" cy="182" rx="2.5" ry="2.5" fill="#a0bddd" stroke="#a0bddd"/>
    <path d="M524 182V166" stroke="#57d8ad" fill="none" strokeWidth="2.5" data-mode-only="normal"/>
    <path d="M524 182L533 169" stroke="#e95a64" fill="none" strokeWidth="2.5" data-mode-only="isolation"/>
    <text className="bp-mono" x="33" y="261" fill="#a7bed9" fontSize="9">{t("GENERATION")}</text>
    <text className="bp-mono" x="192" y="297" fill="#a7bed9" fontSize="9">{t("POWER TRANSFORMER")}</text>
    <text className="bp-mono" x="377" y="302" fill="#a7bed9" fontSize="9">{t("PROTECTION & SWITCHGEAR")}</text>
    <text className="bp-mono" x="554" y="223" fill="#a7bed9" fontSize="9">{t("TRANSMISSION")}</text>
    <text className="bp-mono" x="33" y="275" fill="#57d8ad" fontSize="9">{t("INPUT")}</text>
    <text className="bp-mono" x="192" y="311" fill="#57d8ad" fontSize="9">{t("VOLTAGE CONVERSION")}</text>
    <text className="bp-mono" x="377" y="316" fill="#57d8ad" fontSize="9">{t("CONNECTED")}</text>
    <text className="bp-mono" x="554" y="237" fill="#57d8ad" fontSize="9">{t("ENERGIZED")}</text>
  </>
}
