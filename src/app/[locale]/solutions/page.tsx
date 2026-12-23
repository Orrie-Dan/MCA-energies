import { local, type PageProps } from '../../local'
import { solutions } from '../../content'
import { Delivery } from '../../shared'

export function generateMetadata({params}:PageProps) {
  const { t } = local(params.locale)
  return {title:t("Power solutions | MCA Energies"),description:t("Compare temporary and permanent generation, storage, grid connections, engineering and operating contracts.")}
}

export default function Solutions({params}:PageProps) {
  const {locale,t,base} = local(params.locale)
  return <div className="mca-inner ip-solutions">
    <a className="ip-brand" href={base}><img src="/reversed.svg" alt="MCA Energies"/></a><>
    <div className="wrap inner">
      <section className="split intro">
        <div>
          <a href={base}>{t("Home")}</a> / {t("Solutions")}
          <h1>{t("Power solutions")}</h1>
          <p>{t("Find a temporary supply, build a permanent plant or keep an existing installation running.")}</p>
          <a href="#delivery">{t("Compare delivery models ↓")}</a>
        </div>
        <ol className="index">{solutions.map((s,i) =>
          <li key={s.id}><a href={'#'+s.id}><span aria-hidden="true">{String(i+1).padStart(2,'0')}</span>{t(s.title)}</a></li>
        )}</ol>
      </section>
      {solutions.map((s,i) =>
        <section key={s.id} id={s.id} className="split story" tabIndex={-1}>
          <div>
            <b>{String(i+1).padStart(2,'0')} / {String(solutions.length).padStart(2,'0')}</b>
            <h2>{t(s.title)}</h2>
            <p>{t(s.summary)} {t(s.detail)}</p>
            <div className="solution-actions">
            <a href={s.product ? base+'equipment/#'+s.product : '#delivery'}>
              {s.product ? t("View related equipment") : t("Compare delivery models")} →
            </a>
            </div>
          </div>
          <img className="solution-photo" loading="lazy" src={s.id==='thermal'?'/industrial/hall.webp':
            ['grid','service','engineering'].includes(s.image)?'/industrial/'+s.image+'.webp':'/'+s.image+'.webp'}
            alt={s.id==='thermal'?(locale==='fr'?'Salle des machines':'Power plant engine hall'):s.id==='grid'?'':t(s.alt)}/>
        </section>
      )}
    </div>
    <div className="mist"><div className="wrap block"><Delivery locale={locale}/></div></div>
  </></div>
}
