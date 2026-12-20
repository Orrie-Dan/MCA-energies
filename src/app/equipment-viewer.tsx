import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { enquiryPath, formatSpec, type Locale } from './catalogue'
import type { local } from './local'

type Props = { locale: Locale; item: ReturnType<typeof local>['items'][number] }
type View = 'image' | '3d'

export default function EquipmentViewer({ item, locale }: Props) {
  const trigger = useRef<HTMLButtonElement>(null)
  function close() {
    setOpen(false)
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll:true }))
  }
  const [open, setOpen] = useState(false)
  const [start, setStart] = useState<View>('image')
  // Other components open the viewer in a given view: dispatch 'viewer-open'
  // with detail 'image' or '3d' on the trigger button.
  useEffect(() => {
    const button = trigger.current
    const request = (event: Event) => {
      setStart((event as CustomEvent<View>).detail === '3d' ? '3d' : 'image')
      setOpen(true)
    }
    button?.addEventListener('viewer-open', request)
    return () => button?.removeEventListener('viewer-open', request)
  }, [])
  const engine = item.id === 'dual'
  const label = locale === 'fr' ? (engine ? 'Inspecter' : 'Agrandir') : (engine ? 'Inspect engine' : 'View equipment')
  return <>
    <button ref={trigger} className="equipment-open" type="button" aria-haspopup="dialog"
      aria-label={label + ' · ' + item.name} onClick={() => { setStart('image'); setOpen(true) }}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M6 10h8M10 6v8"/>
      </svg>{label}
    </button>
    {open && createPortal(<Presentation item={item} locale={locale} dismiss={close} start={start} />,document.body)}
  </>
}

