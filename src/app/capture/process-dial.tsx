import { useEffect, useRef, useState } from 'react'

export type DialStep = { name: string; tag: string; text: string; image: string }

type Props = {
  steps: DialStep[]
  title: string
  intro: string
  eyebrow: string
  link: { href: string; label: string }
  hint: string
  stepLabel: string
}

const pad = (n: number) => String(n).padStart(2, '0')

// Project stages: a full-screen stage pinned (CSS sticky) over a tall runway.
// Scrolling the runway fills the ring; each step takes an equal share of it
// and becomes active as the arc reaches its node. Styles: "Process dial" in
// style.css. Without JavaScript the steps render as a plain list.
export default function ProcessDial({ steps, title, intro, eyebrow, link, hint, stepLabel }: Props) {
  const runway = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const element = runway.current
    if (!element) return
    let frame = 0
    let current = -1
    function update() {
      frame = 0
      if (!element) return
      const rect = element.getBoundingClientRect()
      const travel = rect.height - innerHeight
      const progress = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0
      element.style.setProperty('--p', progress.toFixed(4))
      const index = Math.min(steps.length - 1, Math.floor(progress * steps.length + 1e-6))
      if (index !== current) {
        current = index
        setActive(index)
      }
    }
    const request = () => { if (!frame) frame = requestAnimationFrame(update) }
    element.dataset.ready = ''
    update()
    addEventListener('scroll', request, { passive: true })
    addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', request)
      removeEventListener('resize', request)
      delete element.dataset.ready
      element.style.removeProperty('--p')
    }
  }, [steps.length])

  // Scroll to the middle of a step's share of the runway.
  function go(index: number) {
    const element = runway.current
    if (!element) return
    const travel = element.offsetHeight - innerHeight
    const top = element.getBoundingClientRect().top + scrollY + travel * (index + .35) / steps.length
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    scrollTo({ top, behavior: still ? 'instant' : 'smooth' })
  }

  return (
    <div className="pd-runway" ref={runway} style={{ '--steps': steps.length } as React.CSSProperties}>
      <div className="pd-stage">
        <div className="pd-copy">
          <p className="pd-eyebrow">{eyebrow}</p>
          <h2 className="pd-title">{title}</h2>
          <p className="pd-intro" data-home-intro="">{intro}</p>
          <p className="pd-count" aria-hidden="true">
            <span className="pd-count-now" key={active}>{pad(active + 1)}</span>
            <span className="pd-count-of">/ {pad(steps.length)}</span>
          </p>
          <a className="pd-link" href={link.href}>{link.label} <span aria-hidden="true">→</span></a>
        </div>

        <div className="pd-dial">
          <div className="pd-disc" aria-hidden="true">
            {steps.map((step, i) =>
              <img key={step.image} src={step.image} alt="" loading="lazy" decoding="async" data-on={i === active ? '' : undefined} />
            )}
          </div>
          <svg className="pd-ring" viewBox="0 0 100 100" aria-hidden="true">
            <circle className="pd-track" cx="50" cy="50" r="48" pathLength={1} />
            <circle className="pd-arc" cx="50" cy="50" r="48" pathLength={1} />
          </svg>
          <span className="pd-head" aria-hidden="true" />

          <ol className="pd-nodes" aria-label={title}>
            {steps.map((step, i) => {
              const angle = i / steps.length * Math.PI * 2
              const x = Math.sin(angle), y = -Math.cos(angle)
              const side = x > .25 ? 'right' : x < -.25 ? 'left' : y < 0 ? 'top' : 'bottom'
              return (
                <li key={step.name} data-side={side}
                    data-state={i < active ? 'done' : i === active ? 'on' : undefined}
                    style={{ left: (50 + 48 * x).toFixed(2) + '%', top: (50 + 48 * y).toFixed(2) + '%' }}>
                  <button type="button" aria-label={`${i+1} · ${step.name}`} onClick={() => go(i)} aria-current={i === active ? 'step' : undefined}>
                    <span className="pd-dot">{i + 1}</span>
                    <span className="pd-node-label">{step.name}</span>
                  </button>
                </li>
              )
            })}
          </ol>

          <div className="pd-center" aria-live="polite">
            {steps.map((step, i) =>
              <article key={step.name} className="pd-step"
                       data-state={i < active ? 'before' : i === active ? 'on' : 'after'}
                       aria-hidden={i === active ? undefined : true}>
                <span className="pd-step-num">{stepLabel} {pad(i + 1)}</span>
                <span className="pd-step-tag">{step.tag}</span>
                <h4 className="pd-step-name">{step.name}</h4>
                <p className="pd-step-text">{step.text}</p>
              </article>
            )}
          </div>
        </div>

        <p className="pd-hint" aria-hidden="true">{hint}</p>
      </div>
    </div>
  )
}
