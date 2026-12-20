import type { T } from '../sheet'

/**
 * Artwork for the engineering schematic, converted from the illustrative prototype
 * 06-engineering-and-development.html (geometry kept; ids became data attributes, labels go
 * through t()). Regenerate rather than hand-edit large changes.
 */
export const EngineeringLabel = "PROJECT DEVELOPMENT / AXONOMETRIC"
export const EngineeringHotspots = []

export function EngineeringArt({ t }: { t: T }) {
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
    <path d="M80 224L286 105L459 205L253 324Z M330 105L400 65L486 115L416 155Z M460 221L535 178L610 221L535 264Z" stroke="#8ca9c7" fill="#122d48" strokeWidth="1" strokeDasharray="5 4"/>
    <path d="M65 245L253 353L479 223" stroke="#54799d" fill="none" strokeWidth="13" opacity=".3"/>
    <path d="M65 245L253 353L479 223" stroke="#7e9ebf" fill="none" strokeWidth="1" strokeDasharray="5 5"/>
    <g className="bp-tr" data-from="1">
      <path d="M91 219L286 106L447 199L252 312Z" stroke="#8eacc9" fill="#203b56" strokeWidth="1.2"/>
      <path d="M91 219V229L252 322V312Z M252 312L447 199V209L252 322Z" stroke="#a0bddd" fill="#142d46" strokeWidth="1.2"/>
      <path d="M130 204l86 -50 39 23 -86 50Z" stroke="#6f90b2" fill="#2b4965" strokeWidth="1.2"/>
      <path d="M181 234l86 -50 39 23 -86 50Z" stroke="#6f90b2" fill="#2b4965" strokeWidth="1.2"/>
      <path d="M232 264l86 -50 39 23 -86 50Z" stroke="#6f90b2" fill="#2b4965" strokeWidth="1.2"/>
      <path d="M337 104L401 67L480 113L416 150Z M467 221L535 182L603 221L535 260Z" stroke="#a0bddd" fill="#203b56" strokeWidth="1.2"/>
    </g>
    <g className="bp-tr" data-from="2">
      <g transform="translate(132 176)">
        <path d="M0 0H72L91 -11H19Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
        <path d="M0 0H72V26H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
        <path d="M72 0L91 -11V15L72 26Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
        <path d="M0 4H72" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
      </g>
      <rect x="137" y="182" width="42" height="14" fill="#0b2039" stroke="#a0bddd"/>
      <ellipse cx="193" cy="189" rx="9" ry="10" fill="#294967" stroke="#a0bddd"/>
      <path d="M144 182v14" stroke="#789abb" fill="none" strokeWidth="0.9"/>
      <path d="M154 182v14" stroke="#789abb" fill="none" strokeWidth="0.9"/>
      <path d="M164 182v14" stroke="#789abb" fill="none" strokeWidth="0.9"/>
      <path d="M174 182v14" stroke="#789abb" fill="none" strokeWidth="0.9"/>
      <g transform="translate(278 130)">
        <path d="M0 0H55L74 -11H19Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
        <path d="M0 0H55V26H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
        <path d="M55 0L74 -11V15L55 26Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
        <path d="M0 4H55" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
      </g>
      <ellipse cx="298" cy="125" rx="12" ry="5" fill="#0a1d35" stroke="#a0bddd"/>
      <ellipse cx="326" cy="125" rx="12" ry="5" fill="#0a1d35" stroke="#a0bddd"/>
      <g transform="translate(183 206)">
        <path d="M0 0H72L91 -11H19Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
        <path d="M0 0H72V26H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
        <path d="M72 0L91 -11V15L72 26Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
        <path d="M0 4H72" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
      </g>
      <rect x="188" y="212" width="42" height="14" fill="#0b2039" stroke="#a0bddd"/>
      <ellipse cx="244" cy="219" rx="9" ry="10" fill="#294967" stroke="#a0bddd"/>
      <path d="M195 212v14" stroke="#789abb" fill="none" strokeWidth="0.9"/>
      <path d="M205 212v14" stroke="#789abb" fill="none" strokeWidth="0.9"/>
      <path d="M215 212v14" stroke="#789abb" fill="none" strokeWidth="0.9"/>
      <path d="M225 212v14" stroke="#789abb" fill="none" strokeWidth="0.9"/>
      <g transform="translate(329 160)">
        <path d="M0 0H55L74 -11H19Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
        <path d="M0 0H55V26H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
        <path d="M55 0L74 -11V15L55 26Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
        <path d="M0 4H55" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
      </g>
      <ellipse cx="349" cy="155" rx="12" ry="5" fill="#0a1d35" stroke="#a0bddd"/>
      <ellipse cx="377" cy="155" rx="12" ry="5" fill="#0a1d35" stroke="#a0bddd"/>
      <g transform="translate(234 236)">
        <path d="M0 0H72L91 -11H19Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
        <path d="M0 0H72V26H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
        <path d="M72 0L91 -11V15L72 26Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
        <path d="M0 4H72" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
      </g>
      <rect x="239" y="242" width="42" height="14" fill="#0b2039" stroke="#a0bddd"/>
      <ellipse cx="295" cy="249" rx="9" ry="10" fill="#294967" stroke="#a0bddd"/>
      <path d="M246 242v14" stroke="#789abb" fill="none" strokeWidth="0.9"/>
      <path d="M256 242v14" stroke="#789abb" fill="none" strokeWidth="0.9"/>
      <path d="M266 242v14" stroke="#789abb" fill="none" strokeWidth="0.9"/>
      <path d="M276 242v14" stroke="#789abb" fill="none" strokeWidth="0.9"/>
      <g transform="translate(380 190)">
        <path d="M0 0H55L74 -11H19Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
        <path d="M0 0H55V26H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
        <path d="M55 0L74 -11V15L55 26Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
        <path d="M0 4H55" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
      </g>
      <ellipse cx="400" cy="185" rx="12" ry="5" fill="#0a1d35" stroke="#a0bddd"/>
      <ellipse cx="428" cy="185" rx="12" ry="5" fill="#0a1d35" stroke="#a0bddd"/>
      <g transform="translate(392 76)">
        <path d="M-22 0V53Q0 68 22 53V0Z" stroke="#a0bddd" fill="#17334f" strokeWidth="1.2"/>
        <ellipse cx="0" cy="0" rx="22" ry="10" fill="#284a6b" stroke="#a0bddd"/>
        <path d="M-22 40Q0 54 22 40M-22 23Q0 37 22 23" stroke="#587d9e" fill="none" strokeWidth="1.2"/>
        <path d="M-4 -10V-18H10V-10" stroke="#a0bddd" fill="none" strokeWidth="1.2"/>
      </g>
      <g transform="translate(442 105)">
        <path d="M-22 0V53Q0 68 22 53V0Z" stroke="#a0bddd" fill="#17334f" strokeWidth="1.2"/>
        <ellipse cx="0" cy="0" rx="22" ry="10" fill="#284a6b" stroke="#a0bddd"/>
        <path d="M-22 40Q0 54 22 40M-22 23Q0 37 22 23" stroke="#587d9e" fill="none" strokeWidth="1.2"/>
        <path d="M-4 -10V-18H10V-10" stroke="#a0bddd" fill="none" strokeWidth="1.2"/>
      </g>
      <g transform="translate(485 189)">
        <path d="M0 0H73L95 -13H22Z" stroke="#a0bddd" fill="#234362" strokeWidth="1.2"/>
        <path d="M0 0H73V48H0Z" stroke="#a0bddd" fill="#102744" strokeWidth="1.2"/>
        <path d="M73 0L95 -13V35L73 48Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2"/>
        <path d="M0 4H73" stroke="var(--bp-exhaust)" fill="none" strokeWidth="1.8"/>
      </g>
      <rect x="493" y="197" width="17" height="32" fill="#0a1d35" stroke="#a0bddd"/>
      <rect x="513" y="197" width="17" height="32" fill="#0a1d35" stroke="#a0bddd"/>
      <rect x="533" y="197" width="17" height="32" fill="#0a1d35" stroke="#a0bddd"/>
    </g>
    <g className="bp-tr" data-from="1">
      <path d="M91 219V146 M252 312V239 M447 199V126 M286 106V33 M156 257V184L351 71V144 M221 295V222L416 109V182 M91 146L286 33 M156 184L351 71 M221 222L416 109 M252 239L447 126 M91 146L156 184L221 222L252 239 M286 33L351 71L416 109L447 126" stroke="#a0bddd" fill="none" strokeWidth="1.4"/>
      <path d="M91 146L156 257 M156 184L91 219 M252 239L447 199" stroke="#587d9e" fill="none" strokeWidth="0.8"/>
    </g>
    <g className="bp-tr" data-from="2">
      <path d="M171 99L286 33L447 126L332 192Z" stroke="#a0bddd" fill="#284a6b" strokeWidth="1.2" fillOpacity=".80"/>
      <path d="M171 99L332 192 M194 86L355 179 M217 73L378 166 M240 60L401 153 M263 47L424 140" stroke="#6e91b2" fill="none" strokeWidth="0.7"/>
      <path d="M447 126V199L408 221V148Z" stroke="#a0bddd" fill="#193653" strokeWidth="1.2" fillOpacity=".65"/>
      <path d="M447 130L408 152" stroke="var(--bp-exhaust)" fill="none" strokeWidth="2"/>
    </g>
    <g className="bp-tr" data-from="3">
      <path d="M301 269L362 304L530 207L600 167" stroke="#416889" fill="none" strokeWidth="2"/>
      <path className="bp-dash" d="M301 269L362 304L530 207L600 167" stroke="#57d8ad" fill="none" strokeWidth="2.3"/>
      <path d="M416 150L380 171L356 158" stroke="#597d9e" fill="none" strokeWidth="2"/>
      <g transform="translate(600 105) scale(0.53)">
        <path d="M0 0L-30 143H30Z M-9 43H9 M-16 77H16 M-23 110H23 M-30 143L23 110L-16 77L9 43L0 0 M30 143L-23 110L16 77L-9 43 M-8 40H-43L-9 52H9L43 40H8 M-16 77H-50L-17 89H17L50 77H16 M-43 40V54M43 40V54M-50 77V91M50 77V91" stroke="#a0bddd" fill="none" strokeWidth="1.2"/>
      </g>
    </g>
    <text className="bp-mono" x="24" y="118" fill="#a7bed9" fontSize="9">{t("01 / PLANT DESIGN")}</text>
    <text className="bp-mono" x="450" y="61" fill="#a7bed9" fontSize="9">{t("02 / AUXILIARIES")}</text>
    <text className="bp-mono" x="480" y="295" fill="#a7bed9" fontSize="9">{t("03 / DISTRIBUTION")}</text>
    <text className="bp-mono" x="23" y="374" fill="#a7bed9" fontSize="9">{t("04 / SITE DEVELOPMENT")}</text>
    <path d="M116 114L160 145 M472 66L442 105 M531 283V253 M142 369L193 319" stroke="#6d8dac" fill="none" strokeWidth="0.8" strokeDasharray="3 4"/>
  </>
}
