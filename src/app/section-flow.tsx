import { useEffect } from 'react'
import { usePathname } from './navigation'

// Fade each incoming band once. Keep the initial viewport, anchors and sticky stage still.
export function SectionFlow() {
  const pathname = usePathname()
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches || !('IntersectionObserver' in window)) return
    const sections = document.querySelectorAll<HTMLElement>(
      '.industrial > section:not(.ih-cover,.process-dial), .mca-inner .line, .mca-inner .story, .mca-inner .mist'
    )
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        if (!target.matches(':target, :focus-within') && !target.querySelector(':target')) {
          target.setAttribute('data-flow', 'enter')
        }
      }
    })
    for (const section of sections) {
      if (section.getBoundingClientRect().top >= innerHeight) observer.observe(section)
    }
    return () => {
      observer.disconnect()
      for (const section of sections) delete section.dataset.flow
    }
  }, [pathname])
  return null
}
