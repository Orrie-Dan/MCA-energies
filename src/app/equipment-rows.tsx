import { useEffect, useRef, useState } from 'react'
import EquipmentViewer from './equipment-viewer'
import { enquiryPath, formatSpec, type Locale } from './catalogue'
import type { local } from './local'

type Item = ReturnType<typeof local>['items'][number]
type Labels = { request:string; requestAbout:string; datasheet:string; pending:string }

const HOVER_OPEN = 260   // hover intent before a row opens
const HOVER_CLOSE = 220  // grace period when the pointer leaves a row
const MIN_LOADER = 1100  // the inspect ring always takes at least this long

// Equipment index. A row opens on hover (fine pointers) or with its + button,
// growing vertically to reveal a full-width photo that drifts with the scroll.
// The + button pins a row open. Without JavaScript every row renders open.
export default function EquipmentRows({ locale, items, pdfs, labels }:
  { locale:Locale; items:Item[]; pdfs:Record<string,string|undefined>; labels:Labels }) {
  const list = useRef<HTMLOListElement>(null)
  const [ready, setReady] = useState(false)
  const [open, setOpen] = useState<string|null>(null)
  const pinned = useRef<string|null>(null)
  const reveal = useRef<string|null>(null)
  const hoverTimer = useRef(0)
  const fr = locale === 'fr'

  // Deep links (#dual from the homepage, menu or solutions) open and pin a row.
  useEffect(() => {
    function fromHash() {
      const id = decodeURIComponent(location.hash.slice(1))
      if (!items.some(item => item.id === id)) return
      pinned.current = id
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

  // Parallax with easing: each photo glides toward its scroll-based offset.
  useEffect(() => {
    if (!ready || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const figures = Array.from(list.current?.querySelectorAll<HTMLElement>('.eq-figure') ?? [])
    const current = new Map<HTMLElement, number>()
    function step() {
      frame = 0
      const vh = innerHeight
      let moving = false
      for (const figure of figures) {
        const box = figure.getBoundingClientRect()
        if (box.height < 1 || box.bottom < -50 || box.top > vh + 50) continue
        const progress = Math.max(-1, Math.min(1, (box.top + box.height / 2 - vh / 2) / (vh / 2 + box.height / 2)))
        const target = progress * -3
        const now = current.get(figure) ?? target
        const next = now + (target - now) * .085
        current.set(figure, next)
        figure.style.setProperty('--shift', next.toFixed(3) + '%')
        if (Math.abs(target - next) > .01) moving = true
      }
      if (moving) frame = requestAnimationFrame(step)
    }
    const request = () => { if (!frame) frame = requestAnimationFrame(step) }
    addEventListener('scroll', request, { passive:true })
    addEventListener('resize', request)
    const observer = new ResizeObserver(request)
    list.current?.querySelectorAll('.eq-panel').forEach(panel => observer.observe(panel))
    request()
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', request)
      removeEventListener('resize', request)
      observer.disconnect()
    }
  }, [ready])

  useEffect(() => () => clearTimeout(hoverTimer.current), [])

  const canHover = () => matchMedia('(hover: hover) and (pointer: fine)').matches
  function hoverIn(id:string) {
    if (!canHover() || pinned.current) return
    clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => setOpen(id), HOVER_OPEN)
  }
  function hoverOut() {
    if (!canHover() || pinned.current) return
    clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => setOpen(null), HOVER_CLOSE)
  }
  function toggle(id:string) {
    clearTimeout(hoverTimer.current)
    const close = pinned.current === id
    pinned.current = close ? null : id
    reveal.current = close ? null : id
    setOpen(close ? null : id)
    history.replaceState(null, '', close ? location.pathname + location.search : '#' + id)
    if (!close && open === id) {
      const row = document.getElementById(id)
      if (row) settle(row)
    }
  }

  return <ol className="eq-rows" ref={list} data-ready={ready ? '' : undefined}>
    {items.map((item, i) => {
      const pdf = pdfs[item.id]
      const first = item.specs[0]
      const expanded = !ready || open === item.id
      const engine = item.id === 'dual'
      const inspect = engine ? (fr ? 'Inspecter le moteur' : 'Inspect engine') : (fr ? 'Agrandir' : 'View equipment')
      return <li key={item.id} id={item.id} className="eq-row" tabIndex={-1}
        data-state={ready ? undefined : 'open'}
        onPointerEnter={() => hoverIn(item.id)} onPointerLeave={hoverOut}>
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

// The photo is the way into the viewer. On fine pointers a round badge follows
// the cursor; clicking anywhere on the photo (or the badge, by keyboard or
// touch) runs a ring loader while the viewer's artwork preloads, then opens it.
function InspectFigure({ item, label, engine, loading }:
  { item:Item; label:string; engine:boolean; loading:string }) {
  const figure = useRef<HTMLElement>(null)
  const [busy, setBusy] = useState(false)
  const progress = useRef(0)

  // Smoothly follow the pointer.
  useEffect(() => {
    const el = figure.current
    if (!el || !matchMedia('(hover: hover) and (pointer: fine)').matches) return
    let frame = 0, x = 0, y = 0, tx = 0, ty = 0, placed = false
    function step() {
      x += (tx - x) * .18
      y += (ty - y) * .18
      el.style.setProperty('--cx', x.toFixed(1) + 'px')
      el.style.setProperty('--cy', y.toFixed(1) + 'px')
      frame = Math.abs(tx - x) + Math.abs(ty - y) > .3 ? requestAnimationFrame(step) : 0
    }
    function move(event:PointerEvent) {
      const box = el.getBoundingClientRect()
      tx = event.clientX - box.left
      ty = event.clientY - box.top
      if (!placed) { x = tx; y = ty; placed = true }
      el.dataset.cursor = ''
      if (!frame) frame = requestAnimationFrame(step)
    }
    function leave() { delete el.dataset.cursor; placed = false }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [])

  async function start() {
    if (busy) return
    const el = figure.current
    setBusy(true)
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const sources = engine ? ['/engine-assembled.webp', '/engine-cutaway.webp'] : [item.render + '.webp']
    let loaded = false
    const assets = Promise.all(sources.map(src => {
      const image = new Image()
      image.src = src
      return image.decode().catch(() => {})
    })).then(() => { loaded = true })
    // Ease toward 90% while loading, then finish the ring once assets are in.
    const began = performance.now()
    // Time-based easing, so a throttled or busy frame rate cannot stall it.
    await new Promise<void>(resolve => {
      let last = began
      function tick(now:number) {
        const elapsed = now - began
        const target = loaded && elapsed > (reduce ? 0 : MIN_LOADER) ? 1 : .9 * (1 - Math.exp(-elapsed / 520))
        const ease = reduce ? 1 : 1 - Math.exp(-(now - last) / 160)
        last = now
        progress.current += (target - progress.current) * ease
        el?.style.setProperty('--progress', progress.current.toFixed(4))
        if (target === 1 && progress.current > .99) {
          el?.style.setProperty('--progress', '1')
          return resolve()
        }
        requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
    await assets
    el?.closest('.eq-row')?.querySelector<HTMLButtonElement>('.equipment-open')?.click()
    // The viewer returns focus to its own (hidden) trigger; send it to the badge.
    const watcher = new MutationObserver(() => {
      if (document.querySelector('dialog.equipment-view')) return
      watcher.disconnect()
      requestAnimationFrame(() => el?.querySelector<HTMLButtonElement>('.eq-inspect')?.focus({ preventScroll:true }))
    })
    watcher.observe(document.body, { childList:true })
    setTimeout(() => {
      progress.current = 0
      el?.style.setProperty('--progress', '0')
      setBusy(false)
    }, 400)
  }

  return <figure className="eq-figure" ref={figure} data-busy={busy ? '' : undefined}
    onClick={event => { if (!(event.target as Element).closest('button')) start() }}>
    <img src={item.render + '.webp'} srcSet={item.render + '-960.webp 960w, ' + item.render + '.webp 1774w'}
      sizes="(max-width: 860px) 100vw, min(1580px, 92vw)" alt={item.renderAlt}
      width="1774" height="887" decoding="async" fetchPriority="low"/>
    <button type="button" className="eq-inspect" onClick={start} aria-label={label + ' · ' + item.name}
      aria-busy={busy}>
      <svg className="eq-ring" viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="56" pathLength="1"/>
        <circle className="eq-ring-fill" cx="60" cy="60" r="56" pathLength="1"/>
      </svg>
      <span className="eq-inspect-icon" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="10" cy="10" r="6.5"/><path d="M15 15l5.5 5.5M7 10h6M10 7v6"/>
        </svg>
      </span>
      <span className="eq-inspect-label" aria-hidden="true">{busy ? loading : label}</span>
    </button>
  </figure>
}
