import type { T } from '../sheet'

/**
 * Artwork for the maintenance schematic, converted from the illustrative prototype
 * 05-operation-and-maintenance.html (geometry kept; ids became data attributes, labels go
 * through t()). Regenerate rather than hand-edit large changes.
 */
export const MaintenanceLabel = "GENERATION ASSET / INSPECTION VIEW"
export const MaintenanceHotspots = [{"x": 66.0, "y": 105.0, "tx": 111.0, "ty": 190.0}, {"x": 231.0, "y": 328.0, "tx": 270.0, "ty": 272.0}, {"x": 300.0, "y": 75.0, "tx": 318.0, "ty": 214.0}, {"x": 478.0, "y": 70.0, "tx": 419.0, "ty": 117.0}, {"x": 613.0, "y": 167.0, "tx": 545.0, "ty": 220.0}]

export function MaintenanceArt({ t }: { t: T }) {
  return <>
    <path d="M65 292H559L603 267H109Z" stroke="#a0bddd" fill="#1b3858" strokeWidth="1.2"/>
    <path d="M65 292H559V308H65Z" stroke="#a0bddd" fill="#0e2440" strokeWidth="1.2"/>
    <path d="M559 292L603 267V283L559 308Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
    <path d="M83 296H541" stroke="var(--bp-exhaust)" fill="none" strokeWidth="2"/>
    <g transform="translate(77 153)">
      <path d="M0 0H68L93 -16H25Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
      <path d="M0 0H68V127H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
      <path d="M68 0L93 -16V111L68 127Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
      <path d="M0 4H68" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
    </g>
    <rect x="85" y="163" width="52" height="106" fill="#081b32" stroke="#a0bddd"/>
    <ellipse cx="111" cy="216" rx="24" ry="24" fill="#142d49" stroke="#a0bddd"/>
    <g className="bp-fan">
      <path d="M111 216Q89 190 104 194L116 211Q140 194 134 209L117 220Q134 245 118 239L108 222Q82 237 89 222Z" stroke="#a0bddd" fill="#54799d" strokeWidth="1.2"/>
      <ellipse cx="111" cy="216" rx="5" ry="5" fill="#a0bddd" stroke="#a0bddd"/>
    </g>
    <g transform="translate(180 162)">
      <path d="M0 0H232L266 -19H34Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
      <path d="M0 0H232V103H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
      <path d="M232 0L266 -19V84L232 103Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
      <path d="M0 4H232" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
    </g>
    <rect x="190" y="179" width="212" height="70" fill="#0b2039" stroke="#a0bddd"/>
    <rect x="201" y="190" width="38" height="49" fill="#1e3e5e" stroke="#a0bddd" rx="3"/>
    <ellipse cx="220" cy="214" rx="12" ry="12" fill="#0b1d35" stroke="#a0bddd"/>
    <rect x="250" y="190" width="38" height="49" fill="#1e3e5e" stroke="#a0bddd" rx="3"/>
    <ellipse cx="269" cy="214" rx="12" ry="12" fill="#0b1d35" stroke="#a0bddd"/>
    <rect x="299" y="190" width="38" height="49" fill="#1e3e5e" stroke="#a0bddd" rx="3"/>
    <ellipse cx="318" cy="214" rx="12" ry="12" fill="#0b1d35" stroke="#a0bddd"/>
    <rect x="348" y="190" width="38" height="49" fill="#1e3e5e" stroke="#a0bddd" rx="3"/>
    <ellipse cx="367" cy="214" rx="12" ry="12" fill="#0b1d35" stroke="#a0bddd"/>
    <g transform="translate(186 133)">
      <path d="M0 0H34L46 -9H12Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
      <path d="M0 0H34V26H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
      <path d="M34 0L46 -9V17L34 26Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
      <path d="M0 4H34" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
    </g>
    <rect x="192" y="139" width="22" height="14" fill="#0c2039" stroke="#a0bddd"/>
    <ellipse cx="203" cy="146" rx="4" ry="4" fill="#789abb" stroke="#a0bddd"/>
    <g transform="translate(229 133)">
      <path d="M0 0H34L46 -9H12Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
      <path d="M0 0H34V26H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
      <path d="M34 0L46 -9V17L34 26Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
      <path d="M0 4H34" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
    </g>
    <rect x="235" y="139" width="22" height="14" fill="#0c2039" stroke="#a0bddd"/>
    <ellipse cx="246" cy="146" rx="4" ry="4" fill="#789abb" stroke="#a0bddd"/>
    <g transform="translate(272 133)">
      <path d="M0 0H34L46 -9H12Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
      <path d="M0 0H34V26H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
      <path d="M34 0L46 -9V17L34 26Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
      <path d="M0 4H34" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
    </g>
    <rect x="278" y="139" width="22" height="14" fill="#0c2039" stroke="#a0bddd"/>
    <ellipse cx="289" cy="146" rx="4" ry="4" fill="#789abb" stroke="#a0bddd"/>
    <g transform="translate(315 133)">
      <path d="M0 0H34L46 -9H12Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
      <path d="M0 0H34V26H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
      <path d="M34 0L46 -9V17L34 26Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
      <path d="M0 4H34" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
    </g>
    <rect x="321" y="139" width="22" height="14" fill="#0c2039" stroke="#a0bddd"/>
    <ellipse cx="332" cy="146" rx="4" ry="4" fill="#789abb" stroke="#a0bddd"/>
    <g transform="translate(358 133)">
      <path d="M0 0H34L46 -9H12Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
      <path d="M0 0H34V26H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
      <path d="M34 0L46 -9V17L34 26Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
      <path d="M0 4H34" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
    </g>
    <rect x="364" y="139" width="22" height="14" fill="#0c2039" stroke="#a0bddd"/>
    <ellipse cx="375" cy="146" rx="4" ry="4" fill="#789abb" stroke="#a0bddd"/>
    <path d="M446 203H466V237H446Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
    <path d="M467 175H545Q576 175 576 220Q576 265 545 265H467Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
    <ellipse cx="467" cy="220" rx="13" ry="45" fill="#102744" stroke="#a0bddd"/>
    <ellipse cx="545" cy="220" rx="25" ry="45" fill="#244463" stroke="#a0bddd"/>
    <path d="M483 181V259M494 181V259M505 181V259M516 181V259M527 181V259" stroke="#6284a6" fill="none" strokeWidth="1.2"/>
    <rect x="492" y="150" width="47" height="25" fill="#193653" stroke="#a0bddd"/>
    <path d="M145 177H160V115H391V133 M145 254H160V272H407V250" stroke="#789abb" fill="none" strokeWidth="5"/>
    <path d="M145 175H158V113H391 M145 252H158V270H405" stroke="#c0d5ec" fill="none" strokeWidth="1.2"/>
    <g transform="translate(419 117)">
      <ellipse cx="0" cy="0" rx="23" ry="23" fill="#254664" stroke="#a0bddd"/>
      <ellipse cx="0" cy="0" rx="14" ry="14" fill="#0b2039" stroke="#a0bddd"/>
      <path d="M-14 0H14M0 -14V14M-10 -10L10 10M-10 10L10 -10" stroke="#a0bddd" fill="none" strokeWidth="1.2"/>
      <ellipse cx="0" cy="0" rx="5" ry="5" fill="#92accb" stroke="#a0bddd"/>
      <path d="M0 -23V-37H35V-25H14V-18" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
    </g>
    <g className="bp-scan">
      <rect x="45" y="85" width="45" height="225" fill="url(#bp-maintenance-scan)" stroke="none"/>
      <path d="M90 85V310" stroke="#57d8ad" fill="none" strokeWidth="1.4"/>
    </g>
    <ellipse className="bp-pulse" cx="318" cy="214" rx="5" ry="5" fill="#57d8ad" stroke="none" data-el="enginepoint"/>
    <rect x="22" y="352" width="150" height="36" fill="#0d2441" stroke="#345675" rx="3"/>
    <text className="bp-mono" x="31" y="364" fill="#91accb" fontSize="8">{t("COOLING")}</text>
    <text className="bp-mono" x="31" y="378" fill="#57d8ad" fontSize="9">{t("NORMAL")}</text>
    <path className="bp-dash" d="M101 374l9 -3 9 4 9 -5 9 6 9 -5 9 4 9 -4" stroke="#57d8ad" fill="none" strokeWidth="1.2"/>
    <rect x="184" y="352" width="150" height="36" fill="#0d2441" stroke="#345675" rx="3"/>
    <text className="bp-mono" x="193" y="364" fill="#91accb" fontSize="8">{t("LUBRICATION")}</text>
    <text className="bp-mono" x="193" y="378" fill="#57d8ad" fontSize="9">{t("NORMAL")}</text>
    <path className="bp-dash" d="M263 374l9 -3 9 4 9 -5 9 6 9 -5 9 4 9 -4" stroke="#57d8ad" fill="none" strokeWidth="1.2"/>
    <rect x="346" y="352" width="150" height="36" fill="#0d2441" stroke="#345675" rx="3"/>
    <text className="bp-mono" x="355" y="364" fill="#91accb" fontSize="8">{t("VIBRATION")}</text>
    <text className="bp-mono" x="355" y="378" fill="#57d8ad" fontSize="9">{t("NORMAL")}</text>
    <path className="bp-dash" d="M425 374l9 -3 9 4 9 -5 9 6 9 -5 9 4" stroke="#57d8ad" fill="none" strokeWidth="1.2" data-mode-only="normal"/>
    <path className="bp-dash" d="M425 374l7 -13 7 23 7 -23 7 24 7 -20 7 16 11 -7" stroke="#f2b76b" fill="none" strokeWidth="1.2" data-mode-only="inspect"/>
    <rect x="508" y="352" width="150" height="36" fill="#0d2441" stroke="#345675" rx="3"/>
    <text className="bp-mono" x="517" y="364" fill="#91accb" fontSize="8">{t("ELECTRICAL")}</text>
    <text className="bp-mono" x="517" y="378" fill="#57d8ad" fontSize="9">{t("NORMAL")}</text>
    <path className="bp-dash" d="M587 374l9 -3 9 4 9 -5 9 6 9 -5 9 4 9 -4" stroke="#57d8ad" fill="none" strokeWidth="1.2"/>
  </>
}
