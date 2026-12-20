import type { ReactNode } from "react";
import type { MediaTileStyles } from "../_styles";
import { cn } from "../../../lib/utils";
export type MediaTileData = {
  ariaLabel: string;
  id: string;
  kind?: string;
  href: string;
  kind2?: string;
  imgSrc: string;
  label: string;
  label2: string;
  ariahidden?: string;
  /** Interactive artwork shown in the image box instead of the photo. It sits
      outside the card link, which then wraps only the text. */
  media?: ReactNode;
};
/** A media tile. */
export default function MediaTile({ d, styles }: { d: MediaTileData; styles: MediaTileStyles }) {
  return (
    <li data-media={d.media ? "" : undefined} className={cn("w-79.5 block relative pr-12 flex-col shrink-0 overflow-hidden [list-style-type:none] max-md:w-[17.9375rem] max-lg:pr-8 md:max-lg:w-170 2xl:w-131 2xl:pr-20", styles.className)} id={d.id}>
      <article className={cn("flex relative flex-col grow", styles.className2)}>
        <div className={cn("flex flex-col grow", styles.className3)}>
          {d.media ? <>
          <div className={cn("flex flex-col grow gap-8 max-lg:gap-6", styles.className4)}>
            <div className="block relative rounded-[12.8px] shrink-0 overflow-hidden max-lg:rounded-xl 2xl:rounded-[13.5px] media-tile-media">
              {d.media}
            </div>
            <a className="flex flex-col grow cursor-pointer" data-component={d.kind} href={d.href}>
              <div className={cn("block flex-col grow overflow-hidden max-lg:flex", styles.className8)}>
                <div className={cn("block flex-col grow max-lg:flex", styles.className9)}>
                  <div className={cn("block relative shrink-0", styles.className10)}>
                    <div className={cn("flex flex-col gap-2 leading-[1.625rem] [word-break:break-word] max-lg:leading-6 2xl:gap-4 2xl:text-[1.0625rem]", styles.className11)}>
                      <div className={cn("min-h-10 relative pr-12 overflow-hidden text-[1.625rem] leading-[2.25rem] line-clamp-3 max-lg:min-h-7 max-lg:pr-6 max-lg:text-2xl max-lg:leading-[2.125rem] 2xl:h-[2.8rem] 2xl:text-[2rem] 2xl:leading-[2.8125rem]", styles.className12)}>
                        {d.label}
                      </div>
                      <div className={cn("overflow-hidden text-muted-foreground text-lg leading-[1.5625rem] line-clamp-4", styles.className13)}>
                        <div className={cn("overflow-hidden text-[1.0625rem] leading-[1.5rem] line-clamp-3 max-lg:text-base max-lg:leading-[1.375rem]", styles.className14)}>
                          {d.label2}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </a>
          </div>
          </> : <>
          <a className={cn("flex flex-col grow gap-8 cursor-pointer max-lg:gap-6", styles.className4)} data-component={d.kind} href={d.href}>
            <div className={cn("block relative rounded-[12.8px] shrink-0 overflow-hidden max-lg:rounded-xl 2xl:rounded-[13.5px]", styles.className5)}>
              <div className={cn("block aspect-[1/1.223] max-lg:aspect-[1/0.7515]", styles.className6)}>
                <img loading="lazy" decoding="async" className={cn("w-67.5 h-82.5 block absolute max-w-full overflow-clip object-cover aspect-[auto_384/372] align-bottom", styles.className7)} data-component={d.kind2} alt="" height="372" src={d.imgSrc} width="384" />
              </div>
            </div>
            <div className={cn("block flex-col grow overflow-hidden max-lg:flex", styles.className8)}>
              <div className={cn("block flex-col grow max-lg:flex", styles.className9)}>
                <div className={cn("block relative shrink-0", styles.className10)}>
                  <div className={cn("flex flex-col gap-2 leading-[1.625rem] [word-break:break-word] max-lg:leading-6 2xl:gap-4 2xl:text-[1.0625rem]", styles.className11)}>
                    <div className={cn("min-h-10 relative pr-12 overflow-hidden text-[1.625rem] leading-[2.25rem] line-clamp-3 max-lg:min-h-7 max-lg:pr-6 max-lg:text-2xl max-lg:leading-[2.125rem] 2xl:h-[2.8rem] 2xl:text-[2rem] 2xl:leading-[2.8125rem]", styles.className12)}>
                      {d.label}
                    </div>
                    <div className={cn("overflow-hidden text-muted-foreground text-lg leading-[1.5625rem] line-clamp-4", styles.className13)}>
                      <div className={cn("overflow-hidden text-[1.0625rem] leading-[1.5rem] line-clamp-3 max-lg:text-base max-lg:leading-[1.375rem]", styles.className14)}>
                        {d.label2}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </a>
          </>}
        </div>
      </article>
    </li>
  );
}

