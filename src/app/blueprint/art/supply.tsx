import type { T } from '../sheet'

/**
 * Artwork for the supply schematic, converted from the illustrative prototype
 * 07-equipment-supply.html (geometry kept; ids became data attributes, labels go
 * through t()). Regenerate rather than hand-edit large changes.
 */
export const SupplyLabel = "CYLINDER MODULE / EXPLODED ASSEMBLY"
export const SupplyHotspots = [{"x": 42.0, "y": 83.0, "tx": 275.0, "ty": 63.0}, {"x": 633.0, "y": 100.0, "tx": 377.0, "ty": 120.0}, {"x": 42.0, "y": 160.0, "tx": 304.0, "ty": 180.0}, {"x": 633.0, "y": 210.0, "tx": 357.0, "ty": 258.0}, {"x": 42.0, "y": 365.0, "tx": 288.0, "ty": 342.0}]

export function SupplyArt({ t }: { t: T }) {
  return <>
    <path className="bp-dash" d="M340 45V390" stroke="#57d8ad" fill="none" strokeWidth="1" opacity=".55"/>
    <path d="M255 55V385M425 55V385M250 385H430M250 379V391M430 379V391" stroke="#496c8f" fill="none" strokeWidth="0.7" strokeDasharray="3 5"/>
    <g className="bp-tr" data-c="liner">
      <path d="M-52 0V65Q0 91 52 65V0Z" stroke="#a0bddd" fill="url(#bp-supply-steel)" strokeWidth="1.2"/>
      <ellipse cx="0" cy="0" rx="52" ry="19" fill="#345674" stroke="#a0bddd"/>
      <ellipse cx="0" cy="0" rx="41" ry="13" fill="var(--mca-night)" stroke="#a0bddd"/>
      <path d="M-41 0V35Q0 55 41 35V0" stroke="#6d90b3" fill="none" strokeWidth="1.2" strokeDasharray="3 3"/>
      <path d="M-52 13Q0 39 52 13 M-52 55Q0 81 52 55 M-43 18V57M-35 22V61M35 22V61M43 18V57" stroke="#a0bddd" fill="none" strokeWidth="1.2"/>
      <ellipse cx="0" cy="-2" rx="58" ry="20" fill="#365b7b" stroke="#a0bddd"/>
      <ellipse cx="0" cy="-2" rx="42" ry="13" fill="var(--mca-night)" stroke="#a0bddd"/>
    </g>
    <g className="bp-tr" data-c="rod">
      <path d="M-12 8L-17 52Q-29 61 -29 77A29 29 0 0 0 29 77Q29 61 17 52L12 8Z" stroke="#a0bddd" fill="url(#bp-supply-steel)" strokeWidth="1.2"/>
      <ellipse cx="0" cy="77" rx="19" ry="19" fill="var(--mca-night)" stroke="#a0bddd"/>
      <path d="M-7 17L-10 53L0 62L10 53L7 17Z" stroke="#5d7d9e" fill="#102744" strokeWidth="1.2"/>
      <ellipse cx="0" cy="0" rx="16" ry="16" fill="#345674" stroke="#a0bddd"/>
      <ellipse cx="0" cy="0" rx="8" ry="8" fill="var(--mca-night)" stroke="#a0bddd"/>
    </g>
    <g className="bp-tr" data-c="piston">
      <path d="M-36 0V45Q0 63 36 45V0Z" stroke="#a0bddd" fill="url(#bp-supply-steel)" strokeWidth="1.2"/>
      <ellipse cx="0" cy="0" rx="36" ry="13" fill="#3a5d7b" stroke="#a0bddd"/>
      <ellipse cx="0" cy="0" rx="19" ry="6" fill="#193653" stroke="#a0bddd"/>
      <path d="M-36 9Q0 27 36 9M-36 16Q0 34 36 16M-36 23Q0 41 36 23" stroke="#071a32" fill="none" strokeWidth="3"/>
      <ellipse cx="0" cy="37" rx="9" ry="7" fill="#0a1d35" stroke="#a0bddd"/>
    </g>
    <g className="bp-tr" data-c="rings">
      <ellipse cx="0" cy="0" rx="37" ry="12" fill="none" stroke="#a0bddd"/>
      <ellipse cx="0" cy="0" rx="31" ry="8" fill="none" stroke="#a0bddd"/>
      <path d="M33 -5L38 -3" stroke="var(--bp-exhaust)" fill="none" strokeWidth="3"/>
      <ellipse cx="0" cy="13" rx="37" ry="12" fill="none" stroke="#a0bddd"/>
      <ellipse cx="0" cy="13" rx="31" ry="8" fill="none" stroke="#a0bddd"/>
      <path d="M33 8L38 10" stroke="var(--bp-exhaust)" fill="none" strokeWidth="3"/>
      <ellipse cx="0" cy="26" rx="37" ry="12" fill="none" stroke="#a0bddd"/>
      <ellipse cx="0" cy="26" rx="31" ry="8" fill="none" stroke="#a0bddd"/>
      <path d="M33 21L38 23" stroke="var(--bp-exhaust)" fill="none" strokeWidth="3"/>
    </g>
    <g className="bp-tr" data-c="head">
      <path d="M-65 -6L25 -24L65 -6L-25 12Z" stroke="#a0bddd" fill="#345674" strokeWidth="1.2"/>
      <path d="M-65 -6V13L-25 31V12Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
      <path d="M-25 12L65 -6V13L-25 31Z" stroke="#a0bddd" fill="url(#bp-supply-steel)" strokeWidth="1.2"/>
      <ellipse cx="-21" cy="-7" rx="15" ry="6" fill="#0a1d35" stroke="#a0bddd"/>
      <ellipse cx="19" cy="-14" rx="15" ry="6" fill="#0a1d35" stroke="#a0bddd"/>
      <ellipse cx="-48" cy="-6" rx="4" ry="2" fill="#0a1d35" stroke="#a0bddd"/>
      <ellipse cx="-25" cy="5" rx="4" ry="2" fill="#0a1d35" stroke="#a0bddd"/>
      <ellipse cx="49" cy="-6" rx="4" ry="2" fill="#0a1d35" stroke="#a0bddd"/>
      <ellipse cx="25" cy="-20" rx="4" ry="2" fill="#0a1d35" stroke="#a0bddd"/>
    </g>
    <g className="bp-tr" data-el="spares">
      <g transform="translate(105 245)">
        <path d="M-22 0V55Q0 68 22 55V0Z" stroke="#a0bddd" fill="url(#bp-supply-steel)" strokeWidth="1.2"/>
        <ellipse cx="0" cy="0" rx="22" ry="9" fill="#2e4f6d" stroke="#a0bddd"/>
        <ellipse cx="0" cy="0" rx="10" ry="4" fill="#0a1d35" stroke="#a0bddd"/>
        <path d="M-17 8V53M-10 11V57M0 12V59M10 11V57M17 8V53" stroke="#6387a9" fill="none" strokeWidth="1.2"/>
        <text className="bp-mono" x="0" y="82" fill="#a7bed9" fontSize="9" textAnchor="middle">{t("FILTER ELEMENT")}</text>
      </g>
      <g transform="translate(565 258)">
        <ellipse cx="0" cy="0" rx="30" ry="16" fill="#345674" stroke="#a0bddd"/>
        <ellipse cx="0" cy="0" rx="18" ry="9" fill="var(--mca-night)" stroke="#a0bddd"/>
        <path d="M-30 0V12Q0 44 30 12V0" stroke="#a0bddd" fill="url(#bp-supply-steel)" strokeWidth="1.2"/>
        <ellipse cx="0" cy="0" rx="30" ry="16" fill="none" stroke="#a0bddd"/>
        <ellipse cx="0" cy="0" rx="18" ry="9" fill="var(--mca-night)" stroke="#a0bddd"/>
        <ellipse cx="-23" cy="0" rx="3" ry="3" fill="#91accb" stroke="#a0bddd"/>
        <ellipse cx="23" cy="0" rx="3" ry="3" fill="#91accb" stroke="#a0bddd"/>
        <ellipse cx="0" cy="-12" rx="3" ry="3" fill="#91accb" stroke="#a0bddd"/>
        <ellipse cx="0" cy="12" rx="3" ry="3" fill="#91accb" stroke="#a0bddd"/>
        <ellipse cx="-16" cy="-8" rx="3" ry="3" fill="#91accb" stroke="#a0bddd"/>
        <ellipse cx="16" cy="8" rx="3" ry="3" fill="#91accb" stroke="#a0bddd"/>
        <text className="bp-mono" x="0" y="50" fill="#a7bed9" fontSize="9" textAnchor="middle">{t("BEARING")}</text>
      </g>
    </g>
    <g className="bp-tr" data-mode-only="exploded">
      <text className="bp-mono" x="59" y="75" fill="#a7bed9" fontSize="9">{t("CYLINDER HEAD")}</text>
      <text className="bp-mono" x="510" y="92" fill="#a7bed9" fontSize="9">{t("PISTON RINGS")}</text>
      <text className="bp-mono" x="59" y="152" fill="#a7bed9" fontSize="9">{t("PISTON ASSEMBLY")}</text>
      <text className="bp-mono" x="504" y="202" fill="#a7bed9" fontSize="9">{t("CONNECTING ROD")}</text>
      <text className="bp-mono" x="59" y="357" fill="#a7bed9" fontSize="9">{t("CYLINDER LINER")}</text>
    </g>
    <g className="bp-tr" opacity="0" data-mode-only="assembled">
      <path d="M402 221H483L507 198H615" stroke="#57d8ad" fill="none" strokeWidth="1" strokeDasharray="3 4"/>
      <text className="bp-mono" x="507" y="190" fill="#57d8ad" fontSize="9">{t("MODULE ASSEMBLY")}</text>
    </g>
  </>
}
