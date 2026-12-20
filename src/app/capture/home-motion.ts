import { gsap } from '../../vendor/gsap.min.js'
import { ScrollTrigger } from '../../vendor/ScrollTrigger.min.js'

// Smooth vertical wheel input only. Keep browser scrolling for zoom, nested
// scroll areas, horizontal gestures, keyboard, touch and history navigation.
function smoothWheel() {
  const controller = new AbortController()
  const { signal } = controller
  let frame = 0
  let destination = 0
  let last = 0
  let position = 0
  function stop() {
    cancelAnimationFrame(frame)
    frame = 0
  }
  function step(now: number) {
    if (Math.abs(scrollY - position) > 2) return stop()
    const delta = Math.min(64, Math.max(1, now - last))
    last = now
    position += (destination - position) * (1 - Math.exp(-delta / 88))
    const done = Math.abs(destination - position) < 0.6
    if (done) position = destination
    window.scrollTo({ top: position, behavior: 'instant' })
    frame = done ? 0 : requestAnimationFrame(step)
  }
  window.addEventListener('wheel', event => {
    if (document.querySelector("dialog[open]") || document.documentElement.dataset.menu || !event.cancelable || event.defaultPrevented || event.ctrlKey || event.shiftKey ||
        !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return stop()
    for (const node of event.composedPath()) {
      if (node === document.body) break
      if (node instanceof HTMLElement && (node.matches('input,select,textarea,[contenteditable],dialog') ||
          (node.scrollHeight > node.clientHeight && /auto|scroll/.test(getComputedStyle(node).overflowY)))) return stop()
    }
    const max = document.documentElement.scrollHeight - innerHeight
    if (max <= 0) return
    event.preventDefault()
    if (!frame) {
      position = destination = scrollY
      last = performance.now()
      frame = requestAnimationFrame(step)
    }
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1
    destination = Math.max(0, Math.min(max, destination + event.deltaY * unit))
  }, { passive: false, signal })
  for (const name of ['keydown','pointerdown','touchstart','hashchange','popstate','resize','blur','pagehide']) {
    window.addEventListener(name, stop, { signal, passive: true })
  }
  return () => { stop(); controller.abort() }
}

// Keep triggers registered until media.revert(). On a restored scroll position,
// once:true can remove a completed timeline while another trigger refreshes.
const playOnce = 'play none none none'

function revealClosingSections(signal: AbortSignal) {
  const solar = document.querySelector<HTMLElement>('[data-home-solar]')
  const contact = document.querySelector<HTMLElement>('[data-home-contact]')
  const footer = document.getElementById('footer')
  if (!contact || !footer) return

  const photo = solar?.querySelector('img')
  if (solar && photo) gsap.fromTo(photo, { scale: 1.32, yPercent: -10 }, {
    scale: 1.13, yPercent: 5, ease: 'none',
    scrollTrigger: { trigger: solar, start: 'top bottom', end: 'bottom top', scrub: true }
  })

  // Keep the focusable content outside the circular mask.
  const wash = contact.querySelector('.contact-wash')
  gsap.fromTo(wash, { clipPath: 'circle(0px at 50% 0%)' }, {
    clipPath: () => 'circle(' + Math.ceil(Math.hypot(contact.clientWidth / 2, contact.clientHeight)) + 'px at 50% 0%)',
    ease: 'power1.out',
    scrollTrigger: {
      trigger: contact, start: 'top bottom', end: 'clamp(top 35%)',
      scrub: true, invalidateOnRefresh: true
    }
  })

  const cta = contact.querySelector('a')
  const invitation = gsap.from(cta, {
    y: 18, duration: .65, ease: 'power3.out', clearProps: 'transform',
    scrollTrigger: { trigger: cta, start: 'top 96%', toggleActions: playOnce }
  })
  cta.addEventListener('focus', () => invitation.progress(1), { signal })

  const logo = footer.querySelector('[data-ditto-id="style-ul-2"] img')
  const mark = gsap.fromTo(logo, { yPercent: 42, scale: 1.04 }, {
    yPercent: 0, scale: 1, ease: 'power2.out',
    scrollTrigger: {
      trigger: logo.parentElement, start: 'top bottom', end: 'clamp(bottom 88%)', scrub: true
    }
  })
  logo.parentElement.addEventListener('focus', () => mark.progress(1), { signal })
  const columns = footer.querySelectorAll<HTMLElement>('[data-ditto-id="style-ul-5"] > div:last-child > ul')
  columns.forEach((column, index) => {
    const entrance = gsap.from(column, {
      y: 55, opacity: 0, duration: .6, delay: index * .1, ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {trigger: column, start: 'clamp(top 86%)', toggleActions: playOnce}
    })
    column.addEventListener('focusin', () => entrance.progress(1), { signal })
  })
}

function revealSections() {
  const content = document.getElementById('content')
  if (!content) return

  // Keep the headline in normal text flow so line breaks follow the viewport.
  const words = content.querySelectorAll('[data-home-word]')
  const nativeIntro = matchMedia('(max-width:1024px)').matches
  if (!nativeIntro && words.length) {
    gsap.from(words, {
      opacity: .56, stagger: .35, ease: 'none',
      scrollTrigger: {
        trigger: words[0], start: 'top 94%', end: 'top 58%', scrub: true
      }
    })
  }

  // Animate a visual copy only. Assistive technology gets the final value.
  const counts = content.querySelectorAll<HTMLElement>('[data-home-count]')
  counts.forEach((number, index) => {
    const target = Number(number.dataset.homeCount)
    if (!Number.isFinite(target)) return
    const counter = { value: 0 }
    const label = number.parentElement?.nextElementSibling
    const sequence = gsap.timeline({
      scrollTrigger: { trigger: number, start: 'top 91%', toggleActions: playOnce },
      delay: index * .09
    })
    sequence.from(number, { opacity: 0, y: 16, duration: .4, ease: 'power2.out' })
      .to(counter, {
        value: target, duration: .85, ease: 'power1.out',
        onUpdate: () => {
          const text = String(Math.round(counter.value))
          if (number.textContent !== text) number.textContent = text
        }
      }, 0)
    if (label) sequence.from(label, { opacity: 0, y: 8, duration: .45 }, .12)
  })
  return () => counts.forEach(number => { number.textContent = number.dataset.homeCount })
}

export function homeMotion(loader: HTMLElement) {
  const photo = document.querySelector<HTMLElement>('.mca-home-photo')
  const hero = photo?.closest<HTMLElement>('[data-ditto-id="style-source"]')
  if (!hero) return () => {}
  gsap.registerPlugin(ScrollTrigger)
  const media = gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', smoothWheel)
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const resetCounts = revealSections()
    const desktop = matchMedia('(min-width:1025px) and (hover: hover) and (pointer: fine)').matches
    const copy = hero.querySelector('[data-ditto-id="style-link-6"]')
    const actions = hero.querySelector('[data-ditto-id="style-div-93"]')
    const timeline = gsap.timeline({ paused:true, defaults:{ ease:'power3.out' } })
    const events = new AbortController()
    const { signal } = events
    revealClosingSections(signal)
    // After a page transition the hero is already in motion; skip its intro.
    const routed = 'routed' in document.documentElement.dataset
    if (!routed && !scrollY && !loader.classList.contains('is-ready') && !location.hash) {
      // Move the left stem of the C (x=616..696) to the centre, then
      // magnify the transparent lettering until that stem fills the screen.
      const aperture = loader.querySelector<SVGGElement>('.mca-window')
      const wordmark = loader.querySelector<SVGSVGElement>('.mca-intro')
      const zoom = { progress:0 }
      const finish = () => {
        loader.classList.add('is-ready')
        timeline.progress(1).pause()
      }
      timeline.to(aperture, { attr:{ opacity:1 }, duration:.18 }, 0)
        .to(loader.querySelector('.mca-writing'), { opacity:0, duration:.32 }, 0)
        .to(zoom, { progress:1, duration:1.16, ease:'power2.inOut', onUpdate:()=>{
          const k = zoom.progress
          const scale = Math.pow(1 + Math.max(innerWidth,innerHeight)*1683/(68*wordmark.clientWidth), k)
          aperture.setAttribute('transform', `translate(839.5 214) scale(${scale}) translate(${-839.5+183.5*k} ${-214+73*k})`)
        } }, .23)
        .from(photo.querySelectorAll('img, video'), { scale:1.12, duration:1.55, ease:'power2.out' }, .4)
        .from(copy.querySelector('h1'), { y:22, opacity:0, duration:.7 }, .9)
        .from(copy.querySelector('p'), { y:16, opacity:0, duration:.6 }, 1.02)
        .from(actions.querySelectorAll('a'), { y:12, opacity:0, stagger:.1, duration:.5 }, 1.14)
        .call(()=>loader.classList.add('is-ready'), [], 1.4)
        .set(hero.querySelectorAll('h1, p, a, .mca-home-photo :is(img,video)'), { clearProps:'transform,opacity' })
      loader.addEventListener('mca-ready', () => {
        if (matchMedia('(max-width:767px)').matches) timeline.timeScale(1.4)
        timeline.play()
      }, { signal, once:true })
      loader.addEventListener('mca-skip', finish, { signal, once:true })
    }
    if (desktop) {
      const scroll = gsap.timeline({scrollTrigger:{
        trigger:hero, start:'top top', end:'bottom top', scrub:true
      }})
      scroll.to(photo, { yPercent:14, ease:'none' }, 0)
        .to(copy, { y:-36, ease:'none' }, 0)
        .to(actions, { y:-16, ease:'none' }, 0)
    }
    return () => {
      events.abort()
      resetCounts?.()
    }
  })
  return () => media.revert()
}
