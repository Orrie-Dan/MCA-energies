import type { MediaTile2Styles } from "../_styles";
import { cn } from "../../../lib/utils";
export type MediaTile2Data = {
  ariaLabel: string;
  id: string;
  href: string;
  alt: string;
  imgSrc: string;
  description: string;
  label: string;
  label2: string;
  ariahidden?: string;
};
/** A media tile. */
export default function MediaTile2({ d, styles, children }: { children?: React.ReactNode; d: MediaTile2Data; styles: MediaTile2Styles }) {
  return (
    <li className="w-79.5 block relative pr-12 flex-col shrink-0 overflow-hidden [list-style-type:none] max-md:w-[17.9375rem] max-lg:pr-8 md:max-lg:w-170 2xl:w-131 2xl:pr-20" aria-label={d.ariaLabel} aria-roledescription="slide" id={d.id} role="group" aria-hidden={d.ariahidden==='true'||undefined}>
      <article className="h-full flex relative flex-col grow">
        <div className="h-full flex flex-col grow">
          <a className="h-full flex flex-col grow gap-8 cursor-pointer max-lg:gap-6" data-component="link" href={d.href}>
            <div className="w-67.5 block relative rounded-[12.8px] shrink-0 overflow-hidden max-md:w-[15.9375rem] max-lg:rounded-xl md:max-lg:w-162 2xl:w-111 2xl:rounded-[13.5px]">
              <div className="block aspect-[1/1.223] max-lg:aspect-[1/0.7515]">
                <img loading="lazy" decoding="async" className={cn("w-67.5 h-82.5 block absolute max-w-full overflow-clip object-cover aspect-[auto_384/372] align-bottom 2xl:w-111 2xl:h-[33.9375rem]", styles.className)} data-component="image" alt={d.alt} height="372" src={d.imgSrc} width="384" />
              </div>
            </div>
            <div className="block flex-col grow overflow-hidden max-lg:flex">
              <div className="block flex-col grow max-lg:flex">
                <div className="block relative shrink-0">
                  <div className="flex flex-col gap-2 leading-[1.625rem] [word-break:break-word] max-lg:leading-6 2xl:gap-4 2xl:text-[1.0625rem]">
                    <p className="hidden min-w-0 text-muted-foreground [font-family:'Space_Grotesk',_'Space_Grotesk_Fallback',_'Inter_Tight',_'Inter_Tight_Fallback',_system-ui,_-apple-system,_'Segoe_UI',_Roboto,_'Helvetica_Neue',_Arial,_'Noto_Sans',_'Liberation_Sans',_sans-serif,_'Apple_Color_Emoji',_'Segoe_UI_Emoji',_'Segoe_UI_Symbol',_'Noto_Color_Emoji'] text-sm font-medium leading-[1.25rem] tracking-[0.84px] uppercase">
                      {d.description}
                    </p>
                    <div className={cn("min-h-10 relative pr-12 overflow-hidden text-[1.625rem] leading-[2.25rem] line-clamp-3 max-lg:min-h-7 max-lg:pr-6 max-lg:text-2xl max-lg:leading-[2.125rem] 2xl:h-[2.8rem] 2xl:text-[2rem] 2xl:leading-[2.8125rem]", styles.className2)}>
                      {d.label}
                    </div>
                    <div className="overflow-hidden text-muted-foreground text-lg leading-[1.5625rem] line-clamp-4">
                      <div className="overflow-hidden text-[1.0625rem] leading-[1.5rem] line-clamp-3 max-lg:text-base max-lg:leading-[1.375rem]">
                        {d.label2}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </a>
        </div>
        {children}
      </article>
    </li>
  );
}

