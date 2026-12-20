import type { TileStyles } from "../_styles";
import { cn } from "../../../lib/utils";
export type TileData = {
  text: string;
  description: string;
};
/** A content tile. */
export default function Tile({ d, styles }: { d: TileData; styles: TileStyles }) {
  return (
    <div className="h-[6.9rem] min-h-24 flex justify-start items-start grow gap-2 max-md:h-24 md:max-lg:h-[8.4rem] 2xl:h-[10.6875rem]">
      <div className={cn("min-h-24 flex justify-start items-start grow gap-2", styles.className)}>
        <div className="block">
          <div className="flex justify-start items-start text-7xl leading-[5.375rem] max-md:text-[3.5rem] max-md:leading-[4.1875rem] 2xl:text-[7.5rem] 2xl:leading-36">
            <span className="sr-only">{d.text}</span>
            <span className="block" aria-hidden="true" data-home-count={d.text}>{d.text}</span>
          </div>
          <p className="block text-muted-foreground text-base leading-6 uppercase max-md:text-xs max-md:leading-4.5 md:max-lg:[font-size:inherit] 2xl:[font-size:inherit] 2xl:leading-[inherit]">
            {d.description}
          </p>
        </div>
      </div>
    </div>
  );
}
