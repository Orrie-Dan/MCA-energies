import { capacities, timings, readPlan } from '../../site-plan'
import { useEffect, useRef, useState, type FormEvent } from 'react'

const endpoint = process.env.NEXT_PUBLIC_ENQUIRY_URL
const preview = process.env.NEXT_PUBLIC_ENQUIRY_PREVIEW === '1'
const messages = {
  idle: '', sending: 'Checking your enquiry…',
  preview: 'Preview complete. Your enquiry passed validation. No email was sent.',
  accepted: 'Your enquiry has been accepted for delivery.',
  invalid: 'Check the required fields, email address and project details.',
  failed: 'We could not confirm delivery. Your entries are still here. Please try again.',
  limited: 'Too many attempts. Please wait a minute before trying again.',
  copied: 'Brief copied. Nothing has been sent.',
  copyFailed: 'Could not copy automatically. Select the summary and copy it.'
}

/** Each need carries starter sentences that the visitor can add to the notes. */
const needs = [
  {id:'rental', title:'Temporary power', text:'Rental generation while a plant is built, or for a site that needs power now.',
    starters:['Bridge until a permanent plant is ready.','Backup for an unreliable supply.','Power for a remote site.']},
  {id:'plant', title:'A permanent power plant', text:'Thermal, dual-fuel or solar, from design to operation.',
    starters:['Gas is available on site.','We want to sell power to the utility.','Combine solar with storage.']},
  {id:'equipment', title:'Equipment', text:'Generating sets, transformers, solar, storage and spares.',
    starters:['Buy new equipment.','Spares and service kits.','Replace existing units.']},
  {id:'operate', title:'Operation and maintenance', text:'Keep an existing plant running at its rated output.',
    starters:['Output is below the plant rating.','A major overhaul is due.','A long-term operating contract.']},
  {id:'other', title:'Something else', text:'Grid connection, engineering studies or advice.',
    starters:['Connect a plant to the grid.','A feasibility study for a new site.','Not sure where to start.']}
] as const
type Need = typeof needs[number]['id']
const steps = ['Your need','The site','Your details']

function NeedArt({id}:{id:Need}) {
  const s = {fill:'none',stroke:'currentColor',strokeWidth:1.4,strokeLinecap:'round' as const,strokeLinejoin:'round' as const}
  return <svg className="brief-art" viewBox="0 0 64 40" aria-hidden="true">
    {id==='rental' ? <g {...s}><rect x="6" y="12" width="40" height="20" rx="1.5"/><path d="M12 12v20M18 12v20M24 12v20M46 18h8l4 6v8H46M10 36a3 3 0 1 0 6 0M40 36a3 3 0 1 0 6 0M50 36a3 3 0 1 0 6 0"/><path className="brief-art-accent" d="M33 17l-4 6h5l-4 6"/></g>
    : id==='plant' ? <g {...s}><path d="M6 34h52M10 34V20l10 6v-6l10 6v-6l10 6V8h8v26"/><path d="M44 8V4m4 4V2"/><rect className="brief-art-fill" x="14" y="28" width="5" height="6"/><rect className="brief-art-fill" x="24" y="28" width="5" height="6"/></g>
    : id==='equipment' ? <g {...s}><rect x="8" y="12" width="34" height="20" rx="2"/><path d="M14 18h10m-10 5h16m-16 5h7M42 18h8v8h-8M50 22h6M12 32v4m26-4v4"/><circle className="brief-art-fill" cx="35" cy="20" r="3.5"/></g>
    : id==='operate' ? <g {...s}><circle cx="26" cy="21" r="12"/><circle cx="26" cy="21" r="4"/><path d="M26 5v4m0 24v4M10 21h4m24 0h4"/><path className="brief-art-accent" d="M41 34l9-9a4 4 0 1 1 5 5l-9 9"/></g>
    : <g {...s}><path d="M10 10h34a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H24l-8 6v-6h-6a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4Z"/><circle className="brief-art-fill" cx="19" cy="20" r="1.8"/><circle className="brief-art-fill" cx="27" cy="20" r="1.8"/><circle className="brief-art-fill" cx="35" cy="20" r="1.8"/></g>}
  </svg>
}

function Chips({name,legend,values,value,set,t}:{name:string;legend:string;values:string[];value:string;set:(v:string)=>void;t:(v:string)=>string}) {
  return <fieldset className="brief-chips">
    <legend>{legend}</legend>
    <div>{values.map(v=><label key={v}>
      <input type="radio" name={name} value={v} checked={value===v} onChange={()=>set(v)}/>
      <span>{t(v)}</span>
    </label>)}</div>
  </fieldset>
}

type Props = {words:Record<string,string>;options:{id:string;name:string}[]; countries:{code:string;name:string}[]}