function Presentation({item, locale, dismiss, start}: Props & {dismiss: () => void; start: View}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const engine = item.id === 'dual'
  const [view, setView] = useState<View>(start === '3d' && item.model ? '3d' : 'image')
  const [mode, setMode] = useState<'exterior'|'inspect'|'cutaway'>('exterior')
  const [cutaway, setCutaway] = useState<HTMLImageElement | null>(null)
  const available = !!cutaway
  const [failed, setFailed] = useState(false)
  const [touch, setTouch] = useState(false)
  const t = (en:string,fr:string) => locale === 'fr' ? fr : en
  useEffect(() => {
    const modal = dialog.current
    modal.showModal()
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const coarse = matchMedia('(pointer: coarse)')
    function sync() {
      setTouch(coarse.matches)
      setMode(motion.matches ? 'exterior' : 'inspect')
    }
    sync()
    motion.addEventListener('change',sync)
    coarse.addEventListener('change',sync)
    return () => {
      motion.removeEventListener('change',sync)
      coarse.removeEventListener('change',sync)
      modal.close()
    }
  }, [])
  useEffect(() => {
    if (!engine) return
    const photo = stage.current.querySelector('img')
    const canvas = stage.current.querySelector('canvas')
    const controller = new AbortController()
    const {signal} = controller
    const base = new Image()
    const cut = new Image()
    base.src = '/engine-assembled.webp'
    cut.src = '/engine-cutaway.webp'
    Promise.all([base.decode(),cut.decode()]).then(() => {
      if (signal.aborted) return
      photo.src = base.src
      if (!canvas.getContext('2d')) throw Error()
      setCutaway(cut)
    }).catch(() => { if (!signal.aborted) setFailed(true) })
    return () => controller.abort()
  }, [engine])
  useEffect(() => {
    if (!cutaway || view !== 'image') return
    return inspectEngine(stage.current, cutaway, mode, touch)
  }, [cutaway,mode,touch,view])
  return <dialog ref={dialog} className="equipment-view" aria-labelledby="viewer-title"
    onCancel={dismiss} onKeyDown={event => event.stopPropagation()}>
    <div className="equipment-scene">
      <div className="equipment-head">
        <img src="/reversed.svg" alt="MCA Energies" width="148" height="38"/>
        <button onClick={dismiss} aria-label={t('Close','Fermer')}>×</button>
      </div>
      <div className="equipment-title">
        <h2 id="viewer-title">{item.name}</h2>
        <p>{item.application}</p>
      </div>
      {item.model && <div className="viewer-switch" role="group" aria-label={t('View','Vue')}>
        <button aria-pressed={view==='image'} onClick={()=>setView('image')}>{engine ? t('Engine','Moteur') : t('Image','Image')}</button>
        <button aria-pressed={view==='3d'} onClick={()=>setView('3d')}>{t('3D view','Vue 3D')}</button>
      </div>}
      {view === '3d' && item.model && <ModelStage src={item.model} poster={item.render + '.webp'} name={item.name} locale={locale}/>}
      <div className={engine ? 'engine-stage' : 'equipment-photo'} ref={stage} hidden={view === '3d'}>
        {!engine && <Magnifier src={item.render + '.webp'} />}
        <img src={engine ? '/engine-poster.webp' : item.render + '.webp'}
          alt={mode==='cutaway' && available ? t('Cutaway showing pistons and crankshaft','Coupe des pistons et du vilebrequin') : engine ? item.alt : item.renderAlt}/>
        {engine && <canvas aria-hidden="true"/>}
      </div>
      {!engine && view === 'image' && <div className="engine-tools"><span role="status">
        {touch ? t('Drag across the equipment to magnify.','Faites glisser pour agrandir.') : t('Move over the equipment to magnify.','Survolez l’équipement pour agrandir.')}
      </span></div>}
      {engine && view === 'image' && <div className="engine-tools">
        {available && <div role="group" aria-label={t('Engine view','Vue du moteur')}>
          <button aria-pressed={mode==='exterior'} onClick={()=>setMode('exterior')}>{t('Exterior','Extérieur')}</button>
          <button aria-pressed={mode==='inspect'} onClick={()=>setMode('inspect')}>{touch ? t('Auto scan','Balayage') : t('Inspect','Inspecter')}</button>
          <button aria-pressed={mode==='cutaway'} onClick={()=>setMode('cutaway')}>{t('Cutaway','Coupe')}</button>
        </div>}
        <span role="status">{failed ? t('Inspection unavailable','Inspection indisponible') :
          !available ? t('Loading inspection…','Chargement…') :
          mode==='inspect' ? (touch ? t('Select Exterior to stop the scan.','Choisissez Extérieur pour arrêter.') : t('Move across the engine to see inside.','Survolez le moteur pour voir son intérieur.')) :
          mode==='cutaway' ? t('Pistons · Connecting rods · Crankshaft','Pistons · Bielles · Vilebrequin') : item.name}</span>
      </div>}
      {item.specs.length > 0 && <dl>{item.specs.map(spec=><div key={spec.label}>
        <dt>{spec.label}</dt><dd>{formatSpec(spec.value,locale)}</dd>
      </div>)}</dl>}
      <div className="equipment-foot">
        {(engine || !item.approved) && <small>{t('Illustrative equipment. Technical review pending.','Illustration en attente de validation technique.')}</small>}
        <a href={'/'+locale+'/equipment/#'+item.id} onClick={dismiss}>{t('Equipment details','Détails')}</a>
        <a href={enquiryPath(locale,item.id)}>{t('Request information','Demander des informations')} →</a>
      </div>
    </div>
  </dialog>
}

