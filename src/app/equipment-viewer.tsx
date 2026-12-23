import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { enquiryPath, formatSpec, type Locale } from './catalogue'
import type { local } from './local'

type Props = { locale: Locale; item: ReturnType<typeof local>['items'][number] }
const selection:Record<string,Record<Locale,string>> = {
  dual: {
    en: 'Check when natural gas will be available and whether the site needs to run on diesel alone before then.',
    fr: 'Précisez quand le gaz naturel sera disponible et si le site devra fonctionner uniquement au gazole en attendant.'
  },
  container: {
    en: 'Specify the peak load, how long the site needs power and the space available for delivery and servicing.',
    fr: 'Précisez la puissance de pointe, la durée du besoin et l’espace disponible pour la livraison et la maintenance.'
  },
  diesel: {
    en: 'Identify the fuel available on site and whether the sets will run continuously or only during outages.',
    fr: 'Indiquez le combustible disponible et si les groupes fonctionneront en continu ou seulement en cas de coupure.'
  },
  balance: {
    en: 'List the engines to support and the cooling, fuel supply and control systems already on site.',
    fr: 'Précisez les moteurs à équiper et les systèmes de refroidissement, d’alimentation et de commande déjà sur place.'
  },
  transformers: {
    en: 'Provide the generator output voltage, the grid connection voltage and the power to be transferred.',
    fr: 'Indiquez la tension de sortie de l’alternateur, la tension de raccordement au réseau et la puissance à transférer.'
  },
  solar: {
    en: 'Compare daytime and overnight demand to determine how much solar energy the batteries need to store.',
    fr: 'Comparez les besoins de jour et de nuit pour déterminer la quantité d’énergie solaire à stocker.'
  },
  parts: {
    en: 'Provide the engine model, serial number and operating hours to identify the correct service kit.',
    fr: 'Indiquez le modèle du moteur, son numéro de série et ses heures de fonctionnement pour identifier le kit adapté.'
  }
}
export default function EquipmentViewer({ item, locale }: Props) {
  const trigger = useRef<HTMLButtonElement>(null)
  function close() {
    setOpen(false)
    requestAnimationFrame(() => {
      const badge = trigger.current?.closest('.eq-row')?.querySelector<HTMLButtonElement>('.eq-inspect')
      const target = badge ?? trigger.current
      target?.focus({ preventScroll:true })
    })
  }
  const [open, setOpen] = useState(false)
  const engine = item.id === 'dual'
  const label = locale === 'fr' ? (engine ? 'Inspecter' : 'Agrandir') : (engine ? 'Inspect engine' : 'View equipment')
  return <>
    <button ref={trigger} className="equipment-open" type="button" aria-haspopup="dialog"
      aria-label={label + ' · ' + item.name} onClick={() => setOpen(true)}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>
      </svg>{label}
    </button>
    {open && createPortal(<Presentation item={item} locale={locale} dismiss={close} />,document.body)}
  </>
}

function Presentation({item, locale, dismiss}: Props & {dismiss: () => void}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const engine = item.id === 'dual'
  const [view,setView] = useState<'image'|'cutaway'|'3d'>('image')
  const cutaway = view === 'cutaway'
  const t = (en:string,fr:string) => locale === 'fr' ? fr : en
  useEffect(() => {
    const modal = dialog.current
    modal.showModal()
    return () => modal.close()
  }, [])
  return <dialog ref={dialog} className="equipment-view" aria-labelledby="viewer-title"
    onCancel={dismiss} onKeyDown={event => event.stopPropagation()}>
    <div className="equipment-scene">
      <div className="equipment-head">
        <img src="/reversed.svg" alt="MCA Energies" width="148" height="38"/>
        <button onClick={dismiss} aria-label={t('Close','Fermer')}>×</button>
      </div>
      <div className="equipment-title">
        <h2 id="viewer-title">{item.name}</h2>
      </div>
      <div className="viewer-layout">
      <div className="viewer-media">
      {(engine || item.model) && <div className="engine-tools">
        <div className="viewer-switch" role="group" aria-label={t('Equipment view','Vue de l’équipement')}>
          <button aria-pressed={view==='image'} onClick={()=>setView('image')}>{engine ? t('Exterior','Extérieur') : 'Image'}</button>
          {engine && <button aria-pressed={cutaway} onClick={()=>setView('cutaway')}>{t('Cutaway','Coupe')}</button>}
          {item.model && <button aria-pressed={view==='3d'} onClick={()=>setView('3d')}>{t('3D view','Vue 3D')}</button>}
        </div>
      </div>}
      {view==='3d' && item.model ?
        <ModelStage src={item.model} poster={item.render+'.webp'} name={item.name} locale={locale}/> :
      <div className={engine ? 'engine-stage' : 'equipment-photo'}>
        <img src={engine ? (cutaway ? '/engine-cutaway.webp' : '/engine-assembled.webp') : item.render + '.webp'}
          alt={cutaway ? t('Cutaway showing pistons and crankshaft','Coupe des pistons et du vilebrequin') : engine ? item.alt : item.renderAlt}/>
      </div>}
      {view==='3d' && <small className="model-note">{t('Illustrative 3D model. Do not use for measurements.','Modèle 3D indicatif. Ne pas utiliser pour prendre des mesures.')}</small>}
      </div>
      <section className="viewer-details" aria-label={t('Equipment details','Détails de l’équipement')}>
        <h3>{t('Application','Utilisation')}</h3>
        <p>{item.application}</p>
        {item.specs.length > 0 && <dl>{item.specs.map(spec=><div key={spec.label}>
          <dt>{spec.label}</dt><dd>{formatSpec(spec.value,locale)}</dd>
        </div>)}</dl>}
        {selection[item.id] && <>
          <h3>{t('What to specify','Informations à préciser')}</h3>
          <p>{selection[item.id][locale]}</p>
        </>}
      </section>
      </div>
      <div className="equipment-foot">
        {(engine || !item.approved) && <small>{t('Illustrative equipment. Technical review pending.','Illustration en attente de validation technique.')}</small>}
        <a href={enquiryPath(locale,item.id)}>{t('Request information','Demander des informations')} →</a>
      </div>
    </div>
  </dialog>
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
