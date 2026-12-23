import { Latest } from '../news'
import { FeaturedProjects, Credentials } from '../projects'
import ProcessDial from './process-dial'
import { HeroPlayback } from './hero-playback'
import { local } from '../local'
import type { Locale } from '../catalogue'
import { solutions, models, offices } from '../content'
import { StaticMap } from './office-map'
import './industrial.css'

export default function IndustrialHome({locale}:{locale:Locale}) {
 const {base,t,items}=local(locale)
 const brief=base+'contact/#enquiry'
 const fr=locale==='fr'
 const process=[
  ['Design','engineering',fr?'Dimensionnement':'Plant sizing','We use your daily load profile and peak demand to size the plant. Local fuel supplies and grid access guide equipment selection.'],
  ['Deliver','plant',fr?'Mise en service':'Commissioning','We source and transport the equipment, oversee installation and test the complete plant under load before handover.'],
  ['Operate','service',fr?'Maintenance':'Maintenance','We monitor generator performance, schedule maintenance around production and source spare parts for servicing and overhauls.']
 ].map(([name,photo,tag,text])=>({name:t(name),image:`/industrial/${photo}.webp`,tag,text:t(text)}))

 const overview=[
  {count:solutions.length,label:t("Power solutions"),href:'#power-solutions'},
  {count:models.length,label:t("Delivery models"),href:'#how-we-work'},
  {count:offices.length,label:t("Offices"),href:'#our-offices'}
 ]
 const featured=items.filter(p=>p.featured||p.id==='transformers')
 return <div className="industrial" lang={locale}>
  <section className="ih-cover">
   <img className="ih-brand" src="/reversed.svg" alt="MCA Energies"/>
   <img className="ih-photo" src="/industrial/power-poster.webp" alt="" fetchPriority="high"/>
   <HeroPlayback fr={fr}/>
   <h1>{t("Power for West Africa")}</h1>
   <p>{t("MCA Energies designs, builds and operates power plants for utilities, mines and industrial sites.")}</p>
   <div className="ih-actions">
    <a className="ih-button" href={brief}>{t("Discuss your project")}</a>
    <a href={base+'solutions/'}>{t("Explore solutions")}</a>
   </div>
  </section>
  <section className="ih-intro">
   <div className="ih-split">
    <div><small>MCA Energies</small>
     <h2>{fr?'De Dubaï à Abidjan':'From Dubai to Abidjan'}</h2></div>
    <div><p>{t("Our Dubai team coordinates investment and equipment sourcing. In Abidjan, our engineers manage project delivery and support the long-term operation of power plants in West Africa.")}</p>
     <a href={base+'about/'}>{t("About MCA Energies")}</a></div>
   </div>
   <div className="ih-overview">{overview.map(({count,label,href})=>
    <a key={href} href={href}><span>{count}</span>{label}</a>
   )}</div>
  </section>
  <section className="ih-solutions" id="power-solutions">
   <div className="ih-split ih-lead"><div><small>FIG. 01 / {t("Power solutions")}</small>
    <h2>{t("Power generation and supply")}</h2></div>
    <p>{t("Explore options for powering a remote mine, covering peak demand on a utility grid or cutting diesel use at an industrial site.")}</p>
   </div>
   <img loading="lazy" src="/industrial/plant.webp" alt=""/>
   <div className="ih-index">{solutions.map((s,i)=><a className="ih-row" key={s.id} href={base+'solutions/#'+s.id}>
    <b>0{i+1}</b><div><h3>{t(s.title)}</h3><p>{t(s.summary)}</p></div>
   </a>)}</div>
  </section>
  <section className="process-dial">
   <ProcessDial steps={process} title={t("From design to operation")}
    eyebrow={fr?'Étapes du projet':'Project stages'}
    intro={fr?'Suivez les trois étapes de votre projet, de l’étude des besoins à la maintenance de la centrale.':'Follow the three stages of a power project, from assessing demand to maintaining the plant.'}
    link={{href:base+'solutions/',label:t("Explore solutions")}}
    hint={fr?'Faites défiler pour découvrir les étapes':'Scroll through the stages'}
    stepLabel={fr?'Étape':'Stage'}/>
  </section>
  <section className="ih-products">
   <small>FIG. 02 / {t("Equipment")}</small>
   <h2>{t("Featured equipment")}</h2>
   <div className="ih-gallery">{featured.map(p=><a data-product={p.id} key={p.id} href={base+'equipment/#'+p.id}>
    <img loading="lazy" src={p.render+'-960.webp'} srcSet={p.render+'-960.webp 960w, '+p.render+'.webp 1774w'} sizes="(max-width: 900px) 80vw, min(37vw, 640px)" alt={p.renderAlt}/>
    <h3>{p.name}</h3><p>{p.application}</p>
   </a>)}</div>
   <a href={base+'equipment/'}>{t("View all equipment")}</a>
  </section>
  <FeaturedProjects locale={locale}/>
  <section className="ih-split ih-models" id="how-we-work">
   <div><small>{t("Delivery models")}</small><h2>{t("How we work")}</h2>
   <p>{t("Choose who finances, owns and operates the plant. We also offer rental and maintenance contracts.")}</p>
   <a href={base+'solutions/#delivery'}>{t("Compare delivery models")}</a></div>
   <div className="ih-terms">{models.map(([name,text],i)=><div className="ih-row" key={name}>
    <b>0{i+1}</b><h3>{t(name)}</h3><p>{t(text)}</p>
   </div>)}</div>
  </section>
  <section className="ih-split ih-offices" id="our-offices">
   <div><small>{t("Offices")}</small><h2>{t("Two offices, one project team")}</h2>
   <p>{t("Our teams in Dubai and Abidjan work together from equipment sourcing to plant commissioning.")}</p>
   {offices.map(o=><a className="ih-row" key={o.city} href={base+'about/#offices'}>
    <div><h3>{t(o.city)}</h3><p>{t(o.role)}</p></div>
   </a>)}</div>
   <StaticMap dubai={t('Dubai')} abidjan={t('Abidjan')}/>
  </section>
  <Credentials locale={locale}/>
  <Latest locale={locale}/>
  <section className="ih-close">
   <img className="ih-photo" loading="lazy" src="/industrial/grid.webp" alt=""/>
   <small>{t("GET IN TOUCH")}</small>
   <h2>{locale==='fr'?'Parlons de votre site':'Tell us about your site'}</h2>
   <p>{locale==='fr'?'Vous ne connaissez pas encore la puissance nécessaire ? Indiquez-nous où se trouve votre site et quand vous aurez besoin d’électricité.':'Still working out how much power you need? Start with your site location and when you need electricity.'}</p>
   <a className="ih-button" href={brief}>{t("Discuss your project")}</a>
  </section>
 </div>
}
