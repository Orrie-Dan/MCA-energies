import { local, documentUrl, type PageProps } from '../../local'
import EquipmentRows from '../../equipment-rows'

export function generateMetadata({params}:PageProps) {
  const { t } = local(params.locale)
  return {title:t("Power equipment | MCA Energies"),description:t("Browse generating sets, transformers, solar equipment and service kits.")}
}

export default function Equipment({params}:PageProps) {
  const {locale,t,base,items} = local(params.locale)
  const pdfs = Object.fromEntries(items.map(item => [item.id, documentUrl(locale,item.id)]))
  return <div className="mca-inner ip-equipment">
    <a className="ip-brand" href={base}><img src="/reversed.svg" alt="MCA Energies"/></a><section className="wrap equipment eq-page">
    <div className="ip-mast"><a href={base}>{t("← Home")}</a>
    <div className="eq-intro">
      <h1>{t("Power equipment")}</h1>
      <p>{t("Explore generators, plant systems and service equipment. Choose a category to go directly to its specifications.")}</p>
    </div>
    <img src={items[0].render+".webp"} alt={items[0].renderAlt}/></div>
    {items.some(i=>!i.approved) && <p className="notice">{t("Design preview · Specifications and illustrations await MCA approval.")}</p>}
    <EquipmentRows locale={locale} items={items} pdfs={pdfs} labels={{
      request:t("Request information"), requestAbout:t("Request information about"),
      datasheet:t("Datasheet (PDF) ↓"), pending:t("Datasheet pending approval")
    }}/>
  </section></div>
}
