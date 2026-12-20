import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

/**
 * Shared shell for the animated solution schematics.
 *
 * A schematic supplies its SVG artwork as children (plain elements in the
 * viewBox's coordinates) plus its parts and modes. The shell draws the
 * hotspot leaders and buttons, the mode or step switch, replay/auto-cycle,
 * pause/resume, the description panel and the status line. It never touches
 * the artwork: it only sets data attributes on the figure, and CSS does the
 * rest ("Blueprint" block in style.css plus the rules generated below).
 *
 * Artwork conventions:
 *  - data-part="<part id>"        recedes while another hotspot is hovered
 *  - data-mode-only="<mode> ..."  shown only in the listed modes
 *  - data-mode-dim="<mode> ..."   faded (not hidden) outside the listed modes
 *  - data-from="<step>"           revealed once a step sequence reaches it
 *  - .bp-flow / .bp-dash          dashed stroke that travels along a path
 *  - .bp-spin                     rotates about --ox/--oy once per --bp-spin
 *  - .bp-fan                      rotates about its own centre
 *  - .bp-stroke, .bp-rise, .bp-pulse, .bp-scan, .bp-tr (state transitions)
 * Per-solution state styling keys off #<id>[data-mode] or [data-step].
 */
export type BlueprintPart = {
  id: string
  title: string
  text: string
  /** Hotspot position, in viewBox units */
  x: number
  y: number
  /** End of the leader line, in viewBox units */
  tx: number
  ty: number
}
export type BlueprintMode = {
  id: string
  label: string
  /** Panel heading; defaults to the linked part's title or the label */
  title?: string
  text: string
  /** Hotspot this mode describes (selected when the mode is chosen) */
  part?: string
  /** Short state line, e.g. "Battery discharge" */
  status?: string
  /** Decorative glyph shown before the label */
  icon?: string
}
export type BlueprintCycle = {
  label: string
  /** Mode ids in play order; defaults to every mode once */
  sequence?: string[]
  /** Milliseconds per state */
  interval: number
  repeat?: boolean
}
export type BlueprintWords = {
  pause: string; resume: string; stop: string; modes: string; parts: string; note: string
}

type Props = {
  id: string
  title: string
  description: string
  width: number
  height: number
  parts?: BlueprintPart[]
  /** Modes in which the hotspots are shown (default: all) */
  partModes?: string[]
  modes?: BlueprintMode[]
  /** Modes are cumulative steps: numbered buttons, data-step / data-from */
  steps?: boolean
  initialMode?: string
  initialPart?: string
  cycle?: BlueprintCycle
  /** Drawing only (e.g. inside a link card): no hotspots, panel or controls.
      The states advance on their own while visible, unless reduced motion. */
  bare?: boolean
  words: BlueprintWords
  children: ReactNode
}

type Selection = { part: string } | { mode: true }
const pad = (i:number)=>String(i+1).padStart(2,'0')

