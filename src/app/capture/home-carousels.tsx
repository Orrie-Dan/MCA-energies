import { useEffect } from 'react'

export default function HomeCarousels() {
  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    const observers: ResizeObserver[] = []
    document.querySelectorAll<HTMLElement>('#content [aria-roledescription="carousel"]').forEach(region => {
      const track = region.querySelector<HTMLElement>('[id$="-track"]')
      const slides = Array.from(region.querySelectorAll<HTMLElement>('li'))
      const [prev, next] = region.querySelectorAll<HTMLButtonElement>('button:not(.equipment-open)')
      if (!track || !slides.length || !prev || !next) return
      const progress = prev.parentElement?.previousElementSibling?.firstElementChild as HTMLElement | null
      region.setAttribute('aria-label',region.parentElement?.querySelector('h2,h3')?.textContent?.trim() || region.id)
      slides.forEach(slide => slide.removeAttribute('aria-hidden'))

      function update() {
        if (!track) return
        const max = track.scrollWidth - track.clientWidth
        prev.disabled = track.scrollLeft <= 1
        next.disabled = track.scrollLeft >= max - 1
        if (progress && track.scrollWidth) {
          progress.style.right = 'auto'
          progress.style.width = ((track.scrollLeft + track.clientWidth) / track.scrollWidth * 100) + '%'
        }
      }
      function move(direction: number) {
        if (!track) return
        const stops = slides.map(slide => slide.offsetLeft - slides[0].offsetLeft)
        if (direction < 0) stops.reverse()
        const target = stops.find(left => (left - track.scrollLeft) * direction > 1)
        const left = target ?? (direction > 0 ? track.scrollWidth : 0)
        const request = new CustomEvent('gallery-seek', { detail:left, cancelable:true })
        if (track.dispatchEvent(request)) track.scrollTo({left})
      }
      prev.addEventListener('click', () => move(-1), { signal })
      next.addEventListener('click', () => move(1), { signal })
      track.addEventListener('scroll', update, { signal, passive: true })
      const observer = new ResizeObserver(update)
      observer.observe(track)
      observer.observe(slides[0])
      observers.push(observer)
      update()
    })
    return () => {
      controller.abort()
      observers.forEach(observer => observer.disconnect())
    }
  }, [])
  return null
}
