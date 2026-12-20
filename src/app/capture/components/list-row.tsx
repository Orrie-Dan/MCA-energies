import type { ListRowStyles } from "../_styles";
import { cn } from "../../../lib/utils";
export type ListRowData = {
  href: string;
  target: string;
  label: string;
};
/** A list row. */
export default function ListRow({ d, styles }: { d: ListRowData; styles: ListRowStyles }) {
  return (
    <li className="list-item max-lg:hidden">
      <a className="h-14.5 flex py-3 px-3.5 items-center cursor-pointer max-lg:hidden" data-component="link" href={d.href} target={d.target}>
        <span className="flex justify-start items-center grow gap-4 max-lg:hidden">
          <span className={cn("flex max-lg:hidden", styles.className)}>
            {d.label}
          </span>
        </span>
      </a>
    </li>
  );
}