export function Blueprint(props:Props) {
  const {id,title,description,width,height,partModes,modes=[],steps,cycle,bare,words,children} = props
  const parts = bare ? [] : props.parts || []
  const root = useRef<HTMLElement>(null)
  const startMode = modes.find(m=>m.id===props.initialMode) || modes[0]
  const [mode,setMode] = useState(startMode?.id)
  const [selected,setSelected] = useState<Selection>(
    props.initialPart ? {part:props.initialPart} : startMode?.part ? {part:startMode.part} : modes.length ? {mode:true} : {part:parts[0]?.id})
  const [focus,setFocus] = useState<string>()
  const [paused,setPaused] = useState(false)
  const [offscreen,setOffscreen] = useState(false)
  const [entered,setEntered] = useState(false)
  const [playing,setPlaying] = useState(false)
  const [beat,setBeat] = useState(0)

  // Suspend motion while off screen or in a hidden tab; reveal on first view.
  useEffect(()=>{
    const el = root.current
    if (!el) return
    let visible = true
    const sync = () => setOffscreen(!visible || document.hidden)
    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry])=>{
          visible = entry.isIntersecting
          if (visible) setEntered(true)
          sync()
        },{rootMargin:'80px'})
      : undefined
    if (observer) observer.observe(el); else setEntered(true)
    document.addEventListener('visibilitychange',sync)
    return ()=>{ observer?.disconnect(); document.removeEventListener('visibilitychange',sync) }
  },[])

  const sequence = cycle?.sequence || modes.map(m=>m.id)

  function apply(next:BlueprintMode) {
    setMode(next.id)
    setSelected(next.part ? {part:next.part} : {mode:true})
  }

  // Replay / auto-cycle: one state per interval, held while paused or hidden.
  useEffect(()=>{
    if (!playing || paused || offscreen || !cycle) return
    const timer = window.setTimeout(()=>{
      const at = beat + 1
      if (at >= sequence.length && !cycle.repeat) { setPlaying(false); return }
      const index = at % sequence.length
      const next = modes.find(m=>m.id===sequence[index])
      if (next) apply(next)
      setBeat(index)
    },cycle.interval)
    return ()=>window.clearTimeout(timer)
  })

  // Bare drawings show their states in turn while on screen.
  useEffect(()=>{
    if (!bare || modes.length < 2 || offscreen || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setTimeout(()=>{
      const next = modes[(modes.findIndex(m=>m.id===mode) + 1) % modes.length]
      apply(next)
    },Math.max(cycle?.interval || 0, 3200))
    return ()=>window.clearTimeout(timer)
  })

  function toggleCycle() {
    if (playing) { setPlaying(false); return }
    const first = modes.find(m=>m.id===sequence[0])
    if (first) apply(first)
    setBeat(0); setPaused(false); setPlaying(true)
  }

  const current = modes.find(m=>m.id===mode)
  const modeIndex = current ? modes.indexOf(current) : -1
  const showParts = !partModes || (mode !== undefined && partModes.includes(mode))
  const part = 'part' in selected ? parts.find(p=>p.id===selected.part) : undefined
  const linked = current && part && current.part===part.id
  const panel = part
    ? {n:pad(parts.indexOf(part)), title:(linked && current.title) || part.title, text:linked ? current.text : part.text}
    : current ? {n:pad(modeIndex), title:current.title || current.label, text:current.text} : undefined
  const pct = (v:number,of:number)=>(v/of*100)+'%'

  // Cumulative step flags: data-s1 … data-sN once the sequence reaches them.
  const stepFlags = steps ? Object.fromEntries(modes.slice(1).map((_,k)=>[`data-s${k+1}`, modeIndex>k ? '' : undefined])) : {}
  const css = [
    parts.length ? parts.map(p=>`#${id}[data-focus="${p.id}"] [data-part="${p.id}"]`).join(',')+'{opacity:1}' : '',
    modes.length ? `#${id} [data-mode-only]{opacity:0;pointer-events:none}#${id} [data-mode-dim]{opacity:.12}` +
      modes.map(m=>`#${id}[data-mode="${m.id}"] :is([data-mode-only~="${m.id}"],[data-mode-dim~="${m.id}"])`).join(',')+'{opacity:1;pointer-events:auto}' : '',
    steps ? modes.slice(1).map((_,k)=>`#${id}:not([data-s${k+1}]) [data-from="${k+1}"]`).join(',')+'{opacity:0;transform:translateY(-18px);pointer-events:none}' : ''
  ].join('')

  return <figure ref={root} id={id} className="bp" aria-labelledby={id+'-title'}
    data-mode={mode} data-step={steps ? modeIndex : undefined} {...stepFlags}
    data-paused={paused||undefined} data-offscreen={offscreen||undefined}
    data-entered={entered||undefined} data-focus={focus} data-playing={playing||undefined} data-bare={bare||undefined}>
    <style>{css}</style>
    <div className="bp-stage">
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby={id+'-title '+id+'-desc'}>
        <title id={id+'-title'}>{title}</title>
        <desc id={id+'-desc'}>{description}</desc>
        {children}
        {parts.length > 0 && <g className="bp-leaders" aria-hidden="true" data-hidden={!showParts||undefined}>
          {parts.map(p=><g key={p.id} data-on={(part?.id===p.id)||undefined}>
            <path d={`M${p.x} ${p.y}L${p.tx} ${p.ty}`}/><circle cx={p.tx} cy={p.ty} r="2.5"/>
          </g>)}
        </g>}
      </svg>
      {parts.length > 0 && <div className="bp-hotspots" role="group" aria-label={words.parts} hidden={!showParts}>
        {parts.map((p,i)=><button key={p.id} type="button" className="bp-hotspot"
          style={{left:pct(p.x,width),top:pct(p.y,height),'--bp-i':i} as CSSProperties}
          aria-pressed={part?.id===p.id} aria-controls={id+'-panel'}
          onClick={()=>setSelected({part:p.id})}
          onPointerEnter={e=>e.pointerType==='mouse' && setFocus(p.id)} onPointerLeave={()=>setFocus(undefined)}
          onFocus={()=>setFocus(p.id)} onBlur={()=>setFocus(undefined)}>
          <span aria-hidden="true">{pad(i)}</span><span className="sr-only">{p.title}</span>
        </button>)}
      </div>}
    </div>
    {!bare && <figcaption className="bp-bar">
      {panel && <div className="bp-panel" id={id+'-panel'} aria-live="polite">
        <b aria-hidden="true">{panel.n}</b>
        <div><strong>{panel.title}</strong><p>{panel.text}</p></div>
      </div>}
      <div className="bp-controls">
        {modes.length > 0 && <div className="bp-modes" role="group" aria-label={words.modes} data-steps={steps||undefined}>
          {modes.map((m,i)=><button key={m.id} type="button" aria-pressed={m.id===mode}
            onClick={()=>{ setPlaying(false); apply(m) }}>
            {steps ? <i aria-hidden="true">{pad(i)}</i> : m.icon ? <i aria-hidden="true">{m.icon}</i> : <i aria-hidden="true" data-swatch={m.id}/>}
            {m.label}
          </button>)}
        </div>}
        <div className="bp-playback">
          {cycle && <button type="button" className="bp-pause bp-replay" aria-pressed={playing} onClick={toggleCycle}>
            <svg viewBox="0 0 16 16" aria-hidden="true">{playing
              ? <rect x="4" y="4" width="8" height="8" rx="1" fill="currentColor"/>
              : <path d="M13 8a5 5 0 1 1-1.5-3.6M12 1.5v3h-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>}</svg>
            {playing ? words.stop : cycle.label}
          </button>}
          <button type="button" className="bp-pause" aria-pressed={paused} onClick={()=>setPaused(!paused)}>
            <svg viewBox="0 0 16 16" aria-hidden="true">{paused
              ? <path d="M5 3.5v9l7-4.5z" fill="currentColor"/>
              : <path d="M5 3.5v9M11 3.5v9" stroke="currentColor" strokeWidth="2"/>}</svg>
            {paused ? words.resume : words.pause}
          </button>
        </div>
      </div>
      <small className="bp-note">{words.note}{current?.status && <> · <span className="bp-status">{current.status}</span></>}</small>
    </figcaption>}
  </figure>
}
