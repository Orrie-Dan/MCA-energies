import { useEffect } from 'react'
import { usePathname } from './navigation'

const ENTER = .88 // a section enters when its top crosses this share of the viewport

// Homepage bands and inner-page sections. The equipment index animates its own rows.
const SECTIONS = '#content > div, .mca-inner section:not(.equipment, .mist section), .mca-inner .mist'

// Sections overlap instead of hard-cutting: the next one slides up and fades in
// over the previous one, which recedes. This only sets data attributes; the
// motion is in the "Section transitions" block of style.css.
//   data-flow="wait" below the line · "enter" slides in, once · "rest" was in view
//   data-flow-past   the following section has arrived (reverses on scroll up)
export function SectionFlow() {
  const pathname = usePathname()
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches || document.querySelector('.mca-inner')) return
    const sections = Array.from(document.querySelectorAll<HTMLElement>(SECTIONS))
    const stopEffects = setupEffects()
    const footer = document.querySelector<HTMLElement>('#__next footer')
    const controller = new AbortController()
    const { signal } = controller
    let frame = 0

    // offsetTop ignores transforms, so the motion cannot retrigger itself.
    function top(element:HTMLElement) {
      let y = 0
      for (let node:HTMLElement | null = element; node; node = node.offsetParent as HTMLElement | null) y += node.offsetTop
      return y
    }
    function update(first = false) {
      frame = 0
      const line = scrollY + innerHeight * ENTER
      const arrived = [...sections, footer].map(element => !!element && top(element) < line)
      sections.forEach((section, i) => {
        if (arrived[i]) {
          if (first) section.dataset.flow = 'rest'
          else if (section.dataset.flow === 'wait') section.dataset.flow = 'enter'
        } else if (first) section.dataset.flow = 'wait'
        section.toggleAttribute('data-flow-past', arrived[i + 1])
      })
    }
    const request = () => { if (!frame) frame = requestAnimationFrame(() => update()) }

    // A see-through section would show the one it slides over.
    for (const section of sections.slice(1)) {
      if (getComputedStyle(section).backgroundColor === 'rgba(0, 0, 0, 0)') section.dataset.flowFill = ''
      section.addEventListener('focusin', () => {
        if (section.dataset.flow === 'wait') section.dataset.flow = 'enter'
      }, { signal })
    }
    function reset() {
      cancelAnimationFrame(frame)
      stopEffects()
      controller.abort()
      for (const section of sections) {
        delete section.dataset.flow
        delete section.dataset.flowFill
        section.removeAttribute('data-flow-past')
      }
    }
    update(true)
    window.addEventListener('scroll', request, { passive:true, signal })
    window.addEventListener('resize', request, { signal })
    media.addEventListener('change', reset, { signal })
    return reset
  }, [pathname])
  return null
}

const buttons = '.action, .menu-toggle, #content a.rounded-3xl, #content a[class*="rounded-["], .eq-3d'
const targets = [
  '#content :is(h2,h3,p,article)', '.mca-inner :is(h1,h2,h3,p,.model,.index li,address)',
  '#main-content :is(img,video,.media-tile-media)', '.story .bp'
].join(',')

function setupEffects() {
  const elements = Array.from(document.querySelectorAll<HTMLElement>(targets)).filter(el =>
    !el.closest('.industrial,.home-hero,#how-we-work,.eq-panel,.brief,.equipment-view,.bp-bar,[data-home-count]') &&
    !el.querySelector('[data-home-word],[data-home-count]') &&
    (!el.parentElement?.closest('article,address,.model') || el.matches('img,video,.media-tile-media')) && !el.parentElement?.closest('.media-tile-media') &&
    (el.matches('img,video,.media-tile-media') || !!el.textContent?.trim())
  )
  const observer = new IntersectionObserver(entries => {
    const delays = new Map<Element | null, number>()
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      const el = entry.target as HTMLElement
      observer.unobserve(el)
      const group = el.closest(SECTIONS + ',.eq-page')
      const delay = delays.get(group) ?? 0
      if (!el.closest('article') || el.matches('article')) delays.set(group, Math.min(400, delay + 100))
      el.style.setProperty('--arrival-delay', delay + 'ms')
      el.dataset.arrival = el.matches('img,video,.media-tile-media,.bp') ? 'media' : 'copy'
    }
  })
  for (const el of elements) {
    if (el.getBoundingClientRect().bottom <= 0) continue
    el.dataset.arrival = 'pending'
    observer.observe(el)
  }

  const fine = matchMedia('(hover:hover) and (pointer:fine) and (min-width:768px)')
  let active:HTMLElement | null = null
  let frame = 0
  function clear() {
    cancelAnimationFrame(frame)
    active?.style.removeProperty('--tilt')
    active = null
  }
  function move(event:PointerEvent) {
    const button = event.target instanceof Element && event.pointerType === 'mouse' && fine.matches
      ? event.target.closest<HTMLElement>(buttons) : null
    if (active !== button) clear()
    if (!button) return
    active = button
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      const rect = button.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width - .5
      const y = (event.clientY - rect.top) / rect.height - .5
      button.style.setProperty('--tilt', (-y) + ' ' + x + ' 0 ' + Math.hypot(x,y)*6 + 'deg')
    })
  }
  document.addEventListener('pointermove', move, { passive:true })
  document.addEventListener('pointerleave', clear)
  return () => {
    observer.disconnect()
    document.removeEventListener('pointermove', move)
    document.removeEventListener('pointerleave', clear)
    clear()
    for (const el of elements) {
      delete el.dataset.arrival
      el.style.removeProperty('--arrival-delay')
    }
  }
}


