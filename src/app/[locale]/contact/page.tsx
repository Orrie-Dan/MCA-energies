import { local, type PageProps } from '../../local'
import { countries } from '../../countries'
import { offices } from '../../content'
import Enquiry from './enquiry'
import Office from './office'

export function generateMetadata({params}:PageProps) {
  const { t } = local(params.locale)
  return {title:t("Project enquiry | MCA Energies"),description:t("Discuss your power requirements with the Dubai and Abidjan teams.")}
}

export default function Contact({params}:PageProps) {
  const {locale,t,base,items,words} = local(params.locale)
  const options = items.map(({id,name})=>({id,name}))
  return <div className="mca-inner ip-contact">
    <a className="ip-brand" href={base}><img src="/reversed.svg" alt="MCA Energies"/></a><div className="wrap inner">
    <section className="split contactIntro">
      <div>
        <a href={base}>{t("Home")}</a> / {t("Contact")}
        <h1>{t("Discuss a project")}</h1>
      </div>
      <div className="contactAside">
        <p>{t("Tell us what you need and where. Three short steps, about a minute.")}</p>
        <p><a href={base+'equipment/'}>{t("Browse equipment →")}</a></p>
      </div>
    </section>
    <Enquiry words={{...words.form,Equipment:t('Equipment')}} options={options} countries={countries(locale)}/>
    <section className="line contactOffices" id="offices">
      <h2>{t("Our offices")}</h2>
      <div className="split">{offices.map(office=><Office words={words.office} key={office.city} {...office} role={t(office.role)}/>)}</div>
    </section>
  </div></div>
}
