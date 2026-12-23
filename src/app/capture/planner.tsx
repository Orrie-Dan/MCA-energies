import { useState } from 'react'
import { fields } from '../site-plan'
import type { Locale } from '../catalogue'
import { local } from '../local'

const french:Record<string,string> = {
  Industry:'Secteur', Mining:'Mines', Manufacturing:'Industrie', Utility:'Service public', Other:'Autre',
  'Available fuel':'Combustible disponible', 'Natural gas':'Gaz naturel','Diesel and gas':'Diesel et gaz',
  'No fuel on site':'Aucun sur site', 'Grid access':'Accès au réseau', Connected:'Raccordé',
  Unreliable:'Instable','Off-grid':'Hors réseau','Connection planned':'Raccordement prévu'
}

export function Planner({locale}:{locale:Locale}) {
  const {t,base}=local(locale)
  const fr=locale==='fr'
  const label=(s:string)=>fr ? french[s] || t(s) : s
  const [answers,setAnswers]=useState<Record<string,string>>({})
  const {industry,capacity,fuel,grid,timing}=answers
  const connected=grid && grid!=='Off-grid'
  return <section className="ih-plan ih-split" id="plan">
    <div>
      <small>FIG. 03 / {fr?'Étude du site':'Site planning'}</small>
      <h2>{fr?'Décrivez votre projet':'Plan your power supply'}</h2>
      <p>{fr?'Ces cinq réponses seront ajoutées à votre demande.':'Your answers will carry over to your project brief.'}</p>
      <figure>
        <svg viewBox="0 0 420 176" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M16 141H404M210 140V36" strokeDasharray="3 6" opacity=".4"/>
          <g opacity={industry?1:.28}>
            <path d="M294 140V95l28-16v16l28-16v16h8V56h13v84M308 140v-26h24v26M342 114h16v10h-16z"/>
            <path d="M359 65h11" stroke="#bc4810" strokeWidth="4"/>
          </g>
          {capacity && <g><rect x="146" y="91" width="114" height="48" rx="3"/>
            <circle cx="173" cy="115" r="15"/><path d="M203 104h43m-43 7h43m-43 7h43m-43 7h43M260 116h34" />
          </g>}
          {fuel && !['No fuel on site','Not sure yet'].includes(fuel) && <g>
            <rect x="38" y="96" width="73" height="35" rx="17"/><path d="M54 131v9m39-9v9m18-26h35M66 95v-6h15v6"/>
          </g>}
          {connected && <g strokeDasharray={grid==='Connection planned'?'5 4':undefined}>
            <path d="M52 81l14-64 14 64-22-32h16L52 81M42 35h48L66 17 42 35M90 35Q209 66 318 35v44"/>
          </g>}
          {timing && <path stroke="#bc4810" strokeWidth="3" d="M16 155H404"/>}
        </svg>
        <figcaption aria-live="polite">{fields.map(({key})=>answers[key] && label(answers[key])).filter(Boolean).join(' · ') || (fr?'Sélectionnez les paramètres du site':'Choose your site conditions')}</figcaption>
      </figure>
      <p className="ih-note">{fr?'Schéma indicatif. La conception et le dimensionnement nécessitent une étude technique.':'Illustrative layout only. An engineer will need to verify the design and capacity.'}</p>
    </div>
    <form action={base+'contact/#enquiry'} method="get">
      {fields.map(({key,label:title,options},i)=><label className="ih-row" key={key} onClick={event=>{
        const select = event.currentTarget.querySelector('select')
        if (!select?.showPicker || select.contains(event.target as Node)) return
        event.preventDefault()
        select.focus({preventScroll:true})
        select.showPicker()
      }}>
        <b>0{i+1}</b><span>{label(title)}</span>
        <select name={key} required value={answers[key]||''} onChange={e=>setAnswers({...answers,[key]:e.target.value})}>
          <option hidden disabled value="">{fr?'Choisir':'Select'}</option>
          {options.map(v=><option key={v} value={v}>{label(v)}</option>)}
        </select>
      </label>)}
      <button type="submit">{fr?'Continuer vers la demande':'Continue to project brief'} <span aria-hidden="true">↗︎</span></button>
    </form>
  </section>
}
