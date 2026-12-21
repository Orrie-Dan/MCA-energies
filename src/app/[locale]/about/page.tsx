import { local, type PageProps } from '../../local'
import { Offices } from '../../shared'

export function generateMetadata({params}:PageProps) {
  const { t } = local(params.locale)
  return {title:t("About MCA Energies | Dubai and Abidjan"),description:t("How MCA Energies sources equipment, delivers power plants and supports operations in West Africa.")}
}

export default function About({params}:PageProps) {
  const {locale,t,base,items,words} = local(params.locale)
  return <div className="mca-inner ip-about">
    <a className="ip-brand" href={base}><img src="/reversed.svg" alt="MCA Energies"/></a><div className="wrap inner">
    <section className="intro split">
      <div>
        <a href={base}>{t("Home")}</a> / {t("About")}
        <h1>{t("About MCA Energies")}</h1>
        <p>{t("We help utilities, mines and industrial sites secure power while they build, expand or upgrade their facilities.")}</p>
        <a className="action primary" href={base+'solutions/'}>{t("Explore solutions")}</a>
      </div>
      <img src="/industrial/engineering.webp" alt={t("Engineers checking plans at a power plant construction site")} />
    </section>
    <section className="split line">
      <div><h2>{t("Planning for the life of a plant")}</h2><img loading="lazy" src="/industrial/service.webp" alt=""/></div>
      <div>
        <h3>{t("Reliable supply")}</h3>
        <p>{t("We start with the demand at the site, the fuel available and the connection to the grid. These determine which engines, solar systems or batteries fit the project.")}</p>
        <h3>{t("Power during construction")}</h3>
        <p>{t("When a site needs electricity before a permanent plant is ready, containerised generators can cover the gap. We plan for relocation or replacement from the outset.")}</p>
        <h3>{t("Long-term operation")}</h3>
        <p>{t("After commissioning, our work can continue through plant operation, performance monitoring, maintenance and major overhauls.")}</p>
        <a href={base+'solutions/#maintenance'}>{t("Explore operations and maintenance →")}</a>
      </div>
    </section>
    <Offices locale={locale} />
  </div></div>
}
