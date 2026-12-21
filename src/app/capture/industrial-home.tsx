import { local } from '../local'
import type { Locale } from '../catalogue'
import { solutions, models, offices } from '../content'
import { StaticMap } from './office-map'
import './industrial.css'

export default function IndustrialHome({locale}:{locale:Locale}) {
 const {base,t,items}=local(locale)
 const brief=base+'contact/#enquiry'
 const process=[
  ['Design','We use your daily load profile and peak demand to size the plant. Local fuel supplies and grid access guide equipment selection.'],
  ['Deliver','We source and transport the equipment, oversee installation and test the complete plant under load before handover.'],
  ['Operate','We monitor generator performance, schedule maintenance around production and source spare parts for servicing and overhauls.']
 ].map(([text,description])=>({text:t(text),description:t(description)}))

 const featured=items.filter(p=>p.featured||p.id==='transformers')
 return <div className="industrial" lang={locale}>
  <section className="ih-cover">
   <img className="ih-brand" src="/reversed.svg" alt="MCA Energies"/>
   <img className="ih-photo" src="/industrial/hall.webp" alt="" fetchPriority="high"/>
   <h1>{t("Power for West Africa")}</h1>
   <p>{t("MCA Energies designs, builds and operates power plants for utilities, mines and industrial sites.")}</p>
   <div className="ih-actions">
    <a className="ih-button" href={brief}>{t("Discuss your project")}</a>
    <a href={base+'solutions/'}>{t("Explore solutions")}</a>
   </div>
  </section>
  <section className="ih-split ih-intro">
   <h2>{t("Rental or permanent power?")}</h2>
   <div><p>{t("Rent generators to keep your site running until the grid arrives, or build a permanent plant for long-term demand.")}</p>
   <a href={base+'equipment/'}>{t("View equipment")}</a></div>
  </section>
  <section className="ih-solutions">
   <div className="ih-split ih-lead"><div><small>{t("Power solutions")}</small>
    <h2>{t("Power generation and supply")}</h2></div>
    <p>{t("Explore options for powering a remote mine, covering peak demand on a utility grid or cutting diesel use at an industrial site.")}</p>
   </div>
   <img loading="lazy" src="/industrial/plant.webp" alt=""/>
   <div className="ih-index">{solutions.map((s,i)=><a className="ih-row" key={s.id} href={base+'solutions/#'+s.id}>
    <b>0{i+1}</b><div><h3>{t(s.title)}</h3><p>{t(s.summary)}</p></div>
   </a>)}</div>
  </section>
  <section className="ih-engineering">
   <h2>{t("From design to operation")}</h2>
   <img loading="lazy" src="/industrial/engineering.webp" alt=""/>
   <div className="ih-steps">{process.map((step,i)=><div key={step.text}><b>0{i+1}</b><h3>{step.text}</h3><p>{step.description}</p></div>)}</div>
  </section>
  <section className="ih-products">
   <h2>{t("Featured equipment")}</h2>
   <div className="ih-gallery">{featured.map(p=><a data-product={p.id} key={p.id} href={base+'equipment/#'+p.id}>
    <img loading="lazy" src={p.render+'-960.webp'} srcSet={p.render+'-960.webp 960w, '+p.render+'.webp 1774w'} sizes="(max-width: 900px) 80vw, min(37vw, 640px)" alt={p.renderAlt}/>
    <h3>{p.name}</h3><p>{p.application}</p>
   </a>)}</div>
   <a href={base+'equipment/'}>{t("View all equipment")}</a>
  </section>
  <section className="ih-split ih-models" id="how-we-work">
   <div><small>{t("Delivery models")}</small><h2>{t("How we work")}</h2>
   <p>{t("Choose who finances, owns and operates the plant. We also offer rental and maintenance contracts.")}</p>
   <a href={base+'solutions/#delivery'}>{t("Compare delivery models")}</a></div>
   <div className="ih-terms">{models.map(([name,text],i)=><div className="ih-row" key={name}>
    <b>0{i+1}</b><h3>{t(name)}</h3><p>{t(text)}</p>
   </div>)}</div>
  </section>
  <section className="ih-split ih-offices">
   <div><small>{t("Offices")}</small><h2>{t("Two offices, one project team")}</h2>
   <p>{t("Our teams in Dubai and Abidjan work together from equipment sourcing to plant commissioning.")}</p>
   {offices.map(o=><a className="ih-row" key={o.city} href={base+'about/#offices'}>
    <div><h3>{t(o.city)}</h3><p>{t(o.role)}</p></div>
   </a>)}</div>
   <StaticMap dubai={t('Dubai')} abidjan={t('Abidjan')}/>
  </section>
  <section className="ih-close">
   <img className="ih-photo" loading="lazy" src="/industrial/grid.webp" alt=""/>
   <small>{t("GET IN TOUCH")}</small>
   <h2>{t("How much power do you need?")}</h2>
   <p>{t("Tell us where your site is, how much power you need in MW and when you need it. If available, include local fuel options and your grid connection date.")}</p>
   <a className="ih-button" href={brief}>{t("Discuss your project")}</a>
  </section>
 </div>
}