export default function Enquiry({options,countries,words}:Props) {
  const t=(v:string)=>words[v]||v
  const [step,setStep] = useState(0)
  const [need,setNeed] = useState<Need|''>('')
  const [selected,setSelected] = useState('')
  const [country,setCountry] = useState('')
  const [capacity,setCapacity] = useState('')
  const [timing,setTiming] = useState('')
  const [notes,setNotes] = useState('')
  const [contact,setContact] = useState({name:'',organisation:'',email:''})
  const [state,setState] = useState<keyof typeof messages>('idle')
  const busy = useRef(false)
  const request = useRef({body:'',id:''})
  const heading = useRef<HTMLHeadingElement>(null)
  const notesField = useRef<HTMLTextAreaElement>(null)
  const moved = useRef(false)
  const done = state === 'accepted' || state === 'preview'
  const chosen = needs.find(n=>n.id===need)
  const itemName = options.find(o=>o.id===selected)?.name
  const countryName = countries.find(c=>c.code===country)?.name

  useEffect(()=>{
    function sync() {
      const id = new URLSearchParams(location.search).get('equipment')
      const item = options.find(o=>o.id===id)?.id || ''
      setSelected(item)
      if (item) setNeed('equipment')
    }
    const plan=readPlan(new URLSearchParams(location.search))
    if (plan) {
      setTiming(plan.timing)
      setCapacity(plan.capacity)
      setNotes(plan.notes)
    }
    sync()
    window.addEventListener('popstate',sync)
    return ()=>window.removeEventListener('popstate',sync)
  },[options])

  useEffect(()=>{
    if (moved.current) heading.current?.focus({preventScroll:true})
    if (moved.current) document.getElementById('enquiry')?.scrollIntoView({
      block:matchMedia('(max-width: 767px)').matches ? 'start' : 'nearest'
    })
    moved.current = true
  },[step])

  function change(id:string) {
    setSelected(id)
    const url = new URL(location.href)
    if (id) url.searchParams.set('equipment',id)
    else url.searchParams.delete('equipment')
    history.replaceState(history.state,'',url)
    window.dispatchEvent(new Event('equipment-change'))
  }
  function go(next:number) { if (!busy.current) { setState('idle'); setStep(next) } }
  function addStarter(text:string) {
    setNotes(prev=>prev.trim() ? prev.trimEnd()+' '+text : text)
    notesField.current?.focus({preventScroll:true})
  }

  // Staff read the brief in English, whatever the page language.
  const brief = [
    'Need: '+(chosen?.title || ''),
    ...(itemName ? ['Equipment: '+itemName] : []),
    'Site country: '+(country ? new Intl.DisplayNames(['en'],{type:'region'}).of(country)+' ('+country+')' : ''),
    'Capacity: '+(capacity || 'Not given'),
    'Timing: '+(timing || 'Not given'),
    ...(notes.trim() ? ['','Notes:',notes.trim()] : [])
  ].join('\n')

  async function send() {
    if (!endpoint || busy.current || done) return
    const data = {...contact,country,equipment:need==='equipment'?selected:'',message:brief,website:''}
    const body = JSON.stringify(data)
    busy.current = true
    setState('sending')
    try {
      if (request.current.body !== body) request.current = {body,id:crypto.randomUUID()}
      const response = await fetch(endpoint,{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({...data,requestId:request.current.id}),
        signal:AbortSignal.timeout(12000)
      })
      if (response.status === 429) return setState('limited')
      if (response.status === 400) return setState('invalid')
      const result = await response.json()
      if (!response.ok || result.status !== (preview?'preview':'accepted')) throw Error()
      setState(preview?'preview':'accepted')
    } catch {
      setState('failed')
    } finally {
      busy.current = false
    }
  }
  async function copy() {
    const text = [brief,'',contact.name,contact.organisation,contact.email].join('\n').trim()
    try { await navigator.clipboard.writeText(text); setState('copied') }
    catch { setState('copyFailed') }
  }
  function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (step===0 && !need) return
    if (step<2) return go(step+1)
    send()
  }

  const titles = ['What do you need?','Where is the site?','Where should we reply?']
  const hints = [
    'Choose the closest fit. You can explain the details next.',
    'Rough figures are fine. Only the country is required.',
    'Our Dubai or Abidjan team will reply by email.'
  ]

  return <div id="enquiry" className="brief">
    <aside className="brief-rail" data-label={t(steps[step])}>
    <img src="/reversed.svg" alt="" width="120" height="31"/>
    <ol aria-label={t('Enquiry progress')}>
      {steps.map((label,i)=><li key={label} aria-current={step===i?'step':undefined} data-done={step>i||undefined}>
        {step>i && !done
          ? <button type="button" onClick={()=>go(i)}><b>✓</b>{t(label)}<span className="sr-only"> ({t('edit')})</span></button>
          : <span><b>{'0'+(i+1)}</b>{t(label)}</span>}
      </li>)}
    </ol>
    <p>{t('A specialist from our Dubai or Abidjan team replies to every enquiry.')}</p>
    </aside>
    <div className="brief-card">
      <div className="brief-top"><span>{t('Project enquiry')}</span><span>{'0'+(step+1)} / 03</span></div>
      <div className="brief-progress" aria-hidden="true"><span style={{width:((step+1)/3*100)+'%'}}/></div>
      {preview && <p className="brief-note">{t('Local preview. Use sample details only. No email will be sent.')}</p>}
      <form className="brief-panel" key={step} onSubmit={submit}>
        <h2 ref={heading} tabIndex={-1}>{t(titles[step])}</h2>
        <p className="brief-hint">{t(hints[step])}</p>

        {step===0 && <>
          <fieldset className="brief-needs">
            <legend className="sr-only">{t(titles[0])}</legend>
            {needs.map(n=><label key={n.id}>
              <input type="radio" name="need" value={n.id} checked={need===n.id} onChange={()=>setNeed(n.id)} required/>
              <span className="brief-need">
                <NeedArt id={n.id}/>
                <strong>{t(n.title)}</strong>
                <small>{t(n.text)}</small>
                <i aria-hidden="true">{need===n.id?'✓':'+'}</i>
              </span>
            </label>)}
          </fieldset>
          {need==='equipment' && <label className="brief-field">{t('Which equipment? (optional)')}
            <select name="equipment" value={selected} onChange={e=>change(e.target.value)}>
              <option value="">{t('Not sure yet')}</option>
              {options.map(item=><option value={item.id} key={item.id}>{item.name}</option>)}
            </select>
          </label>}
        </>}

        {step===1 && <>
          <div className="brief-context"><span aria-hidden="true">↳</span>{chosen && t(chosen.title)}{itemName && ' · '+itemName}
            <button type="button" onClick={()=>go(0)}>{t('Change')}</button></div>
          <label className="brief-field">{t('Country')}
            <select name="country" required value={country} onChange={e=>setCountry(e.target.value)} autoComplete="country">
              <option value="" disabled>{t('Choose a country')}</option>
              {countries.map(c=><option key={c.code} value={c.code}>{c.name}</option>)}
            </select>
          </label>
          <Chips name="capacity" legend={t('Approximate capacity')} values={capacities} value={capacity} set={setCapacity} t={t}/>
          <Chips name="timing" legend={t('When do you need it?')} values={timings} value={timing} set={setTiming} t={t}/>
          <div className="brief-notes">
            <label className="brief-field" htmlFor="brief-notes">{t('Anything else? (optional)')}</label>
            {chosen && <div className="brief-starters" role="group" aria-label={t('Add a starting sentence')}>
              {chosen.starters.map(s=>{
                const added = notes.includes(t(s))
                return <button key={s} type="button" aria-pressed={added} disabled={added} onClick={()=>addStarter(t(s))}>
                  <span aria-hidden="true">{added?'✓':'+'}</span>{t(s)}
                </button>
              })}
            </div>}
            <textarea id="brief-notes" ref={notesField} name="message" rows={3} maxLength={3000} value={notes}
              onChange={e=>setNotes(e.target.value)} placeholder={t('Fuel available, grid access, existing equipment…')}/>
          </div>
        </>}

        {step===2 && <>
          <dl className="brief-summary">
            <div><dt>{t('Need')}</dt><dd>{chosen && t(chosen.title)}{itemName && ' · '+itemName}</dd><dd><button type="button" onClick={()=>go(0)} disabled={done}>{t('Edit')}</button></dd></div>
            <div><dt>{t('Site')}</dt><dd>{[countryName,capacity&&t(capacity),timing&&t(timing)].filter(Boolean).join(' · ')}</dd><dd><button type="button" onClick={()=>go(1)} disabled={done}>{t('Edit')}</button></dd></div>
            {notes.trim() && <div><dt>{t('Notes')}</dt><dd className="brief-quote">{notes.trim()}</dd></div>}
          </dl>
          <fieldset className="brief-contact" disabled={state==='sending' || done}>
            <legend className="sr-only">{t('Your details')}</legend>
            {([['name','Full name','name',100,'text'],['organisation','Organisation','organization',160,'text'],['email','Email address','email',254,'email']] as const).map(([key,label,auto,max,type])=>
              <label className="brief-field" key={key}>{t(label)}
                <input name={key} type={type} required autoComplete={auto} maxLength={max} value={contact[key]}
                  onChange={e=>{setContact({...contact,[key]:e.target.value}); if(!busy.current) setState('idle')}}/>
              </label>)}
            <input type="text" name="website" tabIndex={-1} hidden autoComplete="off" readOnly value=""/>
          </fieldset>
        </>}

        <div className="brief-actions">
          {step>0 ? <button type="button" className="brief-back" onClick={()=>go(step-1)} disabled={state==='sending'||done}>← {t('Back')}</button>
            : <span className="brief-small">{t('Three short steps.')}</span>}
          {step<2 ? <button className="action primary" type="submit" disabled={step===0 && !need}>{t('Continue')}</button>
            : endpoint ? <button className="action primary" type="submit" disabled={done||state==='sending'}>
                {state==='sending'?t('Please wait'):preview?t('Test enquiry'):t('Send enquiry')}</button>
            : <button className="action primary" type="button" onClick={copy}>{t('Copy my brief')}</button>}
        </div>
      </form>
      <p className="brief-status" role="status" aria-live="polite">
        {t(messages[state]) || (step===2 && !endpoint ? t('Online enquiries are not enabled yet.') : '')}
      </p>
    </div>
  </div>
}
