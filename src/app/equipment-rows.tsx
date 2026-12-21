import { useEffect, useRef, useState } from 'react'
import EquipmentViewer from './equipment-viewer'
import { enquiryPath, formatSpec, type Locale } from './catalogue'
import type { local } from './local'

type Item = ReturnType<typeof local>['items'][number]
type Labels = { request:string; requestAbout:string; datasheet:string; pending:string }

// Rows open by explicit activation or fragment. Without JavaScript all remain visible.
export default function EquipmentRows({ locale, items, pdfs, labels }:
  { locale:Locale; items:Item[]; pdfs:Record<string,string|undefined>; labels:Labels }) {
  const list = useRef<HTMLOListElement>(null)
  const [ready, setReady] = useState(false)
  const [open, setOpen] = useState<string|null>(null)
  const reveal = useRef<string|null>(null)
  const fr = locale === 'fr'

  // Deep links (#dual from the homepage, menu or solutions) open and pin a row.
  useEffect(() => {
    function fromHash() {
      const id = decodeURIComponent(location.hash.slice(1))
      if (!items.some(item => item.id === id)) return
      setOpen(id)
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block:'start' }))
    }
    fromHash()
    setReady(true)
    addEventListener('hashchange', fromHash)
    return () => removeEventListener('hashchange', fromHash)
  }, [items])

  // Animate each panel's height between 0 and its full height.
  useEffect(() => {
    if (!ready) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    list.current?.querySelectorAll<HTMLElement>('.eq-row').forEach(row => {
      const panel = row.querySelector<HTMLElement>('.eq-panel')
      const want = row.id === open
      if (want === (row.dataset.state === 'open')) return
      row.dataset.state = want ? 'open' : 'closed'
      if (reduce) {
        panel.style.height = want ? 'auto' : '0px'
        if (want) settle(row)
        return
      }
      panel.style.height = panel.getBoundingClientRect().height + 'px'
      panel.getBoundingClientRect()
      panel.style.height = want ? panel.scrollHeight + 'px' : '0px'
      const done = (event:TransitionEvent) => {
        if (event.target !== panel || event.propertyName !== 'height') return
        panel.removeEventListener('transitionend', done)
        if (row.dataset.state !== 'open') return
        panel.style.height = 'auto'
        settle(row)
      }
      panel.addEventListener('transitionend', done)
    })
  }, [open, ready])

  // After a click or deep link, bring the whole photo into view.
  function settle(row:HTMLElement) {
    if (reveal.current !== row.id) return
    reveal.current = null
    const figure = row.querySelector('.eq-figure').getBoundingClientRect()
    if (row.getBoundingClientRect().top < 0 || figure.bottom > innerHeight) {
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
      row.scrollIntoView({ block:'start', behavior: reduce ? 'auto' : 'smooth' })
    }
  }

  function toggle(id:string) {
    const close = open === id
    reveal.current = close ? null : id
    setOpen(close ? null : id)
    history.replaceState(null, '', close ? location.pathname + location.search : '#' + id)
  }

  return <ol className="eq-rows" ref={list} data-ready={ready ? '' : undefined}>
    {items.map((item, i) => {
      const pdf = pdfs[item.id]
      const first = item.specs[0]
      const expanded = !ready || open === item.id
      const engine = item.id === 'dual'
      const inspect = engine ? (fr ? 'Inspecter le moteur' : 'Inspect engine') : (fr ? 'Agrandir' : 'View equipment')
      return <li key={item.id} id={item.id} className="eq-row" tabIndex={-1}
        data-state={ready ? undefined : 'open'}>
        <h2 className="eq-heading">
          <button type="button" aria-expanded={expanded} aria-controls={item.id + '-panel'}
            onClick={() => toggle(item.id)}>
            <span className="eq-index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <span className="eq-name">{item.name}</span>
            {first && <span className="eq-meta">{formatSpec(first.value, locale)}</span>}
            <span className="eq-icon" aria-hidden="true"/>
          </button>
        </h2>
        <div className="eq-panel" id={item.id + '-panel'} role="region" aria-label={item.name}
          inert={ready && !expanded} style={ready ? { height: 0 } : undefined}>
          <div className="eq-body">
            <InspectFigure item={item} label={inspect} engine={engine}
              loading={fr ? 'Chargement' : 'Loading'}/>
            <div className="eq-details">
              <p className="eq-application">{item.application}</p>
              {first ? <dl>{item.specs.map(spec =>
                <div key={spec.label}><dt>{spec.label}</dt><dd>{formatSpec(spec.value, locale)}</dd></div>
              )}</dl> : <span/>}
              <div className="equipmentActions">
                <EquipmentViewer locale={locale} item={item}/>
                {item.model && <button type="button" className="eq-3d" onClick={event => {
                  event.currentTarget.closest('.eq-row')?.querySelector('.equipment-open')
                    ?.dispatchEvent(new CustomEvent('viewer-open', { detail:'3d' }))
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4z"/><path d="M4 7.4l8 4.6 8-4.6M12 12v9.2"/>
                  </svg>{fr ? 'Explorer en 3D' : 'Explore in 3D'}
                </button>}
                <a className="action primary" href={enquiryPath(locale, item.id)}
                  aria-label={labels.requestAbout + ' ' + item.name}>{labels.request}</a>
                {pdf ? <a href={pdf} download>{labels.datasheet}</a> : <small>{labels.pending}</small>}
              </div>
            </div>
          </div>
        </div>
      </li>
    })}
  </ol>
}

function InspectFigure({ item, label, engine, loading }:
  { item:Item; label:string; engine:boolean; loading:string }) {
  const figure = useRef<HTMLElement>(null)
  const [busy, setBusy] = useState(false)
  async function start() {
    if (busy) return
    const el = figure.current
    setBusy(true)
    const sources = engine ? ['/engine-assembled.webp', '/engine-cutaway.webp'] : [item.render + '.webp']
    await Promise.all(sources.map(src => {
      const image = new Image()
      image.src = src
      return image.decode().catch(() => {})
    }))
    setBusy(false)
    if (!el?.isConnected || el.closest("[inert]")) return
    el?.closest('.eq-row')?.querySelector<HTMLButtonElement>('.equipment-open')?.click()
    // The viewer returns focus to its own (hidden) trigger; send it to the badge.
    const watcher = new MutationObserver(() => {
      if (document.querySelector('dialog.equipment-view')) return
      watcher.disconnect()
      requestAnimationFrame(() => el?.querySelector<HTMLButtonElement>('.eq-inspect')?.focus({ preventScroll:true }))
    })
    watcher.observe(document.body, { childList:true })
  }

  return <figure className="eq-figure" ref={figure} data-busy={busy ? '' : undefined}
    onClick={event => { if (!(event.target as Element).closest('button')) start() }}>
    <img src={item.render + '.webp'} srcSet={item.render + '-960.webp 960w, ' + item.render + '.webp 1774w'}
      sizes="(max-width: 860px) 100vw, min(1580px, 92vw)" alt={item.renderAlt}
      width="1774" height="887" decoding="async" fetchPriority="low"/>
    <button type="button" className="eq-inspect" onClick={start} aria-label={label + ' · ' + item.name}
      aria-busy={busy}>
      <span className="eq-inspect-icon" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="10" cy="10" r="6.5"/><path d="M15 15l5.5 5.5M7 10h6M10 7v6"/>
        </svg>
      </span>
      <span className="eq-inspect-label" aria-hidden="true">{busy ? loading : label}</span>
    </button>
  </figure>
}
