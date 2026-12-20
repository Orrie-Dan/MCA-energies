import { useEffect, useRef } from 'react'

export function HeroPlayback() {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const video = ref.current
    if (!video) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    const sync = () => {
      if (motion.matches) {
        delete video.dataset.ready
        if (video.hasAttribute('src')) {
          video.removeAttribute('src')
          video.load()
        }
      } else if (!visible || document.hidden) {
        video.pause()
      } else {
        if (!video.hasAttribute('src')) video.src = '/hero-loop.mp4'
        video.muted = true
        // Keep the still image if the browser blocks autoplay.
        video.play().catch(() => {})
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(video)
    document.addEventListener('visibilitychange', sync)
    motion.addEventListener('change', sync)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      motion.removeEventListener('change', sync)
      video.pause()
    }
  }, [])

  return <video ref={ref} muted loop playsInline preload="none" aria-hidden="true"
    onPlaying={event => { event.currentTarget.dataset.ready = '' }}
    onError={event => { delete event.currentTarget.dataset.ready }}/>
}
