import { HeroPlayback } from './hero-playback'
import EquipmentViewer from "../equipment-viewer"
import HomeCarousels from "./home-carousels"
import ListRow from "./components/list-row";
import Tile from "./components/tile";
import Tile2 from "./components/tile2";
import MediaTile from "./components/media-tile";
import MediaTile2 from "./components/media-tile2";
import ProcessDial from "./process-dial";
import OfficeMap from "./office-map";
import ListRow2 from "./components/list-row2";

import ListRow3 from "./components/list-row3";
import { local, bilingual, documentUrl } from '../local'
import { offices, solutions, models } from '../content'
import type { Locale } from '../catalogue'
import { LocaleLink, Navigation } from '../shell'
import { SolutionBlueprint } from '../blueprint/solutions'
const Tile_styles = [
    { className: "h-full" },
    { className: "h-[6.9rem] max-md:h-24 2xl:h-[10.6875rem]" },
    { className: "h-[6.9rem] max-md:h-24 2xl:h-[10.6875rem]" },
    { className: "h-[6.9rem] max-md:h-24 2xl:h-[10.6875rem]" }
];
const MediaTile_styles = [
    { className2: "h-full", className3: "h-full", className4: "h-full", className5: "w-67.5 max-md:w-[15.9375rem] md:max-lg:w-162 2xl:w-111", className7: "max-md:w-[15.9375rem] max-md:h-48 md:max-lg:w-162 md:max-lg:h-[30.4375rem] 2xl:w-111 2xl:h-[33.9375rem]", className9: "h-full", className10: "h-full", className11: "h-full", className12: "h-[4.55rem] max-md:h-[4.2rem] md:max-lg:h-[2.1rem]" },
    { className2: "h-full", className3: "h-full", className4: "h-full", className5: "w-67.5 max-md:w-[15.9375rem] md:max-lg:w-162 2xl:w-111", className7: "max-md:w-[15.9375rem] max-md:h-48 md:max-lg:w-162 md:max-lg:h-[30.4375rem] 2xl:w-111 2xl:h-[33.9375rem]", className12: "h-10 max-lg:h-[2.1rem]" },
    { className2: "h-full", className3: "h-full", className4: "h-full", className5: "w-67.5 max-md:w-[15.9375rem] md:max-lg:w-162 2xl:w-111", className7: "2xl:w-111 2xl:h-[33.9375rem]", className12: "h-10 max-lg:h-[2.1rem]" },
    { className2: "h-full", className3: "h-full", className4: "h-full", className5: "w-67.5 max-md:w-[15.9375rem] md:max-lg:w-162 2xl:w-111", className7: "2xl:w-111 2xl:h-[33.9375rem]", className12: "h-10 max-lg:h-[2.1rem]" },
    { className2: "h-full", className3: "h-full", className4: "h-full", className5: "w-67.5 max-md:w-[15.9375rem] md:max-lg:w-162 2xl:w-111", className7: "2xl:w-111 2xl:h-[33.9375rem]", className12: "h-10 max-lg:h-[2.1rem]" },
];
const MediaTile2_styles = [
    { className: "max-md:w-[15.9375rem] max-md:h-48 md:max-lg:w-162 md:max-lg:h-[30.4375rem]", className2: "h-[4.55rem] max-md:h-[4.2rem] md:max-lg:h-[2.1rem]" },
    { className: "max-md:w-[15.9375rem] max-md:h-48 md:max-lg:w-162 md:max-lg:h-[30.4375rem]", className2: "h-[4.55rem] max-md:h-[4.2rem] md:max-lg:h-[2.1rem]" },
    { className2: "h-10 max-lg:h-[2.1rem]" },
    { className2: "h-10 max-lg:h-[2.1rem]" }
];
const MediaTile3_styles = [
    { className: "max-md:w-[15.9375rem] max-md:h-48 md:max-lg:w-162 md:max-lg:h-[30.4375rem]", className2: "h-full", className5: "max-md:h-[4.2rem]" },
    { className: "max-md:w-[15.9375rem] max-md:h-48 md:max-lg:w-162 md:max-lg:h-[30.4375rem]", className2: "h-full", className3: "h-full", className4: "h-full", className5: "max-md:h-[6.3rem]" },
    { className5: "max-md:h-[4.2rem]" }
];
export function CapturedHome({locale}:{locale:Locale}){
 const {base,t,items}=local(locale)
 const Tile_data=[['7','Power solutions'],['7','Products'],['5','Delivery models'],['2','Offices']].map(([text,description])=>({text,description:t(description)}))
 const Tile2_data=[
  ['Design','We use your daily load profile and peak demand to size the plant. Local fuel supplies and grid access guide equipment selection.'],
  ['Deliver','We source and transport the equipment, oversee installation and test the complete plant under load before handover.'],
  ['Operate','We monitor generator performance, schedule maintenance around production and source spare parts for servicing and overhauls.']
 ].map(([text,description])=>({text:t(text),description:t(description)}))
 const serviceCopy=[
  "Start on diesel and switch to dual-fuel operation when gas is available.",
  "Use containerised generators while a permanent plant is under construction.",
  "Use solar panels and batteries together to reduce diesel use at remote sites.",
  "Connect power plants to the grid with transformers, switchgear and substations."
]
 const MediaTile_data=solutions.slice(0,5).map((v,i)=>({
   ariaLabel:(i+1)+' of 5',id:'splide01-slide0'+(i+1),kind:'link',kind2:'image',
   href:base+'solutions/#'+v.id,imgSrc:'/'+v.image+'.webp',label:t(v.title),label2:t(serviceCopy[i] || v.summary),
   media:<SolutionBlueprint id={v.id} t={t} bare/>
 }))
 const featured=items.filter(p=>p.featured||p.id==='transformers')
 const MediaTile2_data=featured.map((p,i)=>({
   ariaLabel:(i+1)+' of 4',id:'splide02-slide0'+(i+1),href:base+'equipment/#'+p.id,alt:p.renderAlt,
   imgSrc:p.render+'-960.webp',description:p.name,label:p.name,label2:p.id==="solar" && !p.edited ? t("Store surplus solar power in batteries to supply your site after sunset.") : p.application
 }))
 const modelCopy=[
  "MCA builds, owns and runs the plant. You pay for the electricity you use.",
  "MCA builds the plant, operates it for an agreed period and then transfers it to the State."
]
 const modelTags=['You buy the power','Transfer to the State','Turnkey build','Rent capacity','We run your plant']
 const dialSteps=models.map(([name,text],i)=>({
   image:['/plant.webp','/grid.webp','/engineering.webp','/container.webp','/service.webp'][i],tag:t(modelTags[i]),name:t(name),text:t(modelCopy[i] || text)
 }))
 return (<>
            <div className="h-full block overflow-hidden" id="content">
              <div className="home-hero block relative z-0 mb-22 overflow-hidden max-lg:mb-10" data-ditto-id="style-source" id="322df2e7-3e6e-41dd-bcd9-d19120ba0643">
                <div className="flex relative justify-start items-center max-lg:justify-center" data-ditto-id="style-source-3">
                  <div className="w-full block">
                    <div className="absolute inset-0">
                      <div className="absolute inset-0 overflow-hidden">
                        <div className="h-full block absolute top-0 inset-x-0">
                          <div className="h-full block absolute top-0 inset-x-0">
                            <div className="block rounded-md overflow-hidden 2xl:rounded-[18px]">
                              <div className="mca-home-photo">
                                <picture>
                                <source media="(min-width: 768px), (min-resolution: 1.5dppx)" srcSet="/1920.webp" />
                                <img src="/960.webp" width="960" height="320" alt="" fetchPriority="high" />
                                </picture>
                                <HeroPlayback/>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="block px-15 max-md:max-w-309.5 max-lg:px-5 2xl:max-w-480">
                      <div className="home-hero-copy flex relative z-10 max-w-137.5 flex-col justify-center text-left max-lg:max-w-none 2xl:max-w-207.5">
                        <div className="block mb-4 max-md:max-w-309.5 2xl:max-w-480">
                          <div className="block" data-ditto-id="style-link-6">
                            <div className="block">
                              <h1 className="block max-w-150 mb-[8.5px] text-border text-8xl leading-[7.1875rem] max-lg:mb-2 max-lg:text-5xl max-lg:leading-14.5 max-lg:max-w-none 2xl:mb-[0.5625rem] 2xl:text-[7.5rem] 2xl:leading-36" data-component="heading">
                                <span className="inline">
{t("Power for West Africa")}
                                </span>
                              </h1>
                              <div className="block my-12 text-border text-xl leading-7 [word-break:break-word] max-lg:my-10 max-lg:text-lg max-lg:leading-[1.6875rem]" data-ditto-id="style-span">
                                <div className="block">
                                  <p className="block mb-6">
{t("MCA Energies designs, builds and operates power plants for utilities, mines and industrial sites.")}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex min-w-0 flex-wrap justify-start items-center gap-8 max-md:min-w-4/5 max-lg:gap-6" data-ditto-id="style-div-93">
                          <a className="h-12 min-h-12 border-2 border-solid border-clr-1 flex relative px-6 rounded-[25.5px] justify-center items-center gap-3 align-middle text-[1.125rem] font-semibold text-center whitespace-nowrap text-nowrap bg-border [background-size:70%_100%] [background-position:-300%_50%] bg-no-repeat [background-origin:border-box] shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px] cursor-pointer max-lg:h-11 max-lg:min-h-11 max-lg:px-5 max-lg:rounded-3xl max-lg:[font-size:inherit] max-md:[white-space:inherit] max-md:[text-wrap:initial] 2xl:rounded-[27px] 2xl:[font-size:inherit]" data-ditto-id="style-div-129" data-component="link" href={base+"equipment/"}>
                            <span className="block">
{t("View equipment")}
                            </span>
                            <span className="w-6 h-6 block relative overflow-hidden">
                              <svg className="w-auto h-6 block absolute right-0 overflow-hidden align-middle" data-ditto-id="style-span-17" data-component="image" fill="none" height="24" viewBox="0 0 69 24" width="69" xmlns="http://www.w3.org/2000/svg">
                                <path d="M2 12L20 12" stroke="currentColor" strokeWidth="2" />
                                <path d="M13 4L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L13 20" stroke="currentColor" strokeWidth="2" />
                                <path d="M47 12L65 12" stroke="currentColor" strokeWidth="2" />
                                <path d="M58 4L65.2929 11.2929C65.6834 11.6834 65.6834 12.3166 65.2929 12.7071L58 20" stroke="currentColor" strokeWidth="2" />
                              </svg>
                            </span>
                          </a>
                          <a className="h-12 min-h-12 border-2 border-solid border-border flex relative px-6 rounded-[25.5px] justify-center items-center gap-3 align-middle text-border text-[1.125rem] font-semibold text-center whitespace-nowrap text-nowrap [background-size:70%_100%] [background-position:-300%_50%] bg-no-repeat [background-origin:border-box] shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px] cursor-pointer max-lg:h-11 max-lg:min-h-11 max-lg:px-5 max-lg:rounded-3xl max-lg:[font-size:inherit] max-md:[white-space:inherit] max-md:[text-wrap:initial] 2xl:rounded-[27px] 2xl:[font-size:inherit]" data-ditto-id="style-div-98" data-component="link" href={base+"solutions/"}>
                            <span className="block" data-ditto-id="style-div-131">
{t("Explore solutions")}
                            </span>
                            <span className="w-6 h-6 block relative overflow-hidden">
                              <svg className="w-auto h-6 block absolute right-0 overflow-hidden align-middle" data-component="image" fill="none" height="24" viewBox="0 0 69 24" width="69" xmlns="http://www.w3.org/2000/svg">
                                <path d="M2 12L20 12" stroke="currentColor" strokeWidth="2" />
                                <path d="M13 4L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L13 20" stroke="currentColor" strokeWidth="2" />
                                <path d="M47 12L65 12" stroke="currentColor" strokeWidth="2" />
                                <path d="M58 4L65.2929 11.2929C65.6834 11.6834 65.6834 12.3166 65.2929 12.7071L58 20" stroke="currentColor" strokeWidth="2" />
                              </svg>
                            </span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="block my-16 py-4 px-15 max-md:max-w-309.5 max-lg:my-12 max-lg:px-5 2xl:max-w-480 2xl:my-18 2xl:py-8" data-ditto-id="style-f52a121a-2436-4d09-9256-68e83df1db20">
                <div className="block" data-ditto-id="style-div-66">
                  <div className="block">
                    <h2 className="border-t border-solid border-t-foreground block mb-[8.5px] pt-16 text-8xl leading-[7.1875rem] max-lg:mb-2 max-lg:pt-12 max-lg:text-[2.75rem] max-lg:leading-13 2xl:max-w-[65%] 2xl:mb-[0.5625rem] 2xl:text-[7.5rem] 2xl:leading-36" data-component="heading">
                      <span className="inline" data-ditto-id="style-link-11">
{t("Rental or permanent power?").split(/(\s+)/).map((word, i) =>
  i % 2 ? word : <span key={i} data-home-word="">{word}</span>
)}
                      </span>
                    </h2>
                    <div className="block mt-10 text-muted-foreground [word-break:break-word] max-lg:mt-8 2xl:max-w-[65%] 2xl:mt-12" data-ditto-id="style-span-9">
                      <div className="block" data-ditto-id="style-span-16">
                        <p data-home-intro="" className="block max-lg:text-sm max-lg:leading-[1.25rem]" data-ditto-id="style-image-4">
{t("Rent generators to keep your site running until the grid arrives, or build a permanent plant for long-term demand.")}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="block py-26 [font-family:'Space_Grotesk',_'Space_Grotesk_Fallback'] bg-border max-md:py-16 md:max-lg:py-20">
                <div className="block px-15 max-md:max-w-309.5 max-lg:px-5 2xl:max-w-480" data-ditto-id="style-div-94" id="ac1f11fa-a8c0-4ec6-adee-5150fd3b87b4">
                  <div className="grid gap-y-16 gap-x-5 grid-cols-4 max-md:gap-y-10 max-md:grid-cols-2">
                    {Tile_data.map((d, i) => <Tile key={i} d={d} styles={Tile_styles[i]} />)}
                  </div>
                </div>
              </div>
              <div className="block my-16 py-26 overflow-hidden bg-border max-lg:my-12 2xl:my-18" id="6804a41e-a03b-43d5-bb3e-e774068d44f0">
                <div className="block">
                  <div className="flex px-[3.1875rem] justify-center max-lg:px-5 2xl:px-15">
                    <div className="block relative z-10 max-w-450">
                      <div className="block mb-12 max-md:max-w-309.5 2xl:max-w-480 2xl:mb-16">
                        <div className="block">
                          <div className="block">
                            <h3 className="block text-[2.5rem] leading-12 max-lg:text-4xl max-lg:leading-[2.6875rem] 2xl:max-w-[70%] 2xl:text-[4rem] 2xl:leading-[4.8125rem]" data-component="heading">
                              <span className="inline">
{t("From design to operation")}
                              </span>
                            </h3>
                          </div>
                        </div>
                      </div>
                      <div className="grid gap-8 grid-cols-3 max-lg:gap-x-4 max-lg:grid-cols-1 2xl:gap-12">
                        {Tile2_data.map((d, i) => <Tile2 key={i} d={d} />)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="block px-15 max-md:max-w-309.5 max-lg:px-5 2xl:max-w-480" id="394d7025-2342-482c-972a-2e11ef140a90">
                <div className="block py-26 max-lg:py-16">
                  <div className="flex mb-16 justify-between items-center gap-4 max-lg:mb-12">
                    <div className="w-full block max-md:max-w-309.5 2xl:max-w-480" data-ditto-id="style-link-2">
                      <div className="block" data-ditto-id="style-span-2">
                        <div className="block">
                          <h3 className="block mb-[8.5px] text-4xl leading-[2.6875rem] max-lg:mb-2 max-lg:text-[2rem] max-lg:leading-[2.375rem] 2xl:mb-[0.5625rem] 2xl:text-[3.5rem] 2xl:leading-[4.1875rem]" data-component="heading">
                            <span className="inline">
{t("Power generation and supply")}
                            </span>
                          </h3>
                          <div className="block mt-6 [word-break:break-word] 2xl:mt-8">
                            <div className="block" data-ditto-id="interaction-splide01-list">
                              <p data-home-intro="" className="block mb-6">
{t("Explore options for powering a remote mine, covering peak demand on a utility grid or cutting diesel use at an industrial site.")}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="block max-lg:hidden">
                      <a className="w-[245.5px] h-12 min-h-12 border-2 border-solid border-foreground inline-flex relative m-0.5 px-6 rounded-[25.5px] justify-center items-center gap-3 align-middle text-[1.125rem] font-semibold text-center whitespace-nowrap text-nowrap [background-size:70%_100%] [background-position:-300%_50%] bg-no-repeat [background-origin:border-box] shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px] cursor-pointer 2xl:rounded-[27px] 2xl:[font-size:inherit]" data-ditto-id="style-span-21" data-component="link" href={base+"solutions/"}>
                        <span className="block" data-ditto-id="style-e067e582-b739-42f8-afb3-19823dc84348">
{t("View all solutions")}
                        </span>
                        <span className="w-6 h-6 block relative overflow-hidden">
                          <svg className="w-auto h-6 block absolute right-0 overflow-hidden align-middle" data-component="image" fill="none" height="24" viewBox="0 0 69 24" width="69" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2 12L20 12" stroke="currentColor" strokeWidth="2" />
                            <path d="M13 4L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L13 20" stroke="currentColor" strokeWidth="2" />
                            <path d="M47 12L65 12" stroke="currentColor" strokeWidth="2" />
                            <path d="M58 4L65.2929 11.2929C65.6834 11.6834 65.6834 12.3166 65.2929 12.7071L58 20" stroke="currentColor" strokeWidth="2" />
                          </svg>
                        </span>
                      </a>
                    </div>
                  </div>
                  <div className="block relative" aria-roledescription="carousel" id="splide01" role="region">
                    <div className="block relative z-0 overflow-hidden" data-ditto-id="style-div-95" aria-atomic="true" aria-live="polite" id="splide01-track">
                      <ul className="flex [list-style-type:disc] list-outside" data-ditto-id="style-div-99" id="splide01-list" role="presentation">
                        {MediaTile_data.map((d, i) => <MediaTile key={i} d={d} styles={MediaTile_styles[0]} />)}
                      </ul>
                    </div>
                    <div className="flex mt-10 justify-between items-center gap-8 2xl:mt-20">
                      <div className="block relative flex-1 overflow-hidden bg-surface-2 h-0.5">
                        <div className="block absolute top-0 right-[25.6rem] left-0 bg-color-001 h-full max-md:right-[9.95rem] md:max-lg:right-[29.6rem] 2xl:right-[41.6rem]" data-ditto-id="style-span-14" />
                      </div>
                      <div className="w-26 flex items-center shrink-0 gap-6" data-ditto-id="interaction-svg">
                        <button className="block p-2 text-center cursor-default" data-component="button" aria-label={t("Previous slide")} disabled>
                          <svg className="block overflow-hidden align-middle w-6 h-6" data-component="icon" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                          </svg>
                        </button>
                        <button className="h-10 block p-2 text-center cursor-pointer" data-component="button" aria-label={t("Next slide")}>
                          <svg className="block overflow-hidden align-middle w-6 h-6" data-component="icon" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="hidden mt-12 max-lg:block" data-ditto-id="style-div-96">
                    <a className="min-h-12 border-2 border-solid border-foreground inline-flex relative m-0.5 px-6 rounded-[25.5px] justify-center items-center gap-3 align-middle text-[1.125rem] font-semibold text-center whitespace-nowrap text-nowrap [background-size:70%_100%] [background-position:-300%_50%] bg-no-repeat [background-origin:border-box] shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px] cursor-pointer max-lg:w-[13.75rem] max-lg:h-11 max-lg:min-h-11 max-lg:px-5 max-lg:rounded-3xl max-lg:[font-size:inherit] max-md:[white-space:inherit] max-md:[text-wrap:initial]" data-ditto-id="interaction-div-6" href={base+"solutions/"}>
                      <span className="block min-w-0" data-ditto-id="style-heading-7">
{t("View all solutions")}
                      </span>
                      <span className="w-6 h-6 block relative min-w-0 overflow-hidden" data-ditto-id="interaction-span">
                        <svg className="w-auto h-6 block absolute right-0 overflow-hidden align-middle" data-ditto-id="style-div-156" fill="none" height="24" viewBox="0 0 69 24" width="69" xmlns="http://www.w3.org/2000/svg">
                          <path d="M2 12L20 12" stroke="currentColor" strokeWidth="2" />
                          <path d="M13 4L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L13 20" stroke="currentColor" strokeWidth="2" />
                          <path d="M47 12L65 12" stroke="currentColor" strokeWidth="2" />
                          <path d="M58 4L65.2929 11.2929C65.6834 11.6834 65.6834 12.3166 65.2929 12.7071L58 20" stroke="currentColor" strokeWidth="2" />
                        </svg>
                      </span>
                    </a>
                  </div>
                </div>
              </div>
              <div className="block px-15 max-md:max-w-309.5 max-lg:px-5 2xl:max-w-480" id="28822ee0-6ea3-4b04-8450-e0b719b512e3">
                <div className="block py-26 max-lg:py-16" data-ditto-id="interaction-p">
                  <div className="flex mb-16 justify-between items-center gap-4 max-lg:mb-12">
                    <div className="w-full block max-md:max-w-309.5 2xl:max-w-480" data-ditto-id="style-link-3">
                      <div className="block" data-ditto-id="style-span-3">
                        <div className="block" data-ditto-id="style-span-6">
                          <h3 className="block mb-[8.5px] text-4xl leading-[2.6875rem] max-lg:mb-2 max-lg:text-[2rem] max-lg:leading-[2.375rem] 2xl:mb-[0.5625rem] 2xl:text-[3.5rem] 2xl:leading-[4.1875rem]" data-ditto-id="style-image" data-component="heading">
                            <span className="inline">
{t("Featured equipment")}
                            </span>
                          </h3>
                          <div className="block mt-6 [word-break:break-word] 2xl:mt-8" data-ditto-id="style-splide02-track">
                            <div className="block" data-ditto-id="interaction-splide02-list">
                              <p data-home-intro="" className="block mb-6" data-ditto-id="interaction-splide02-track">
{t("Compare generator fuel options, grid connection equipment and battery storage for solar installations.")}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="block max-lg:hidden" data-ditto-id="interaction-splide02-list-2">
                      <a className="w-[248.7px] h-12 min-h-12 border-2 border-solid border-foreground inline-flex relative m-0.5 px-6 rounded-[25.5px] justify-center items-center gap-3 align-middle text-[1.125rem] font-semibold text-center whitespace-nowrap text-nowrap [background-size:70%_100%] [background-position:-300%_50%] bg-no-repeat [background-origin:border-box] shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px] cursor-pointer 2xl:rounded-[27px] 2xl:[font-size:inherit]" data-ditto-id="style-splide02-slide01" data-component="link" href={base+"equipment/"}>
                        <span className="block" data-ditto-id="style-article-2">
{t("View all equipment")}
                        </span>
                        <span className="w-6 h-6 block relative overflow-hidden" data-ditto-id="style-div-82">
                          <svg className="w-auto h-6 block absolute right-0 overflow-hidden align-middle" data-ditto-id="interaction-link" data-component="image" fill="none" height="24" viewBox="0 0 69 24" width="69" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2 12L20 12" stroke="currentColor" strokeWidth="2" />
                            <path d="M13 4L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L13 20" stroke="currentColor" strokeWidth="2" />
                            <path d="M47 12L65 12" stroke="currentColor" strokeWidth="2" />
                            <path d="M58 4L65.2929 11.2929C65.6834 11.6834 65.6834 12.3166 65.2929 12.7071L58 20" stroke="currentColor" strokeWidth="2" />
                          </svg>
                        </span>
                      </a>
                    </div>
                  </div>
                  <div className="block relative" aria-roledescription="carousel" id="splide02" role="region">
                    <div className="block relative z-0 overflow-hidden" data-ditto-id="interaction-div-2" aria-atomic="true" aria-live="polite" id="splide02-track">
                      <ul className="flex [list-style-type:disc] list-outside" data-ditto-id="style-image-7" id="splide02-list" role="presentation">
                        {MediaTile2_data.map((d, i) => <MediaTile2 key={i} d={d} styles={MediaTile2_styles[i]}>
                          <EquipmentViewer locale={locale} item={featured[i]} />
                        </MediaTile2>)}
                      </ul>
                    </div>
                    <div className="flex mt-10 justify-between items-center gap-8 2xl:mt-20">
                      <div className="block relative flex-1 overflow-hidden bg-surface-2 h-0.5">
                        <div className="block absolute top-0 right-64 left-0 bg-color-001 h-full max-md:right-[149.3px] md:max-lg:right-111 2xl:right-104" />
                      </div>
                      <div className="w-26 flex items-center shrink-0 gap-6" data-ditto-id="style-svg-9">
                        <button className="block p-2 text-center cursor-default" data-ditto-id="interaction-banner-7ac653be-7a4d-4503-bba1-02d764b4aacc" data-component="button" aria-label={t("Previous slide")} disabled>
                          <svg className="block overflow-hidden align-middle w-6 h-6" data-ditto-id="style-div-67" data-component="icon" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                          </svg>
                        </button>
                        <button className="h-10 block p-2 text-center cursor-pointer" data-ditto-id="style-div-7" data-component="button" aria-label={t("Next slide")}>
                          <svg className="block overflow-hidden align-middle w-6 h-6" data-ditto-id="style-7ac653be-7a4d-4503-bba1-02d764b4aacc" data-component="icon" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="hidden mt-12 max-lg:block" data-ditto-id="interaction-div-23">
                    <a className="min-h-12 border-2 border-solid border-foreground inline-flex relative m-0.5 px-6 rounded-[25.5px] justify-center items-center gap-3 align-middle text-[1.125rem] font-semibold text-center whitespace-nowrap text-nowrap [background-size:70%_100%] [background-position:-300%_50%] bg-no-repeat [background-origin:border-box] shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px] cursor-pointer max-lg:w-[222.9px] max-lg:h-11 max-lg:min-h-11 max-lg:px-5 max-lg:rounded-3xl max-lg:[font-size:inherit] max-md:[white-space:inherit] max-md:[text-wrap:initial]" href={base+"equipment/"}>
                      <span className="block min-w-0" data-ditto-id="interaction-div-22">
{t("View all equipment")}
                      </span>
                      <span className="w-6 h-6 block relative min-w-0 overflow-hidden" data-ditto-id="style-picture">
                        <svg className="w-auto h-6 block absolute right-0 overflow-hidden align-middle" data-ditto-id="style-source-2" fill="none" height="24" viewBox="0 0 69 24" width="69" xmlns="http://www.w3.org/2000/svg">
                          <path d="M2 12L20 12" stroke="currentColor" strokeWidth="2" />
                          <path d="M13 4L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L13 20" stroke="currentColor" strokeWidth="2" />
                          <path d="M47 12L65 12" stroke="currentColor" strokeWidth="2" />
                          <path d="M58 4L65.2929 11.2929C65.6834 11.6834 65.6834 12.3166 65.2929 12.7071L58 20" stroke="currentColor" strokeWidth="2" />
                        </svg>
                      </span>
                    </a>
                  </div>
                </div>
              </div>
              <div className="block px-15 max-md:max-w-309.5 max-lg:px-5 2xl:max-w-480" id="a7c1e826-c063-4328-ba12-a5e39b3599e4">
                <div className="block py-26 max-lg:py-16" data-ditto-id="style-splide04">
                  <div className="flex mb-16 justify-between items-center gap-4 max-lg:mb-12">
                    <div className="w-full block max-md:max-w-309.5 2xl:max-w-480" data-ditto-id="interaction-splide04-list">
                      <div className="block">
                        <div className="block" data-ditto-id="style-article">
                          <h3 className="block mb-[8.5px] text-4xl leading-[2.6875rem] max-lg:mb-2 max-lg:text-[2rem] max-lg:leading-[2.375rem] 2xl:mb-[0.5625rem] 2xl:text-[3.5rem] 2xl:leading-[4.1875rem]" data-component="heading">
                            <span className="inline">
{t("Two offices, one project team")}
                            </span>
                          </h3>
                          <div className="block mt-6 [word-break:break-word] 2xl:mt-8">
                            <div className="block" data-ditto-id="style-div-54">
                              <p data-home-intro="" className="block mb-6" data-ditto-id="style-img">
{t("Our teams in Dubai and Abidjan work together from equipment sourcing to plant commissioning.")}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <OfficeMap locale={locale} href={base+"about/#offices"} timeLabel={t("Local time")}
                    mapLabel={t("Map of Africa and the Middle East with a route linking our offices in Dubai and Abidjan")}
                    offices={[
                      {id:'dubai',city:t("Dubai"),role:t("Our Dubai team sources equipment and coordinates investment and partnerships."),zone:'Asia/Dubai',lon:55.3,lat:25.2},
                      {id:'abidjan',city:t("Abidjan"),role:t("Our Abidjan team builds, operates and maintains plants in West Africa."),zone:'Africa/Abidjan',lon:-4,lat:5.35}
                    ]}
                    route={{href:base+"contact/#enquiry",tag:t("One enquiry"),title:t("Not sure which office?"),
                      text:t("Send us one brief. We pass it to the team that covers your site."),cta:t("Start your brief")}} />
                </div>
              </div>
              <div className="process-dial" id="how-we-work">
                <ProcessDial steps={dialSteps} title={t("How we work")} eyebrow={t("Delivery models")}
                  intro={t("Choose who finances, owns and operates the plant. We also offer rental and maintenance contracts.")}
                  link={{href:base+'solutions/#delivery',label:t("Compare delivery models")}}
                  hint={t("Scroll to move through each model")} stepLabel={t("Model")} />
              </div>
              <div className="h-[30.3875rem] min-h-80 flex relative py-20 overflow-hidden max-md:h-[33rem] max-lg:min-h-70 max-lg:py-16 md:max-lg:h-[27.15rem] 2xl:h-[34.55rem] 2xl:py-24" data-home-contact="" id="banner-1024992a-e835-4ad3-8225-ff7654c4db87">
                <div className="contact-wash" aria-hidden="true" />
                <div className="flex items-center grow" data-ditto-id="style-div-90">
                  <div className="h-full flex px-15 items-center grow max-md:max-w-309.5 max-lg:px-5 2xl:max-w-480" data-ditto-id="style-div-50">
                    <div className="h-full flex relative z-10 max-w-[90%] flex-col items-stretch gap-16 max-lg:max-w-full max-lg:gap-12 2xl:max-w-[60%]">
                      <div className="block max-md:max-w-309.5 2xl:max-w-480" data-ditto-id="style-div-78">
                        <div className="block" data-ditto-id="style-link-5">
                          <div className="flex flex-col items-stretch gap-8 max-lg:gap-6" data-ditto-id="style-span-15">
                            <div className="block [font-family:'Space_Grotesk',_'Space_Grotesk_Fallback',_'Inter_Tight',_'Inter_Tight_Fallback',_system-ui,_-apple-system,_'Segoe_UI',_Roboto,_'Helvetica_Neue',_Arial,_'Noto_Sans',_'Liberation_Sans',_sans-serif,_'Apple_Color_Emoji',_'Segoe_UI_Emoji',_'Segoe_UI_Symbol',_'Noto_Color_Emoji'] text-[0.9375rem] font-medium leading-[1.3125rem] tracking-[0.9px] uppercase max-lg:text-sm max-lg:leading-[1.25rem] max-lg:tracking-[0.84px] 2xl:text-base 2xl:leading-6 2xl:tracking-[0.96px] 2xl:[font-weight:inherit]" data-ditto-id="style-span-8">
                              <span className="inline">
{t("GET IN TOUCH")}
                              </span>
                            </div>
                            <h2 className="block text-[2.5rem] leading-12 max-lg:text-4xl max-lg:leading-[2.6875rem] 2xl:text-[4rem] 2xl:leading-[4.8125rem]" data-ditto-id="style-footer-2" data-component="heading">
                              <span className="inline" data-ditto-id="style-footer-4">
{t("How much power do you need?")}
                              </span>
                            </h2>
                            <div className="block max-w-full text-[1.1875rem] leading-[1.6875rem] [word-break:break-word] max-lg:text-lg max-lg:leading-[1.5625rem] 2xl:text-xl 2xl:leading-7" data-ditto-id="style-4d354693-eefe-4fc0-94e9-946f09480524-2">
                              <div className="block">
                                <p data-home-intro="" className="block mb-6" data-ditto-id="style-div-79">
{t("Tell us where your site is, how much power you need in MW and when you need it. If available, include local fuel options and your grid connection date.")}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex relative flex-wrap items-start gap-6 max-md:flex-col max-md:items-stretch max-lg:gap-4 max-md:[flex-wrap:initial] 2xl:gap-8">
                        <a className="h-12 min-h-12 border-2 border-solid border-clr-1 flex relative m-0.5 px-6 rounded-[25.5px] justify-center items-center gap-3 align-middle text-[1.125rem] font-semibold text-center whitespace-nowrap text-nowrap bg-primary shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px] cursor-pointer max-lg:h-11 max-lg:min-h-11 max-lg:px-5 max-lg:rounded-3xl max-lg:[font-size:inherit] max-md:[white-space:inherit] max-md:[text-wrap:initial] 2xl:rounded-[27px] 2xl:[font-size:inherit]" data-ditto-id="style-div-70" data-component="link" href={base+"contact/#enquiry"}>
                          <span className="block" data-ditto-id="style-link-8">
{t("Discuss your project")}
                          </span>
                          <span className="w-6 h-6 block relative overflow-hidden" data-ditto-id="style-image-5">
                            <svg className="w-auto h-6 block absolute right-0 overflow-hidden align-middle" data-ditto-id="style-div-37" data-component="image" fill="none" height="24" viewBox="0 0 69 24" width="69" xmlns="http://www.w3.org/2000/svg">
                              <path d="M2 12L20 12" stroke="currentColor" strokeWidth="2" />
                              <path d="M13 4L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L13 20" stroke="currentColor" strokeWidth="2" />
                              <path d="M47 12L65 12" stroke="currentColor" strokeWidth="2" />
                              <path d="M58 4L65.2929 11.2929C65.6834 11.6834 65.6834 12.3166 65.2929 12.7071L58 20" stroke="currentColor" strokeWidth="2" />
                            </svg>
                          </span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
      <HomeCarousels />
    </>
  );
}
