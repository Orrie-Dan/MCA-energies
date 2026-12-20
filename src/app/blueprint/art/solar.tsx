import type { T } from '../sheet'

/**
 * Artwork for the solar schematic, converted from the illustrative prototype
 * 03-solar-and-battery-storage.html (geometry kept; ids became data attributes, labels go
 * through t()). Regenerate rather than hand-edit large changes.
 */
export const SolarLabel = "SYSTEM ARCHITECTURE / AXONOMETRIC"
export const SolarHotspots = []

export function SolarArt({ t }: { t: T }) {
  return <>
    <g className="bp-tr" data-el="sun">
      <ellipse cx="110" cy="68" rx="17" ry="17" fill="#f2c47b" stroke="#f2c47b" fillOpacity=".12"/>
      <ellipse cx="110" cy="68" rx="11" ry="11" fill="#f2c47b" stroke="none"/>
      <path d="M110 43V48M110 88V93M85 68H90M130 68H135M92 50L96 54M128 86L124 82M128 50L124 54M92 86L96 82" stroke="#f2b76b" fill="none" strokeWidth="1.2"/>
    </g>
    <path className="bp-tr" d="M115 51A18 18 0 1 0 126 80A17 17 0 0 1 115 51Z" stroke="#9eb9dc" fill="#9eb9dc" strokeWidth="1.2" opacity="0" data-el="moon"/>
    <g opacity=".45" data-el="rays">
      <path d="M96 90L50 137M110 93L130 137M124 90L220 137" stroke="#f2b76b" fill="none" strokeWidth="1" strokeDasharray="3 5"/>
    </g>
    <path d="M20 162L170 100L312 203L160 269Z M327 234L469 165L620 250L478 321Z" stroke="#496d90" fill="#0c223c" strokeWidth="1" strokeDasharray="3 4"/>
    <g className="bp-tr" data-el="panels">
      <g transform="translate(44 129)">
        <path d="M8 30V48M76 30V48M0 48H84" stroke="#577b9e" fill="none" strokeWidth="1.2"/>
        <path d="M0 0H84L102 34H18Z" stroke="#a0bddd" fill="#173d6b" strokeWidth="1.2"/>
        <path d="M3.6 6.8H87.6" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M7.2 13.6H91.2" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M10.8 20.4H94.8" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M14.4 27.2H98.4" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M14 0L32 34" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M28 0L46 34" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M42 0L60 34" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M56 0L74 34" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M70 0L88 34" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
      </g>
      <g transform="translate(148 129)">
        <path d="M8 30V48M76 30V48M0 48H84" stroke="#577b9e" fill="none" strokeWidth="1.2"/>
        <path d="M0 0H84L102 34H18Z" stroke="#a0bddd" fill="#173d6b" strokeWidth="1.2"/>
        <path d="M3.6 6.8H87.6" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M7.2 13.6H91.2" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M10.8 20.4H94.8" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M14.4 27.2H98.4" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M14 0L32 34" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M28 0L46 34" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M42 0L60 34" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M56 0L74 34" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M70 0L88 34" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
      </g>
      <g transform="translate(70 179)">
        <path d="M8 30V48M76 30V48M0 48H84" stroke="#577b9e" fill="none" strokeWidth="1.2"/>
        <path d="M0 0H84L102 34H18Z" stroke="#a0bddd" fill="#173d6b" strokeWidth="1.2"/>
        <path d="M3.6 6.8H87.6" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M7.2 13.6H91.2" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M10.8 20.4H94.8" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M14.4 27.2H98.4" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M14 0L32 34" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M28 0L46 34" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M42 0L60 34" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M56 0L74 34" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M70 0L88 34" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
      </g>
      <g transform="translate(174 179)">
        <path d="M8 30V48M76 30V48M0 48H84" stroke="#577b9e" fill="none" strokeWidth="1.2"/>
        <path d="M0 0H84L102 34H18Z" stroke="#a0bddd" fill="#173d6b" strokeWidth="1.2"/>
        <path d="M3.6 6.8H87.6" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M7.2 13.6H91.2" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M10.8 20.4H94.8" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M14.4 27.2H98.4" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M14 0L32 34" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M28 0L46 34" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M42 0L60 34" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M56 0L74 34" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
        <path d="M70 0L88 34" stroke="#6b9ac8" fill="none" strokeWidth="0.65"/>
      </g>
    </g>
    <g transform="translate(292 151)">
      <path d="M0 0H47L67 -12H20Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
      <path d="M0 0H47V60H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
      <path d="M47 0L67 -12V48L47 60Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
      <path d="M0 4H47" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
    </g>
    <rect x="301" y="160" width="29" height="20" fill="var(--mca-night)" stroke="#a0bddd"/>
    <path d="M304 171Q309 161 315 171T327 171" stroke="#57d8ad" fill="none" strokeWidth="1.2"/>
    <path d="M301 189H330M301 195H330M301 201H330" stroke="#597d9e" fill="none" strokeWidth="1.2"/>
    <g transform="translate(410 177)">
      <g transform="translate(0 0)">
        <path d="M0 0H102L128 -15H26Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
        <path d="M0 0H102V60H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
        <path d="M102 0L128 -15V45L102 60Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
        <path d="M0 4H102" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
      </g>
      <rect x="8.0" y="9" width="26.0" height="42" fill="#0b1e38" stroke="#789abb"/>
      <path d="M21.0 9V51" stroke="#5d7d9e" fill="none" strokeWidth="1.2"/>
      <path d="M12.0 15H30.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <path d="M12.0 20H30.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <path d="M12.0 25H30.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <path d="M12.0 30H30.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <rect x="37.0" y="9" width="26.0" height="42" fill="#0b1e38" stroke="#789abb"/>
      <path d="M50.0 9V51" stroke="#5d7d9e" fill="none" strokeWidth="1.2"/>
      <path d="M41.0 15H59.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <path d="M41.0 20H59.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <path d="M41.0 25H59.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <path d="M41.0 30H59.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <rect x="66.0" y="9" width="26.0" height="42" fill="#0b1e38" stroke="#789abb"/>
      <path d="M79.0 9V51" stroke="#5d7d9e" fill="none" strokeWidth="1.2"/>
      <path d="M70.0 15H88.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <path d="M70.0 20H88.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <path d="M70.0 25H88.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <path d="M70.0 30H88.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <ellipse cx="90" cy="48" rx="2.5" ry="2.5" fill="#57d8ad" stroke="none"/>
      <ellipse cx="51.50666666666666" cy="-7.5" rx="10.709999999999999" ry="4.5" fill="#0b1e38" stroke="#8daed0"/>
      <g className="bp-fan">
        <path d="M43.346666666666664 -7.5H59.66666666666666 M51.50666666666666 -10.95V-4.05 M45.69266666666666 -10.2L57.32066666666666 -4.800000000000001 M45.69266666666666 -4.800000000000001L57.32066666666666 -10.2" stroke="#789abb" fill="none" strokeWidth="0.9"/>
      </g>
      <ellipse cx="83.12666666666667" cy="-7.5" rx="10.709999999999999" ry="4.5" fill="#0b1e38" stroke="#8daed0"/>
      <g className="bp-fan">
        <path d="M74.96666666666667 -7.5H91.28666666666666 M83.12666666666667 -10.95V-4.05 M77.31266666666667 -10.2L88.94066666666666 -4.800000000000001 M77.31266666666667 -4.800000000000001L88.94066666666666 -10.2" stroke="#789abb" fill="none" strokeWidth="0.9"/>
      </g>
    </g>
    <g transform="translate(379 221)">
      <g transform="translate(0 0)">
        <path d="M0 0H130L165 -20H35Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
        <path d="M0 0H130V77H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
        <path d="M130 0L165 -20V57L130 77Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
        <path d="M0 4H130" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
      </g>
      <rect x="8.0" y="9" width="35.333333333333336" height="59" fill="#0b1e38" stroke="#789abb"/>
      <path d="M25.666666666666668 9V68" stroke="#5d7d9e" fill="none" strokeWidth="1.2"/>
      <path d="M12.0 15H39.333333333333336" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <path d="M12.0 20H39.333333333333336" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <path d="M12.0 25H39.333333333333336" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <path d="M12.0 30H39.333333333333336" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <rect x="46.333333333333336" y="9" width="35.333333333333336" height="59" fill="#0b1e38" stroke="#789abb"/>
      <path d="M64.0 9V68" stroke="#5d7d9e" fill="none" strokeWidth="1.2"/>
      <path d="M50.333333333333336 15H77.66666666666667" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <path d="M50.333333333333336 20H77.66666666666667" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <path d="M50.333333333333336 25H77.66666666666667" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <path d="M50.333333333333336 30H77.66666666666667" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <rect x="84.66666666666667" y="9" width="35.333333333333336" height="59" fill="#0b1e38" stroke="#789abb"/>
      <path d="M102.33333333333334 9V68" stroke="#5d7d9e" fill="none" strokeWidth="1.2"/>
      <path d="M88.66666666666667 15H116.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <path d="M88.66666666666667 20H116.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <path d="M88.66666666666667 25H116.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <path d="M88.66666666666667 30H116.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
      <ellipse cx="118" cy="65" rx="2.5" ry="2.5" fill="#57d8ad" stroke="none"/>
      <ellipse cx="66.26666666666667" cy="-10.0" rx="13.65" ry="6.0" fill="#0b1e38" stroke="#8daed0"/>
      <g className="bp-fan">
        <path d="M55.86666666666667 -10.0H76.66666666666667 M66.26666666666667 -14.600000000000001V-5.3999999999999995 M58.85666666666667 -13.6L73.67666666666666 -6.4 M58.85666666666667 -6.4L73.67666666666666 -13.6" stroke="#789abb" fill="none" strokeWidth="0.9"/>
      </g>
      <ellipse cx="106.56666666666666" cy="-10.0" rx="13.65" ry="6.0" fill="#0b1e38" stroke="#8daed0"/>
      <g className="bp-fan">
        <path d="M96.16666666666666 -10.0H116.96666666666667 M106.56666666666666 -14.600000000000001V-5.3999999999999995 M99.15666666666667 -13.6L113.97666666666666 -6.4 M99.15666666666667 -6.4L113.97666666666666 -13.6" stroke="#789abb" fill="none" strokeWidth="0.9"/>
      </g>
    </g>
    <g transform="translate(603 78) scale(0.7)">
      <path d="M0 0L-30 143H30Z M-9 43H9 M-16 77H16 M-23 110H23 M-30 143L23 110L-16 77L9 43L0 0 M30 143L-23 110L16 77L-9 43 M-8 40H-43L-9 52H9L43 40H8 M-16 77H-50L-17 89H17L50 77H16 M-43 40V54M43 40V54M-50 77V91M50 77V91" stroke="#a0bddd" fill="none" strokeWidth="1.2"/>
    </g>
    <path d="M247 217L278 235L315 214 M339 183H380" stroke="#416889" fill="none" strokeWidth="2"/>
    <path className="bp-dash" d="M247 217L278 235L315 214 M339 183H380" stroke="#f2b76b" fill="none" strokeWidth="2.3" data-el="pvflow"/>
    <path d="M380 183V127H603V178" stroke="#416889" fill="none" strokeWidth="2"/>
    <path className="bp-dash" d="M380 183V127H603V178" stroke="#57d8ad" fill="none" strokeWidth="2.3" data-el="gridflow"/>
    <path d="M380 183V268H379" stroke="#416889" fill="none" strokeWidth="2"/>
    <path className="bp-dash" d="M380 183V268H379" stroke="#57d8ad" fill="none" strokeWidth="2.3" data-el="batteryflow"/>
    <rect x="435" y="330" width="76" height="22" fill="#0a1e37" stroke="#7899bb" rx="3"/>
    <rect x="511" y="337" width="4" height="8" fill="#7899bb" stroke="none"/>
    <rect x="439" y="334" width="14" height="14" fill="#57d8ad" stroke="none" rx="1" data-el="charge0"/>
    <rect x="457" y="334" width="14" height="14" fill="#57d8ad" stroke="none" rx="1" data-el="charge1"/>
    <rect x="475" y="334" width="14" height="14" fill="#57d8ad" stroke="none" rx="1" data-el="charge2"/>
    <rect className="bp-pulse" x="493" y="334" width="14" height="14" fill="#57d8ad" stroke="none" rx="1" data-el="charge3"/>
    <text className="bp-mono" x="65" y="287" fill="#a7bed9" fontSize="9">{t("01 / SOLAR ARRAY")}</text>
    <text className="bp-mono" x="276" y="256" fill="#a7bed9" fontSize="9">{t("02 / INVERTER")}</text>
    <text className="bp-mono" x="413" y="370" fill="#a7bed9" fontSize="9">{t("03 / BESS")}</text>
    <text className="bp-mono" x="552" style={{letterSpacing:0}} y="200" fill="#a7bed9" fontSize="9">{t("04 / GRID & LOAD")}</text>
    <text className="bp-mono" x="65" y="302" fill="#f2b76b" fontSize="9">{t("GENERATING")}</text>
    <text className="bp-mono" x="525" y="344" fill="#57d8ad" fontSize="9">{t("CHARGING")}</text>
    <text className="bp-mono" x="552" y="215" fill="#57d8ad" fontSize="9">{t("SUPPLYING")}</text>
  </>
}
