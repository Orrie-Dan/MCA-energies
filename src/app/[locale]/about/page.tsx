import { local, type PageProps } from '../../local'
import { StaticMap } from '../../capture/office-map'
import { Credentials } from '../../projects'

export function generateMetadata({params}:PageProps) {
  const { t } = local(params.locale)
  return {title:t("About MCA Energies | Dubai and Abidjan"),description:t("How MCA Energies sources equipment, delivers power plants and supports operations in West Africa.")}
}

export default function About({params}:PageProps) {
  const {locale,t,base} = local(params.locale)
  const stages = [
    [t("Design"), t("We use your daily load profile and peak demand to size the plant. Local fuel supplies and grid access guide equipment selection.")],
    [t("Deliver"), t("Our teams source equipment, coordinate transport and oversee installation. Before the plant starts supplying power, we test the systems together under load.")],
    [t("Operate"), t("We monitor generator performance, schedule maintenance around production and source spare parts for servicing and overhauls.")]
  ]
  return <div className="mca-inner ip-about">
    <a className="ip-brand" href={base}><img src="/reversed.svg" alt="MCA Energies"/></a><div className="wrap inner">
    <section className="intro split">
      <div>
        <a href={base}>{t("Home")}</a> / {t("About")}
        <h1>{t("About MCA Energies")}</h1>
        <p>{t("MCA Energies designs, builds and operates power plants for utilities, mines and industrial sites in West Africa.")}</p>
        <a className="action primary" href={base+'contact/#enquiry'}>{t("Discuss your project")}</a>
      </div>
      <img src="/industrial/engineering.webp" alt={t("Engineers checking plans at a power plant construction site")} />
    </section>
    <section className="line about-stages">
      <h2>{t("From design to operation")}</h2>
      <ol>{stages.map(([title,body],index)=>
        <li key={title}>
          <h3><span aria-hidden="true">0{index+1}</span>{title}</h3>
          <p>{body}</p>
        </li>
      )}</ol>
      <a href={base+'solutions/#delivery'}>{t("Compare delivery models")} →</a>
    </section>
    <section className="split line" id="offices" tabIndex={-1}>
      <div>
        <h2>{t("Our offices")}</h2>
        <h3>{t("Dubai")}</h3>
        <p>{t("Our Dubai team sources equipment and coordinates investment and partnerships.")}</p>
        <h3>{t("Abidjan")}</h3>
        <p>{t("Our Abidjan team builds, operates and maintains plants in West Africa.")}</p>
      </div>
      <StaticMap dubai={t("Dubai")} abidjan={t("Abidjan")}/>
    </section>
    <section className="split line about-planning">
      <div><h2>{t("Planning for the life of a plant")}</h2><img loading="lazy" src="/industrial/service.webp" alt=""/></div>
      <div>
        <h3>{t("Power during construction")}</h3>
        <p>{t("When a site needs electricity before a permanent plant is ready, containerised generators can cover the gap. We plan for relocation or replacement from the outset.")}</p>
        <h3>{t("Reducing diesel use")}</h3>
        <p>{t("For remote sites and mini-grids, combining solar PV and batteries with diesel generation can reduce fuel use and stabilise supply.")}</p>
        <h3>{t("Power during maintenance")}</h3>
        <p>{t("Multiple medium-speed engines allow individual units to be serviced while the others continue generating.")}</p>
        <a href={base+'solutions/#maintenance'}>{t("Explore operations and maintenance →")}</a>
      </div>
    </section>
    <Credentials locale={locale}/>
    <section className="split line about-enquiry">
      <h2>{t("Discuss your project")}</h2>
      <div>
        <p>{t("Tell us where your site is, when you need power and how much electricity you expect to use.")}</p>
        <a className="action" href={base+'contact/#enquiry'}>{t("Start a project brief")}</a>
      </div>
    </section>
  </div></div>
}
