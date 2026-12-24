import { useEffect, useRef } from 'react'

export function HeroPlayback() {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const video = ref.current
    if (!video) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const portrait = matchMedia('(orientation: portrait)')
    let visible = false
    const sync = () => {
      if (motion.matches || (navigator as Navigator & {connection?:{saveData:boolean}}).connection?.saveData) {
        delete video.dataset.ready
        if (video.hasAttribute('src')) {
          video.removeAttribute('src')
          video.load()
        }
      } else if (!visible || document.hidden) {
        video.pause()
      } else {
        // Keep the full frame once loaded, even if the phone rotates back.
        if (!video.hasAttribute('src') || (!portrait.matches && video.getAttribute('src') === '/mca-power-portrait.mp4')) {
          delete video.dataset.ready
          video.src = portrait.matches ? '/mca-power-portrait.mp4' : '/mca-power.mp4'
        }
        video.muted = true
        // Keep the still image if the browser blocks autoplay.
        if (!video.ended) video.play().catch(() => {})
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(video)
    document.addEventListener('visibilitychange', sync)
    motion.addEventListener('change', sync)
    portrait.addEventListener('change', sync)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      motion.removeEventListener('change', sync)
      portrait.removeEventListener('change', sync)
      video.pause()
    }
  }, [])

  return (
    <video className="ih-photo" ref={ref} muted playsInline preload="none" aria-hidden="true"
      onPlaying={event => { event.currentTarget.dataset.ready = '' }}
      onError={event => { delete event.currentTarget.dataset.ready }}/>
  )
}