// The canvas and the exterior share one box, including during the entrance zoom.
function inspectEngine(stage: HTMLElement, cut: HTMLImageElement, mode: string, touch: boolean) {
  const canvas = stage.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0,0,canvas.width,canvas.height)
  if (mode === 'exterior') return
  const mask = document.createElement('canvas')
  const brush = mask.getContext('2d')
  let frame = 0, last = 0, time = 0, age = 4
  let x = .5, y = .63, px = x, py = y, over = false
  const signal = new AbortController()
  function start() {
    if (!frame && !document.hidden && (mode === 'cutaway' || touch || over || age < 3.5)) frame = requestAnimationFrame(draw)
  }
  function resize() {
    const ratio = Math.min(devicePixelRatio, touch ? 1.5 : 2, 2172 / stage.clientWidth)
    canvas.width = mask.width = Math.round(stage.clientWidth * ratio)
    canvas.height = mask.height = Math.round(stage.clientHeight * ratio)
    start()
  }
  function draw(now:number) {
    frame = 0
    const dt = Math.min(.08,(now-last)/1000)
    time += dt
    last = now
    const w = canvas.width, h = canvas.height
    if (!w || !h || !stage.clientWidth) return
    if (mode === 'cutaway') {
      ctx.drawImage(cut,0,0,w,h)
      return
    }
    if (touch) {
      x = .48 - .23 * Math.cos(time * .83)
      y = .64
    }
    const active = touch || over
    age = active ? 0 : age + dt
    ctx.clearRect(0,0,w,h)
    if (age > 3.5) {
      brush.clearRect(0,0,w,h)
      return
    }
    brush.globalCompositeOperation = 'destination-out'
    brush.fillStyle = 'rgba(0,0,0,' + (1-Math.exp(-dt/1.1)) + ')'
    brush.fillRect(0,0,w,h)
    brush.globalCompositeOperation = 'source-over'
    const radius = Math.min(w * .22, 210 * w / stage.clientWidth)
    if (active) {
      const k = 1 - Math.exp(-dt*26)
      px += (x-px)*k
      py += (y-py)*k
      const gradient = brush.createRadialGradient(px*w,py*h,0,px*w,py*h,radius)
      gradient.addColorStop(0,'white')
      gradient.addColorStop(.6,'white')
      gradient.addColorStop(1,'transparent')
      brush.fillStyle = gradient
      brush.fillRect(px*w-radius,py*h-radius,radius*2,radius*2)
    }
    ctx.drawImage(cut,0,0,w,h)
    ctx.globalCompositeOperation = 'destination-in'
    ctx.drawImage(mask,0,0)
    ctx.globalCompositeOperation = 'source-over'
    if (active) {
      ctx.strokeStyle = '#c6e7ff88'
      ctx.lineWidth = w / stage.clientWidth
      ctx.beginPath()
      ctx.arc(px*w,py*h,radius*.9,0,Math.PI*2)
      ctx.stroke()
    }
    start()
  }
  const options = {signal:signal.signal}
  stage.addEventListener('pointermove',e=>{
    if (touch) return
    const box = stage.getBoundingClientRect()
    x = (e.clientX-box.left)/box.width
    y = (e.clientY-box.top)/box.height
    if (!over) { px=x; py=y }
    over = true
    start()
  },options)
  stage.addEventListener('pointerleave',()=>{over=false},options)
  document.addEventListener('visibilitychange',()=>{
    cancelAnimationFrame(frame)
    frame=0
    start()
  },options)
  const observer = new ResizeObserver(resize)
  observer.observe(stage)
  resize()
  return ()=>{
    cancelAnimationFrame(frame)
    observer.disconnect()
    signal.abort()
  }
}

