import { articles } from '../news'
import { hasProjects } from '../projects'
import Tile from "./components/tile";
import Tile2 from "./components/tile2";
import MediaTile from "./components/media-tile";
import MediaTile2 from "./components/media-tile2";
import MediaTile3 from "./components/media-tile3";
import ListRow2 from "./components/list-row2";

import ListRow3 from "./components/list-row3";
import { local, bilingual, documentUrl } from '../local'
import { offices, solutions, models } from '../content'
import type { Locale } from '../catalogue'
import { LocaleLink, Navigation } from '../shell'
import { PageTransitions } from '../page-transitions'
import { SectionFlow } from '../section-flow'
const ListRow2_styles = [
    {  },
    { className: "mt-8" },
    { className: "mt-8" },
    { className: "mt-8" },
    { className: "mt-8" }
];
export function Frame({locale,children}:{locale:Locale;children:React.ReactNode}){
 const {base,t}=local(locale)
 const previews=['hall','plant','engineering','service','grid','engineering']
 const profile=documentUrl(locale,'profile')
 const ListRow_data=[['Home',''],['Solutions','solutions/'],['About us','about/'],['Equipment','equipment/'],['Offices','about/#offices'],['Contact us','contact/']].map(([name,url])=>({label:t(name),href:base+url,target:'_self'}))
 if(hasProjects){
   ListRow_data.splice(4,0,{label:locale==='fr'?'Projets':'Projects',href:base+'projects/',target:'_self'})
   previews.splice(4,0,'plant')
 }
 if(articles.length){
   ListRow_data.splice(5,0,{label:locale==='fr'?'Actualités':'News',href:base+'news/',target:'_self'})
   previews.splice(5,0,'power-poster')
 }
 const ListRow2_data=[ListRow_data[2],{label:t('How we work'),href:base+'solutions/#delivery'},...ListRow_data.slice(4)].map(d=>({...d,label2:d.label}))
 const ListRow3_data=ListRow_data.map(d=>({...d,label2:d.label}))
 return (
    <>
      <div className="h-full block" id="__next">
        {" "}
        <div className="h-full min-h-screen flex flex-col">
          <a className="skip-main" href="#main-content">{locale==="fr" ? "Aller au contenu" : "Skip to content"}</a>
          <main className="block grow" id="main-content" tabIndex={-1}>
{children}
          </main>
          <footer className="block py-12 text-border font-medium bg-color-001 2xl:py-18" data-ditto-id="style-ul-12">
            <div className="block" id="footer">
              <div className="block px-15 max-md:max-w-309.5 max-lg:px-5 2xl:max-w-480" data-ditto-id="style-link-9" id="4d354693-eefe-4fc0-94e9-946f09480524">
                <div className="block text-[1rem] max-lg:[font-size:inherit] 2xl:leading-6">
                  <div className="grid relative items-start gap-4 grid-cols-[290px_870px] max-lg:flex max-lg:flex-col max-lg:grid-cols-[initial] 2xl:grid-cols-[450px_1350px]" data-ditto-id="style-ul-5">
                    <div className="block" data-ditto-id="style-div-71">
                      <div className="w-full max-w-51 block" data-ditto-id="style-ul-2">
                        <a className="inline-flex max-w-full cursor-pointer" data-ditto-id="style-div-72" data-component="link" href={base+""}>
<img src="/reversed.svg" alt="MCA Energies" width="204" height="57"/>
                        </a>
                      </div>
                      <div className="w-1/4 flex mt-8 max-lg:hidden" data-ditto-id="style-div-73">
                        {bilingual && <ul className="block mt-3 mb-6 [list-style-type:disc] list-outside" data-ditto-id="style-div-18">
                          <li className="flex" data-ditto-id="style-ul-6">
<LocaleLink locale={locale} bilingual={bilingual}/>
                          </li>
                        </ul>}
                      </div>
                    </div>
                    <div className="w-217.5 flex justify-between flex-1 grid-cols-[1fr_1fr] max-md:w-68.5 max-md:mt-14 max-lg:flex-col max-md:gap-8 max-md:grid-cols-[initial] md:max-lg:w-182 md:max-lg:grid md:max-lg:mt-16 md:max-lg:gap-4 md:max-lg:grid-cols-[356px_356px] 2xl:w-337.5" data-ditto-id="style-ul-3">
                      <ul className="w-[18.125rem] block col-start-[span_1] col-end-[span_1] [list-style-type:disc] list-outside max-md:w-68.5 max-md:[grid-column-start:initial] max-md:[grid-column-end:initial] md:max-lg:w-89 2xl:w-112.5" data-ditto-id="interaction-div-19">
                        <li className="flex pr-4" data-ditto-id="style-div-19">
                          <a className="block max-w-full text-xl font-normal leading-7 cursor-pointer max-lg:text-[1.125rem]" data-ditto-id="style-div-77" data-component="link" href={base+"equipment/"}>
{t("Equipment")}
                          </a>
                        </li>
                        <li className="flex mt-8 pr-4" data-ditto-id="style-div-20">
                          <a className="block max-w-full text-xl font-normal leading-7 cursor-pointer max-lg:text-[1.125rem]" data-ditto-id="interaction-previous-slide-4" data-component="link" href={base+"solutions/"}>
{t("Solutions")}
                          </a>
                        </li>
                        <li className="flex mt-8 pr-4" data-ditto-id="style-icon-2">
                          <a className="block max-w-full text-xl font-normal leading-7 cursor-pointer max-lg:text-[1.125rem]" data-component="link" href={base+"solutions/#rental"}>
{t("Power rental")}
                          </a>
                        </li>
                      </ul>
                      <ul className="w-[18.125rem] block col-start-[span_1] col-end-[span_1] [list-style-type:disc] list-outside max-md:w-68.5 max-md:[grid-column-start:initial] max-md:[grid-column-end:initial] md:max-lg:w-89 2xl:w-112.5" data-ditto-id="interaction-next-slide-4">
                        {ListRow2_data.map((d, i) => <ListRow2 key={i} d={d} styles={ListRow2_styles[i] ?? ListRow2_styles[1]} />)}
                      </ul>
                      <ul className="w-[18.125rem] block col-span-full [list-style-type:disc] list-outside max-md:w-68.5 max-md:[grid-column-start:initial] max-md:[grid-column-end:initial] md:max-lg:w-182 2xl:w-112.5" data-ditto-id="style-div-116">
                        <li className="flex pr-4 flex-col max-md:mt-6 md:max-lg:mt-16" data-ditto-id="style-div-35">
                          <p className="block mb-6 text-xl font-normal leading-7" data-ditto-id="style-heading-2">
{t("Our offices")}
                          </p>
                          <ul className="flex flex-wrap items-center align-top [list-style-type:disc] list-outside" data-ditto-id="interaction-span-2">
{offices.map(o=><li key={o.city}><a href={base+"contact/#offices"}>{o.city}</a></li>)}
                          </ul>
                          <p className="block mt-11 text-color-002 font-normal leading-[1.375rem] max-lg:leading-[inherit]" data-ditto-id="style-ul-13">
{profile ? <a href={profile} download>{t("Company profile (PDF)")}</a> : <a href={base+"contact/"}>{t("Discuss a project")} →</a>}
                          </p>
                          {bilingual && <div className="hidden min-w-0 mt-8 max-lg:block max-lg:mt-14">
                            <ul className="block mt-3 [list-style-type:disc] list-outside max-lg:mt-0" data-ditto-id="style-ul-4">
                              <li className="flex pr-4">
<LocaleLink locale={locale} bilingual={bilingual}/>
                              </li>
                            </ul>
                          </div>}
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="block" data-ditto-id="style-div-51">
                    <div className="border-t border-solid border-t-color-003 flex relative mt-35 pt-10 justify-between gap-3 max-lg:mt-14 max-lg:py-14 max-lg:flex-col-reverse max-lg:gap-9 max-lg:[justify-content:initial]" data-ditto-id="style-div-22">
                      <div className="flex justify-start font-normal">
                        <p className="block" data-ditto-id="style-splide04-slide02">
{t("© MCA Energies")}
                        </p>
                      </div>
                      <ul className="flex flex-wrap gap-10 font-normal [list-style-type:none] list-outside max-md:flex-col max-md:[flex-wrap:initial] max-md:gap-[initial]" data-ditto-id="style-article-3">
                        {ListRow3_data.map((d, i) => <ListRow3 key={i} d={d} />)}
                      </ul>
                    </div>
                  </div>
                  <div className="h-0 block fixed right-5 bottom-5 left-315 z-1029 rounded-[8.5px] shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px] max-lg:h-14 max-lg:bottom-4 max-md:inset-x-4 max-lg:rounded-lg max-lg:shadow-[var(--clr-3)_0px_4px_16px_0px] md:max-lg:inset-x-13">
                    <nav className="block rounded-full bg-color-001 [backdrop-filter:blur(32px)] max-lg:rounded-lg max-lg:bg-clr-4" aria-label={t("Contact")} id="floating-actions">
                      <ul className="flex justify-center items-center [list-style-type:disc] list-outside" data-ditto-id="interaction-svg-3">
                        <li className="flex flex-1">
                          <a className="w-full h-14 hidden min-w-0 max-w-full p-2 justify-center items-center cursor-pointer max-lg:flex" data-ditto-id="style-svg-5" aria-label={t("Our offices")} href={base+"contact/#offices"}>
                            <svg className="block text-color-001" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
                              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                              <circle cx="12" cy="10" r="2.8" />
                            </svg>
                          </a>
                        </li>
                        <li className="flex flex-1">
                          <a aria-label={t("Project enquiry")} className="w-full h-14 hidden min-w-0 max-w-full p-2 justify-center items-center cursor-pointer max-lg:flex" data-ditto-id="style-div-140" href={base+"contact/#enquiry"}>
                            <svg className="w-auto h-[1.5625rem] block overflow-hidden align-middle text-color-001" data-ditto-id="style-div-117" fill="none" height="25" viewBox="0 0 25 24" width="25" xmlns="http://www.w3.org/2000/svg">
                              <path d="M3.61523 5.1748H21.3848C21.9844 5.17487 22.3252 5.58813 22.3252 5.92871V18.0713C22.3252 18.4119 21.9844 18.8251 21.3848 18.8252H3.61523C3.01561 18.8251 2.6748 18.4119 2.6748 18.0713V5.92871C2.6748 5.58813 3.01561 5.17487 3.61523 5.1748Z" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
                              <path d="M3.5 6L11.6138 13.1679C11.8626 13.3825 12.1762 13.5 12.5 13.5C12.8238 13.5 13.1374 13.3825 13.3862 13.1679L21.5 6" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <svg className="w-[1.5625rem] h-[1.5625rem] hidden overflow-hidden align-middle" fill="none" height="25" viewBox="0 0 25 24" width="25" xmlns="http://www.w3.org/2000/svg" color="currentColor">
                              <path d="M3.61523 5.1748H21.3848C21.9844 5.17487 22.3252 5.58813 22.3252 5.92871V18.0713C22.3252 18.4119 21.9844 18.8251 21.3848 18.8252H3.61523C3.01561 18.8251 2.6748 18.4119 2.6748 18.0713V5.92871C2.6748 5.58813 3.01561 5.17487 3.61523 5.1748Z" fill="var(--mca-night)" stroke="var(--mca-night)" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
                              <path d="M3.5 6L11.6138 13.1679C11.8626 13.3825 12.1762 13.5 12.5 13.5C12.8238 13.5 13.1374 13.3825 13.3862 13.1679L21.5 6" fill="var(--mca-night)" />
                              <path d="M3.5 6L11.6138 13.1679C11.8626 13.3825 12.1762 13.5 12.5 13.5C12.8238 13.5 13.1374 13.3825 13.3862 13.1679L21.5 6" stroke="var(--mca-slate)" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </a>
                        </li>
                      </ul>
                    </nav>
                  </div>
                </div>
              </div>
            </div>
          </footer>
          <div className="menu-scrim" data-menu-close="" aria-hidden="true"/>
          <div className="menu-drawer" id="mobile-links" role="dialog" aria-modal="true" aria-label={t("Menu")} tabIndex={-1} inert>
            <div className="menu-drawer-top">
              <a href={base+""} aria-label="MCA Energies"><img src="/logo.svg" alt="" width="124" height="34"/></a>
            </div>
            <nav aria-label={t("Main Navigation")}>
              <ol className="menu-drawer-links">
                {ListRow_data.map((d,i)=><li key={d.href} style={{'--i':i} as React.CSSProperties}><a href={d.href}><span aria-hidden="true">{String(i+1).padStart(2,'0')}</span>{d.label}
                  <i className="drawer-preview" aria-hidden="true" style={{'--preview':'url(/industrial/'+previews[i]+'.webp)'} as React.CSSProperties}/>
                </a></li>)}
              </ol>
            </nav>
            <div className="menu-drawer-foot">
              <a className="menu-drawer-cta" href={base+'contact/'}>{t("Discuss a project")}</a>
              <LocaleLink locale={locale} bilingual={bilingual}/>
            </div>
          </div>
          <div className="menu-controls">
            {bilingual && <LocaleLink locale={locale} bilingual={bilingual}/>}
            <button className="menu-toggle" aria-controls="mobile-links" aria-expanded="false" aria-label={t("Menu")} data-close-label={t("Close")} type="button">
              <span className="menu-toggle-label" data-open={t("Menu")} data-close={t("Close")} aria-hidden="true"/>
              <span className="menu-toggle-icon" aria-hidden="true"><i/><i/><i/></span>
            </button>
          </div>
        </div>
      </div>
      {" "}
<Navigation/>
<PageTransitions/>
<SectionFlow/>
    </>
  );
}
