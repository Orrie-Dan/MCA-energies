import { useEffect, useRef, useState } from 'react'

export function HeroPlayback({fr=false}:{fr?:boolean}) {
  const ref = useRef<HTMLVideoElement>(null)
  const paused = useRef(false)
  const [playing,setPlaying] = useState<boolean|null>(null)
  useEffect(() => {
    const video = ref.current
    if (!video) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const portrait = matchMedia('(orientation: portrait)')
    let visible = false
    const sync = () => {
      if (motion.matches || (navigator as Navigator & {connection?:{saveData:boolean}}).connection?.saveData) {
        setPlaying(null)
        paused.current = false
        delete video.dataset.ready
        if (video.hasAttribute('src')) {
          video.removeAttribute('src')
          video.load()
        }
      } else if (!visible || document.hidden || paused.current) {
        video.pause()
      } else {
        // Keep the full frame once loaded, even if the phone rotates back.
        if (!video.hasAttribute('src') || (!portrait.matches && video.getAttribute('src') === '/mca-power-portrait.mp4')) {
          delete video.dataset.ready
          video.src = portrait.matches ? '/mca-power-portrait.mp4' : '/mca-power.mp4'
        }
        video.muted = true
        video.playbackRate = 0.8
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

  return <>
    <video className="ih-photo" ref={ref} muted playsInline preload="none" aria-hidden="true"
      onPlaying={event => { event.currentTarget.dataset.ready = ''; setPlaying(true) }}
      onEnded={()=>setPlaying(false)}
      onError={event => { delete event.currentTarget.dataset.ready; setPlaying(null) }}/>
    {playing !== null && <button className="ih-playback" type="button"
      aria-label={playing ? (fr?'Mettre la vidéo en pause':'Pause video') : (fr?'Lire la vidéo':'Play video')}
      onClick={()=>{
        const video = ref.current
        paused.current = playing
        if (playing) { video.pause(); setPlaying(false) }
        else video.play().catch(()=>setPlaying(false))
      }}>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
        <path d={playing?'M4 2h3v14H4zM11 2h3v14h-3z':'M4 2l12 7-12 7z'}/>
      </svg>
    </button>}
  </>
}
