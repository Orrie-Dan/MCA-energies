import { local, type PageProps } from '../../local'
import { solutions } from '../../content'
import { Delivery } from '../../shared'
import { SolutionBlueprint } from '../../blueprint/solutions'

export function generateMetadata({params}:PageProps) {
  const { t } = local(params.locale)
  return {title:t("Power solutions | MCA Energies"),description:t("Compare temporary and permanent generation, storage, grid connections, engineering and operating contracts.")}
}

export default function Solutions({params}:PageProps) {
  const {locale,t,base,items,words} = local(params.locale)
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
        <ol className="index">{solutions.map(s =>
          <li key={s.id}><a href={'#'+s.id}>{t(s.title)}</a></li>
        )}</ol>
      </section>
      {solutions.map((s,i) =>
        <section key={s.id} id={s.id} className="split story" tabIndex={-1}>
          <div>
            <b>0{i+1} / 07</b>
            <h2>{t(s.title)}</h2>
            <p>{t(s.summary)} {t(s.detail)}</p>
            <a href={s.product ? base+'equipment/#'+s.product : '#delivery'}>
              {s.product ? t("View related equipment") : t("Compare delivery models")} →
            </a>
          </div>
          <SolutionBlueprint id={s.id} t={t}/>
        </section>
      )}
    </div>
    <div className="mist"><div className="wrap block"><Delivery locale={locale}/></div></div>
  </></div>
}
