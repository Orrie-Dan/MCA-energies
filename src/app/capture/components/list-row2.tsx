import type { ListRow2Styles } from "../_styles";
import { cn } from "../../../lib/utils";
export type ListRow2Data = {
  href: string;
  label?: string;
  label2: string;
  rel?: string;
  target?: string;
};
/** A list row. */
export default function ListRow2({ d, styles }: { d: ListRow2Data; styles: ListRow2Styles }) {
  return (
    <li className={cn("flex pr-4", styles.className)}>
      <a className="block max-w-full text-xl font-normal leading-7 cursor-pointer max-lg:text-[1.125rem]" data-component="link" href={d.href} title={d.label} rel={d.rel} target={d.target}>
        {d.label2}
      </a>
    </li>
  );
}
