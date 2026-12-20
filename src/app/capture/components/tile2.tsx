export type Tile2Data = {
  text: string;
  description: string;
};
/** A content tile. */
export default function Tile2({ d }: { d: Tile2Data }) {
  return (
    <div className="flex max-w-full flex-col grow">
      <article className="h-full flex relative py-12 px-10 rounded-xl flex-col justify-between grow bg-surface-3 max-lg:py-8 max-lg:px-6 max-lg:grow-[initial] 2xl:pt-10 2xl:pb-16">
        <div className="block">
          <div className="block mb-[8.5px] text-[1.625rem] leading-[2.25rem] max-lg:mb-2 max-lg:text-2xl max-lg:leading-[2.125rem] 2xl:mb-[0.5625rem] 2xl:text-[2rem] 2xl:leading-[2.8125rem]">
            {d.text}
          </div>
          <div className="block pt-6 text-muted-foreground text-[1.1875rem] leading-[1.6875rem] max-lg:pt-4 max-lg:text-lg max-lg:leading-[1.5625rem] 2xl:text-xl 2xl:leading-7">
            <p className="block">
              {d.description}
            </p>
          </div>
        </div>
        <p className="block mt-8" />
      </article>
    </div>
  );
}
