import EquipmentViewer from './equipment-viewer'
import { local, documentUrl } from './local'
import { enquiryPath, formatSpec, type Locale } from './catalogue'

export function Cards({ locale, full = false }: {locale:Locale; full?:boolean}) {
  const {t,base,items} = local(locale)
  const visible = items.filter(item => full || item.featured)
  return <div className={full ? 'catalogue' : 'cards'}>
    {visible.map(item => {
      const Heading = full ? 'h2' : 'h3'
      const pdf = documentUrl(locale,item.id)
      const first = item.specs[0]
      return <article key={item.id} id={full ? item.id : undefined} tabIndex={full ? -1 : undefined}>
        <img loading="lazy" src={'/'+item.image+'.webp'} alt={item.alt} width="760" height="504"/>
        <Heading>{item.name}</Heading>
        {full ? <>
          <p>{item.application}</p>
          {first && <dl>{item.specs.map(spec =>
            <div key={spec.label}><dt>{spec.label}</dt><dd>{formatSpec(spec.value,locale)}</dd></div>
          )}</dl>}
          <div className="equipmentActions">
            <EquipmentViewer locale={locale} item={item} />
            <a className="action primary" href={enquiryPath(locale,item.id)}
               aria-label={t("Request information about")+' '+item.name}>{t("Request information")}</a>
            {pdf ? <a href={pdf} download>{t("Datasheet (PDF) ↓")}</a> : <small>{t("Datasheet pending approval")}</small>}
          </div>
        </> : <>
          {first && <strong>{first.label} · {formatSpec(first.value,locale)}</strong>}
          <a href={base+'equipment/#'+item.id}>{t("View details →")}</a>
        </>}
      </article>
    })}
  </div>
}
