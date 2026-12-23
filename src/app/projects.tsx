import records from '../../content/references.json'
import type { Locale } from './catalogue'
import { local, review, type PageProps } from './local'
import './projects.css'

// Vite also strips unpublished entries from the production JS and SSR bundles.
const publishable = (entry:{approved:boolean;example:boolean}) =>
  entry.approved === true && entry.example === false
const projects = records.projects.filter(p => review || (records.projectPublicationAllowed && publishable(p)))
const credentials = records.credentials.filter(c => review || publishable(c))
export const hasProjects = projects.length > 0

function status(entry:{approved:boolean;example:boolean}, locale:Locale) {
  if (!review) return null
  const fr = locale === 'fr'
  const text = entry.example ? (fr ? 'Exemple fictif' : 'Illustrative example') :
    entry.approved ? (fr ? 'Aperçu' : 'Preview') : (fr ? 'Brouillon' : 'Draft')
  return <span className="ref-status">{text}</span>
}

export function FeaturedProjects({locale}:{locale:Locale}) {
  if (!hasProjects) return null
  const fr = locale === 'fr'
  const url = '/'+locale+'/projects/'
  return <section className="ref-feature">
    <h2>{fr ? 'Sélection de projets' : 'Selected projects'}</h2>
    <div className="ref-grid">
      {projects.slice(0,2).map(p =>
        <a key={p.id} href={url+'#'+p.id}>
          {p.image && <img loading="lazy" src={p.image} alt=""/>}
          <div>{status(p,locale)}{p[locale].sector}</div>
          <h3>{p[locale].title}</h3>
        </a>
      )}
    </div>
    <a href={url}>{fr ? 'Tous les projets' : 'All projects'}</a>
  </section>
}

export function Credentials({locale}:{locale:Locale}) {
  if (!credentials.length) return null
  const fr = locale === 'fr'
  return <section className="line ref-credentials">
    <h2>{fr ? 'Partenaires et certifications' : 'Partners and certifications'}</h2>
    <div className="ref-grid">
      {credentials.map(c => <div key={c.kind+c.en.name}>
        {status(c,locale)}
        {c.logo && <img loading="lazy" src={c.logo} alt=""/>}
        <h3>{c[locale].name}</h3>
        <p>{c[locale].detail}</p>
      </div>)}
    </div>
  </section>
}

export function generateMetadata({params:{locale}}:PageProps) {
  return locale === 'fr'
    ? {title:'Projets | MCA Energies',description:'Besoins des sites, technologies et périmètre des travaux.'}
    : {title:'Projects | MCA Energies',description:'Site requirements, power technologies and project scope.'}
}

export default function Projects({params:{locale}}:PageProps) {
  const {base,t} = local(locale)
  const fr = locale === 'fr'
  const label = fr ? 'Projets' : 'Projects'
  return <div className="mca-inner ip-projects">
    <a className="ip-brand" href={base}><img src="/reversed.svg" alt="MCA Energies"/></a>
    <div className="wrap inner">
      <section className="intro split">
        <div>
          <a href={base}>{t('Home')}</a> / {label}
          <h1>{label}</h1>
          {projects.some(p=>p.example) && <p>{fr
            ? 'Les exemples fictifs illustrent des besoins possibles. Ils ne décrivent pas des réalisations de MCA Energies.'
            : 'Illustrative examples show possible site requirements. They do not describe completed MCA Energies projects.'}</p>}
        </div>
        <ol className="index">{projects.map(p =>
          <li key={p.id}><a href={'#'+p.id}>{p[locale].title}</a></li>
        )}</ol>
      </section>
      {projects.map(p => {
        const copy = p[locale]
        const facts = [
          [fr?'Lieu':'Location',copy.location], [fr?'Secteur':'Sector',copy.sector],
          [fr?'Puissance':'Capacity',copy.capacity], [fr?'Technologie':'Technology',copy.technology],
          [fr?'Contrat':'Delivery model',copy.delivery]
        ]
        return <section className="line split ref-case" id={p.id} key={p.id} tabIndex={-1}>
          <div>
            {status(p,locale)}
            <h2>{copy.title}</h2>
            <dl>{facts.map(([name,value])=>value &&
              <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
          </div>
          <div>
            {p.image && <img src={p.image} alt="" loading="lazy"/>}
            <h3>{fr?'Besoin du site':'Site requirement'}</h3><p>{copy.need}</p>
            <h3>{fr?'Travaux':'Scope of work'}</h3><p>{copy.scope}</p>
            {copy.outcome && <><h3>{fr?'Résultat':'Outcome'}</h3><p>{copy.outcome}</p></>}
          </div>
        </section>
      })}
      <section className="line ref-contact">
        <a className="action primary" href={base+'contact/#enquiry'}>{t('Discuss your project')}</a>
      </section>
    </div>
  </div>
}