// Round zoom lens that follows the pointer over a contained render. Touch
// users drag it. It samples the full-resolution file.
function Magnifier({ src }: { src: string }) {
  const lens = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = lens.current
    const host = el?.parentElement
    const img = host?.querySelector('img')
    if (!el || !host || !img) return
    const ZOOM = 2.4
    let frame = 0, x = 0, y = 0, tx = 0, ty = 0, shown = false
    function place() {
      frame = 0
      x += (tx - x) * .28
      y += (ty - y) * .28
      const box = img.getBoundingClientRect(), hostBox = host.getBoundingClientRect()
      // object-fit: contain -> find the drawn image rectangle
      const ratio = img.naturalWidth / img.naturalHeight || 2
      let w = box.width, h = box.width / ratio
      if (h > box.height) { h = box.height; w = h * ratio }
      const left = box.left - hostBox.left + (box.width - w) / 2
      const top = box.top - hostBox.top + (box.height - h) / 2
      el.style.translate = (x - el.offsetWidth / 2) + 'px ' + (y - el.offsetHeight / 2) + 'px'
      el.style.backgroundSize = (w * ZOOM) + 'px ' + (h * ZOOM) + 'px'
      el.style.backgroundPosition = (-(x - left) * ZOOM + el.offsetWidth / 2) + 'px ' + (-(y - top) * ZOOM + el.offsetHeight / 2) + 'px'
      if (Math.abs(tx - x) + Math.abs(ty - y) > .3) frame = requestAnimationFrame(place)
    }
    function move(event: PointerEvent) {
      const hostBox = host.getBoundingClientRect()
      tx = event.clientX - hostBox.left
      ty = event.clientY - hostBox.top
      if (!shown) { x = tx; y = ty; shown = true; el.dataset.on = '' }
      if (!frame) frame = requestAnimationFrame(place)
    }
    function leave() { shown = false; delete el.dataset.on }
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerdown', move)
    host.addEventListener('pointerleave', leave)
    host.addEventListener('pointercancel', leave)
    return () => {
      cancelAnimationFrame(frame)
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerdown', move)
      host.removeEventListener('pointerleave', leave)
      host.removeEventListener('pointercancel', leave)
    }
  }, [])
  return <div className="viewer-lens" ref={lens} aria-hidden="true" style={{ backgroundImage: 'url(' + src + ')' }}/>
}

// 3D orbit stage built on <model-viewer>, imported only when first shown.
function ModelStage({ src, poster, name, locale }: { src: string; poster: string; name: string; locale: Locale }) {
  const host = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const [state, setState] = useState<'loading'|'ready'|'failed'>('loading')
  const t = (en:string,fr:string) => locale === 'fr' ? fr : en
  useEffect(() => {
    let cancelled = false
    let viewer: HTMLElement | null = null
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    import('@google/model-viewer').then(() => {
      if (cancelled || !host.current) return
      viewer = document.createElement('model-viewer')
      const attrs: Record<string,string> = {
        src, poster, alt: t('3D model of ', 'Modèle 3D : ') + name,
        'camera-controls': '', 'touch-action': 'pan-y', 'interaction-prompt': 'none',
        'shadow-intensity': '1', 'shadow-softness': '0.9', exposure: '1.05',
        'environment-image': 'neutral', 'camera-orbit': (src.includes('/solar.') ? '152deg' : '-28deg') + ' 76deg 70%',
        'min-camera-orbit': 'auto 20deg 34%', 'max-camera-orbit': 'auto 88deg 120%',
        'interpolation-decay': '140', loading: 'eager'
      }
      if (!reduce) Object.assign(attrs, { 'auto-rotate': '', 'auto-rotate-delay': '1200', 'rotation-per-second': '9deg' })
      for (const [key, value] of Object.entries(attrs)) viewer.setAttribute(key, value)
      viewer.addEventListener('progress', (event) => setProgress((event as unknown as CustomEvent<{totalProgress:number}>).detail.totalProgress))
      viewer.addEventListener('load', () => setState('ready'))
      viewer.addEventListener('error', () => setState('failed'))
      host.current.appendChild(viewer)
    }).catch(() => { if (!cancelled) setState('failed') })
    return () => { cancelled = true; viewer?.remove() }
  }, [src])
  return <div className="model-stage" ref={host} data-state={state}>
    {state !== 'ready' && <div className="model-loader" role="status" aria-live="polite">
      {state === 'failed' ? t('3D view unavailable','Vue 3D indisponible') : <>
        <svg className="eq-ring" viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="56" pathLength="1"/>
          <circle className="eq-ring-fill" cx="60" cy="60" r="56" pathLength="1" style={{ strokeDashoffset: 1 - progress }}/>
        </svg>
        <span>{t('Loading 3D', 'Chargement 3D')} {Math.round(progress * 100)}%</span>
      </>}
    </div>}
    {state === 'ready' && <p className="model-hint">{t('Drag to orbit · Scroll or pinch to zoom', 'Glissez pour tourner · Molette ou pincement pour zoomer')}</p>}
  </div>
}
