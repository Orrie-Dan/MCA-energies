import { useEffect, useLayoutEffect, useRef } from 'react'
import { usePathname, pushPage } from './navigation'

const COMMIT_LIMIT = 1500 // never hold a frozen snapshot longer than this

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Links stay plain <a> elements. Clicks between pages of one language go through
// the History API inside a view transition (styles: "Page transitions" in
// style.css), so nothing reloads. Everything else keeps its browser behaviour;
// the language switch is a document load because it replaces <html lang>.
export function PageTransitions() {
  const pathname = usePathname()
  const shown = useRef(pathname)
  const commit = useRef<(() => void) | null>(null)
  const focusNext = useRef(false)

  // Runs once the new page is in the DOM, before it is painted.
  useLayoutEffect(() => {
    if (shown.current === pathname) return
    shown.current = pathname
    const root = document.documentElement
    root.dataset.routed = '' // the homepage loader and intro are for first loads
    const main = document.getElementById('main-content')
    if (focusNext.current) {
      window.scrollTo({top:0, behavior:'instant'})
      focusNext.current = false
      const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)))
      if (target) target.scrollIntoView({behavior:"instant"})
      const focus = target && target.matches('[tabindex]') ? target : main
      focus?.focus({ preventScroll:true })
    }
    if (commit.current) commit.current()
    // Back, forward and browsers without view transitions get a short fade.
    else if (!reducedMotion()) main?.animate([{ opacity:0 }, { opacity:1 }], { duration:400, easing:'ease-in-out' })
  }, [pathname])

  useEffect(() => {
    const locale = location.pathname.split('/')[1]

    function internal(target:EventTarget | null) {
      const link = target instanceof Element ? target.closest<HTMLAnchorElement>('a[href]') : null
      if (!link || link.origin !== location.origin || link.hasAttribute('download') ||
          (link.target && link.target !== '_self') || !link.pathname.startsWith('/' + locale + '/')) return null
      return link
    }
    let current:ViewTransition | null = null
    function navigate(url:string) {
      focusNext.current = true
      if (!document.startViewTransition || reducedMotion()) return pushPage(url)
      const root = document.documentElement
      commit.current?.()
      root.dataset.routing = ''
      const transition = document.startViewTransition(() => new Promise<void>(resolve => {
        const finish = () => {
          clearTimeout(limit)
          if (commit.current === finish) commit.current = null
          delete root.dataset.menu // the new page arrives with the menu shut
          resolve()
        }
        // Too slow: release the page. The layout effect fades the route in later.
        const limit = window.setTimeout(() => { transition.skipTransition(); finish() }, COMMIT_LIMIT)
        commit.current = finish
        pushPage(url)
      }))
      current = transition
      const done = () => { if (current === transition) delete root.dataset.routing }
      transition.ready.catch(() => {})
      transition.finished.then(done, done)
    }
    function click(event:MouseEvent) {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = internal(event.target)
      if (!link) return
      if (link.pathname !== location.pathname) {
        event.preventDefault()
        return navigate(link.pathname + link.search + link.hash)
      }
      // Same page: fragments are the browser's; a plain link returns to the top.
      if (link.hash || link.search !== location.search) return
      event.preventDefault()
      history.replaceState(history.state, '', link.href)
      window.scrollTo({ top:0, behavior: reducedMotion() ? 'auto' : 'smooth' })
    }

    document.addEventListener('click', click)
    return () => {
      document.removeEventListener('click', click)
    }
  }, [])

  return null
}
