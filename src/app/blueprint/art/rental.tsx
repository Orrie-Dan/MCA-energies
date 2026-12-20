import type { T } from '../sheet'

/**
 * Artwork for the rental schematic, converted from the illustrative prototype
 * 02-fast-track-power-rental.html (geometry kept; ids became data attributes, labels go
 * through t()). Regenerate rather than hand-edit large changes.
 */
export const RentalLabel = "SITE CONFIGURATION / AXONOMETRIC"
export const RentalHotspots = []

export function RentalArt({ t }: { t: T }) {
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
    <g className="bp-tr" data-module="0">
      <g transform="translate(95 118)">
        <g transform="translate(0 0)">
          <path d="M0 0H160L207 -27H47Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
          <path d="M0 0H160V68H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
          <path d="M160 0L207 -27V41L160 68Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
          <path d="M0 4H160" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
        </g>
        <rect x="8.0" y="9" width="45.333333333333336" height="50" fill="#0b1e38" stroke="#789abb"/>
        <path d="M30.666666666666668 9V59" stroke="#5d7d9e" fill="none" strokeWidth="1.2"/>
        <path d="M12.0 15H49.333333333333336" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M12.0 20H49.333333333333336" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M12.0 25H49.333333333333336" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M12.0 30H49.333333333333336" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <rect x="56.333333333333336" y="9" width="45.333333333333336" height="50" fill="#0b1e38" stroke="#789abb"/>
        <path d="M79.0 9V59" stroke="#5d7d9e" fill="none" strokeWidth="1.2"/>
        <path d="M60.333333333333336 15H97.66666666666667" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M60.333333333333336 20H97.66666666666667" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M60.333333333333336 25H97.66666666666667" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M60.333333333333336 30H97.66666666666667" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <rect x="104.66666666666667" y="9" width="45.333333333333336" height="50" fill="#0b1e38" stroke="#789abb"/>
        <path d="M127.33333333333334 9V59" stroke="#5d7d9e" fill="none" strokeWidth="1.2"/>
        <path d="M108.66666666666667 15H146.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M108.66666666666667 20H146.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M108.66666666666667 25H146.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M108.66666666666667 30H146.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <ellipse cx="148" cy="56" rx="2.5" ry="2.5" fill="#57d8ad" stroke="none"/>
        <ellipse cx="82.86666666666667" cy="-13.5" rx="16.8" ry="8.1" fill="#0b1e38" stroke="#8daed0"/>
        <g className="bp-fan">
          <path d="M70.06666666666668 -13.5H95.66666666666667 M82.86666666666667 -19.71V-7.29 M73.74666666666667 -18.36L91.98666666666668 -8.64 M73.74666666666667 -8.64L91.98666666666668 -18.36" stroke="#789abb" fill="none" strokeWidth="0.9"/>
        </g>
        <ellipse cx="132.46666666666667" cy="-13.5" rx="16.8" ry="8.1" fill="#0b1e38" stroke="#8daed0"/>
        <g className="bp-fan">
          <path d="M119.66666666666667 -13.5H145.26666666666668 M132.46666666666667 -19.71V-7.29 M123.34666666666666 -18.36L141.58666666666667 -8.64 M123.34666666666666 -8.64L141.58666666666667 -18.36" stroke="#789abb" fill="none" strokeWidth="0.9"/>
        </g>
      </g>
      <text className="bp-mono" x="178" textAnchor="end" y="206" fill="#a7bed9" fontSize="9">{t("GENERATION MODULE 01")}</text>
    </g>
    <g className="bp-tr" data-module="1">
      <g transform="translate(185 192)">
        <g transform="translate(0 0)">
          <path d="M0 0H160L207 -27H47Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
          <path d="M0 0H160V68H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
          <path d="M160 0L207 -27V41L160 68Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
          <path d="M0 4H160" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
        </g>
        <rect x="8.0" y="9" width="45.333333333333336" height="50" fill="#0b1e38" stroke="#789abb"/>
        <path d="M30.666666666666668 9V59" stroke="#5d7d9e" fill="none" strokeWidth="1.2"/>
        <path d="M12.0 15H49.333333333333336" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M12.0 20H49.333333333333336" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M12.0 25H49.333333333333336" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M12.0 30H49.333333333333336" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <rect x="56.333333333333336" y="9" width="45.333333333333336" height="50" fill="#0b1e38" stroke="#789abb"/>
        <path d="M79.0 9V59" stroke="#5d7d9e" fill="none" strokeWidth="1.2"/>
        <path d="M60.333333333333336 15H97.66666666666667" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M60.333333333333336 20H97.66666666666667" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M60.333333333333336 25H97.66666666666667" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M60.333333333333336 30H97.66666666666667" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <rect x="104.66666666666667" y="9" width="45.333333333333336" height="50" fill="#0b1e38" stroke="#789abb"/>
        <path d="M127.33333333333334 9V59" stroke="#5d7d9e" fill="none" strokeWidth="1.2"/>
        <path d="M108.66666666666667 15H146.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M108.66666666666667 20H146.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M108.66666666666667 25H146.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M108.66666666666667 30H146.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <ellipse cx="148" cy="56" rx="2.5" ry="2.5" fill="#57d8ad" stroke="none"/>
        <ellipse cx="82.86666666666667" cy="-13.5" rx="16.8" ry="8.1" fill="#0b1e38" stroke="#8daed0"/>
        <g className="bp-fan">
          <path d="M70.06666666666668 -13.5H95.66666666666667 M82.86666666666667 -19.71V-7.29 M73.74666666666667 -18.36L91.98666666666668 -8.64 M73.74666666666667 -8.64L91.98666666666668 -18.36" stroke="#789abb" fill="none" strokeWidth="0.9"/>
        </g>
        <ellipse cx="132.46666666666667" cy="-13.5" rx="16.8" ry="8.1" fill="#0b1e38" stroke="#8daed0"/>
        <g className="bp-fan">
          <path d="M119.66666666666667 -13.5H145.26666666666668 M132.46666666666667 -19.71V-7.29 M123.34666666666666 -18.36L141.58666666666667 -8.64 M123.34666666666666 -8.64L141.58666666666667 -18.36" stroke="#789abb" fill="none" strokeWidth="0.9"/>
        </g>
      </g>
      <text className="bp-mono" x="268" textAnchor="end" y="280" fill="#a7bed9" fontSize="9">{t("GENERATION MODULE 02")}</text>
    </g>
    <g className="bp-tr" data-module="2">
      <g transform="translate(275 266)">
        <g transform="translate(0 0)">
          <path d="M0 0H160L207 -27H47Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
          <path d="M0 0H160V68H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
          <path d="M160 0L207 -27V41L160 68Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
          <path d="M0 4H160" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
        </g>
        <rect x="8.0" y="9" width="45.333333333333336" height="50" fill="#0b1e38" stroke="#789abb"/>
        <path d="M30.666666666666668 9V59" stroke="#5d7d9e" fill="none" strokeWidth="1.2"/>
        <path d="M12.0 15H49.333333333333336" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M12.0 20H49.333333333333336" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M12.0 25H49.333333333333336" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M12.0 30H49.333333333333336" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <rect x="56.333333333333336" y="9" width="45.333333333333336" height="50" fill="#0b1e38" stroke="#789abb"/>
        <path d="M79.0 9V59" stroke="#5d7d9e" fill="none" strokeWidth="1.2"/>
        <path d="M60.333333333333336 15H97.66666666666667" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M60.333333333333336 20H97.66666666666667" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M60.333333333333336 25H97.66666666666667" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M60.333333333333336 30H97.66666666666667" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <rect x="104.66666666666667" y="9" width="45.333333333333336" height="50" fill="#0b1e38" stroke="#789abb"/>
        <path d="M127.33333333333334 9V59" stroke="#5d7d9e" fill="none" strokeWidth="1.2"/>
        <path d="M108.66666666666667 15H146.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M108.66666666666667 20H146.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M108.66666666666667 25H146.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <path d="M108.66666666666667 30H146.0" stroke="#587d9e" fill="none" strokeWidth="0.7"/>
        <ellipse cx="148" cy="56" rx="2.5" ry="2.5" fill="#57d8ad" stroke="none"/>
        <ellipse cx="82.86666666666667" cy="-13.5" rx="16.8" ry="8.1" fill="#0b1e38" stroke="#8daed0"/>
        <g className="bp-fan">
          <path d="M70.06666666666668 -13.5H95.66666666666667 M82.86666666666667 -19.71V-7.29 M73.74666666666667 -18.36L91.98666666666668 -8.64 M73.74666666666667 -8.64L91.98666666666668 -18.36" stroke="#789abb" fill="none" strokeWidth="0.9"/>
        </g>
        <ellipse cx="132.46666666666667" cy="-13.5" rx="16.8" ry="8.1" fill="#0b1e38" stroke="#8daed0"/>
        <g className="bp-fan">
          <path d="M119.66666666666667 -13.5H145.26666666666668 M132.46666666666667 -19.71V-7.29 M123.34666666666666 -18.36L141.58666666666667 -8.64 M123.34666666666666 -8.64L141.58666666666667 -18.36" stroke="#789abb" fill="none" strokeWidth="0.9"/>
        </g>
      </g>
      <text className="bp-mono" x="283" y="354" fill="#a7bed9" fontSize="9">{t("GENERATION MODULE 03")}</text>
    </g>
    <g className="bp-tr" data-from="1">
      <path d="M255 175L315 210L450 132 M345 249L405 284L450 258V132 M435 323L490 291V159" stroke="#557b9f" fill="none" strokeWidth="2"/>
    </g>
    <g className="bp-tr" data-from="1">
      <g transform="translate(450 99)">
        <path d="M0 0H62L100 -22H38Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
        <path d="M0 0H62V60H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
        <path d="M62 0L100 -22V38L62 60Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
        <path d="M0 4H62" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
      </g>
      <rect x="459" y="108" width="17" height="41" fill="#102744" stroke="#a0bddd"/>
      <rect x="484" y="108" width="19" height="41" fill="#102744" stroke="#a0bddd"/>
      <path d="M463 117H471M488 117H498" stroke="#57d8ad" fill="none" strokeWidth="2"/>
      <text className="bp-mono" x="450" y="174" fill="#a7bed9" fontSize="9">{t("DISTRIBUTION")}</text>
    </g>
    <g className="bp-tr" data-from="2">
      <path d="M255 175L315 210L450 132 M345 249L405 284L450 258V132 M435 323L490 291V159 M529 153L581 183L651 143" stroke="#416889" fill="none" strokeWidth="2"/>
      <path className="bp-dash" d="M255 175L315 210L450 132 M345 249L405 284L450 258V132 M435 323L490 291V159 M529 153L581 183L651 143" stroke="#57d8ad" fill="none" strokeWidth="2.3"/>
    </g>
    <g transform="translate(617 86) scale(0.53)">
      <path d="M0 0L-30 143H30Z M-9 43H9 M-16 77H16 M-23 110H23 M-30 143L23 110L-16 77L9 43L0 0 M30 143L-23 110L16 77L-9 43 M-8 40H-43L-9 52H9L43 40H8 M-16 77H-50L-17 89H17L50 77H16 M-43 40V54M43 40V54M-50 77V91M50 77V91" stroke="#a0bddd" fill="none" strokeWidth="1.2"/>
    </g>
    <text className="bp-mono" x="575" y="178" fill="#a7bed9" fontSize="9">{t("SITE LOAD")}</text>
  </>
}
