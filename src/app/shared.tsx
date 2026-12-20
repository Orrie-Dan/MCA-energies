import {local} from './local'
import type {Locale} from './catalogue'
import { models, offices } from './content'

export function Offices({locale}:{locale:Locale}) {
  const {t} = local(locale)
  return <section className="split line" id="offices">
    <h2>{t("Our offices")}</h2>
    <div className="split">{offices.map(({city, role}) =>
      <div key={city}><h3>{city}</h3>{t(role)}</div>
    )}</div>
  </section>
}

export function Delivery({locale}:{locale:Locale}) {
  const {t} = local(locale)
  return <section className="split" id="delivery">
    <h2>{t("How we work")}</h2>
    <div>{models.map(([name,desc]) =>
      <div className="model" key={name}><b>{t(name)}</b><span>{t(desc)}</span></div>
    )}</div>
  </section>
}
