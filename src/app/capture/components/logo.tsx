import type { ReactNode } from "react";
import type { LogoStyles } from "../_styles";
import { cn } from "../../../lib/utils";
export type LogoData = {
  ariaLabel: string;
  href: string;
  height: string;
  viewBox: string;
  width: string;
  icon: ReactNode;
};
/** A logo. */
export default function Logo({ d, styles }: { d: LogoData; styles: LogoStyles }) {
  return (
    <li className={cn("flex [list-style-type:none] max-lg:pr-4", styles.className)}>
      <a className={cn("flex max-w-full text-[0rem] font-normal leading-0 cursor-pointer max-lg:leading-7", styles.className2)} data-component="link" aria-label={d.ariaLabel} href={d.href} rel="noopener noreferrer" target="_blank">
        <svg className={cn("w-auto block overflow-hidden align-middle", styles.className3)} data-component="icon" height={d.height} viewBox={d.viewBox} width={d.width} xmlns="http://www.w3.org/2000/svg" fill="currentColor">{d.icon}</svg>
      </a>
    </li>
  );
}
