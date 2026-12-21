import { useEffect, useRef, useState } from 'react'

// Homepage "Two offices, one project team": a dot-matrix map of Africa and
// Arabia with an arc that draws from Dubai to Abidjan as the map scrolls into
// view. Styles: "Office route map" in style.css. Without JavaScript, or with
// reduced motion, the arc is drawn in full.

// Equirectangular, 10 units per degree. Longitude −20…62, latitude 40…−36.
const W = 820, H = 760
const px = (lon: number, lat: number) => [(lon + 20) * 10, (40 - lat) * 10] as const

// Coarse coastlines traced by hand (lon, lat). The dot grid hides the detail.
const LAND: [number, number][][] = [
  // Africa
  [[-5.9,35.8],[-1,35.1],[3,36.8],[10.2,37.2],[11,35.5],[10.1,33.9],[12,32.9],[15.2,32.3],[19,30.5],[20.1,32.1],[23,32.6],[25.2,31.6],[29.9,31.2],[32.3,31.3],
   [32.6,30],[33.6,27.6],[35.5,23.9],[37.2,21],[38.5,18],[39.7,15.5],[41.7,13.3],[43.3,11.8],[44.5,10.4],[51.2,11.8],[51,10.4],[49.6,6.8],[47.9,4.5],[45.3,2],
   [42,-0.9],[40.1,-3.3],[39.2,-6.8],[39.8,-10.1],[40.6,-14.5],[37,-17.8],[35.3,-22],[35.5,-24],[32.9,-25.9],[32.6,-28.6],[30.9,-30.3],[27.9,-33],[25.6,-34],
   [22,-34.2],[20,-34.8],[18.4,-34.2],[17.9,-32],[16.5,-28.6],[15.2,-26.7],[14.5,-22.9],[11.8,-17.3],[12.2,-14],[13.6,-11],[13.2,-8.8],[12.2,-5.9],[11.8,-4.8],
   [9.3,-1],[9.5,1],[9.8,3.9],[8.5,4.5],[6.1,4.3],[4.4,6.4],[2.4,6.35],[1.2,6.1],[-2,4.8],[-4,5.3],[-7.5,4.4],[-9.4,5.4],[-11.4,6.9],[-13.2,8.5],[-15,10.9],
   [-16.7,12.4],[-17.5,14.7],[-16.5,16.5],[-16.1,19.5],[-17,20.9],[-15.9,23.7],[-14.5,26],[-13.2,27.6],[-9.8,29.9],[-9.6,32.6],[-6.8,34.1]],
  // Madagascar
  [[49.3,-12],[50.4,-15.5],[49.5,-17.5],[47.2,-25],[45,-25.5],[43.7,-23],[44.2,-19.5],[44,-17],[46.3,-15.8],[48,-13.6]],
  // Levant, Turkey, Iran and the Arabian Peninsula
  [[34.2,31.3],[35,32.8],[35.9,35.6],[36.1,36.8],[32,36.2],[29,36.6],[27.2,37.9],[26.3,39.6],[26.5,41],[41.5,41.5],[49,40.5],[50,37],[54,37],[62,37],[62,25.2],
   [60,25.4],[57.3,25.8],[56.3,27.2],[54,26.7],[51.4,27.9],[50.2,30],[48.6,30],[48,29.3],[48.8,27.6],[50.2,25.8],[50.8,24.7],[51.2,26.1],[51.6,25],[51.6,24.2],
   [53.5,24.1],[55.3,25.2],[56.1,26.2],[56.4,24.9],[57.8,23.7],[59.8,22.5],[58.5,20.4],[57.7,19],[55.4,17.6],[52.2,15.6],[48.7,14],[45,12.8],[43.5,12.7],
   [42.7,15.7],[41,19],[39.1,21.5],[37,25],[35,28],[34.9,29.5]],
  // Iberia, southern Italy and Sicily, Greece, Crete, Cyprus
  [[-10,41],[-9.5,38.7],[-8.9,37],[-6,36.2],[-5.6,36],[-4.4,36.7],[-2,36.8],[-0.5,38.3],[0.2,38.8],[-0.3,39.5],[1,41]],
  [[14.5,41],[15.7,40],[15.6,38],[16.1,38],[17.1,39],[16.5,39.7],[17,40.5],[18.5,40.2],[18.4,41]],
  [[12.4,37.8],[15.1,37.3],[15.6,38.3],[13.3,38.2]],
  [[19.4,41],[21.1,38.3],[21.7,36.8],[22.5,36.4],[23.2,36.4],[22.9,37.5],[24,38],[23,39],[22.6,41]],
  [[23.5,35.3],[26.3,35.1],[26,35.3],[24,35.6]],
  [[32.3,34.7],[34.6,35.7],[33,35.4]],
]

function inside([x, y]: [number, number], poly: [number, number][]) {
  let hit = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j]
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) hit = !hit
  }
  return hit
}

export type Office = { id: string; city: string; role: string; zone: string; lon: number; lat: number }

const STEP = 1.2
function dots(offices: Office[]) {
  let far = '', near = ''
  for (let lat = 39.4; lat > -36; lat -= STEP) for (let lon = -19.4; lon < 62; lon += STEP) {
    if (!LAND.some(poly => inside([lon, lat], poly))) continue
    const [x, y] = px(lon, lat)
    const d = 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'h0'
    if (offices.some(o => Math.hypot(o.lon - lon, o.lat - lat) < 6.5)) near += d
    else far += d
  }
  return { far, near }
}

type Props = {
  locale: string
  offices: Office[]
  href: string
  mapLabel: string
  timeLabel: string
  route: { href: string; tag: string; title: string; text: string; cta: string }
}

export default function OfficeMap({ locale, offices, href, mapLabel, timeLabel, route }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const arc = useRef<SVGPathElement>(null)
  const head = useRef<SVGCircleElement>(null)
  const [focus, setFocus] = useState<string>()
  const [times, setTimes] = useState<Record<string, string>>({})
  const [{ far, near }] = useState(() => dots(offices))

  const [a, b] = offices.map(o => px(o.lon, o.lat))
  // Bow the route north over the Sahara.
  const c = [(a[0] + b[0]) / 2 - 20, Math.min(a[1], b[1]) - 110]
  const path = `M${a[0].toFixed(1)} ${a[1].toFixed(1)}Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`

  // Local time per office, client-only so server and client markup agree.
  useEffect(() => {
    const tick = () => setTimes(Object.fromEntries(offices.map(o => [o.id,
      new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone: o.zone }).format(new Date())])))
    tick()
    const timer = setInterval(tick, 20000)
    return () => clearInterval(timer)
  }, [locale, offices])

  // Scroll-linked draw: --p runs 0→1 as the map rises through the viewport.
  useEffect(() => {
    const element = root.current, line = arc.current, dot = head.current
    if (!element || !line || !dot) return
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    const length = line.getTotalLength()
    let frame = 0
    function update() {
      frame = 0
      if (!element || !line || !dot) return
      const map = element.querySelector('.om-map')!.getBoundingClientRect()
      const p = still.matches ? 1 : Math.min(1, Math.max(0, (innerHeight * .92 - map.top) / (map.height * .75)))
      element.style.setProperty('--p', p.toFixed(4))
      const point = line.getPointAtLength(length * p)
      dot.setAttribute('cx', point.x.toFixed(1))
      dot.setAttribute('cy', point.y.toFixed(1))
      element.toggleAttribute('data-arrived', p > .995)
    }
    const request = () => { if (!frame) frame = requestAnimationFrame(update) }
    element.dataset.ready = ''
    update()
    addEventListener('scroll', request, { passive: true })
    addEventListener('resize', request)
    still.addEventListener('change', request)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', request)
      removeEventListener('resize', request)
      still.removeEventListener('change', request)
      delete element.dataset.ready
    }
  }, [])

  return (
    <div className="office-map" ref={root} data-focus={focus}>
      <div className="om-side">
        <ol className="om-list">
          {offices.map((o, i) => (
            <li key={o.id} data-office={o.id}>
              <a href={href} onPointerEnter={() => setFocus(o.id)} onPointerLeave={() => setFocus(undefined)}
                 onFocus={() => setFocus(o.id)} onBlur={() => setFocus(undefined)}>
                <span className="om-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="om-body">
                  <span className="om-city">{o.city}</span>
                  <span className="om-role">{o.role}</span>
                </span>
                <span className="om-time">
                  <span className="om-time-label">{timeLabel}</span>
                  <time suppressHydrationWarning>{times[o.id] ?? '--:--'}</time>
                </span>
                <span className="om-arrow" aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ol>
        <a className="home-office-route om-route" href={route.href}>
          <span className="home-office-route-tag">{route.tag}</span>
          <strong>{route.title}</strong>
          <span>{route.text}</span>
          <span className="home-office-route-cta">{route.cta} <span aria-hidden="true">→</span></span>
        </a>
      </div>

      <figure className="om-map">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={mapLabel}>
          <path className="om-land" d={far} />
          <path className="om-land om-land-near" d={near} />
          <path className="om-arc-track" d={path} />
          <path className="om-arc" d={path} ref={arc} pathLength={1} />
          <path className="om-pulse" d={path} pathLength={1} />
          <circle className="om-head" r="6" cx={b[0]} cy={b[1]} ref={head} />
          {offices.map((o, i) => {
            const [x, y] = i ? b : a
            const left = x > W / 2
            return (
              <g key={o.id} className="om-pin" data-office={o.id} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
                <circle className="om-pin-ring" r="20" />
                <circle className="om-pin-dot" r="7.5" />
                <text x={left ? 0 : 20} y={i ? 34 : -30} textAnchor={left ? 'middle' : 'start'}>{o.city}</text>
              </g>
            )
          })}
        </svg>
      </figure>
    </div>
  )
}

export function StaticMap({dubai,abidjan}:{dubai:string;abidjan:string}) {
  const {far}=dots([])
  return <svg viewBox="0 0 820 760" aria-hidden="true">
    <path d={far} stroke="#48638e" strokeWidth="6" strokeLinecap="round"/>
    <path d="M160 346Q420 50 753 148" fill="none" stroke="#adc9ff" strokeWidth="2"/>
    {[[160,346,abidjan],[753,148,dubai]].map(([x,y,name])=>
      <g key={name} transform={`translate(${x} ${y})`}>
        <circle r="11" fill="#ff8649"/>
        <text y="-25" textAnchor="middle" fill="white" fontSize="30">{name}</text>
      </g>)}
  </svg>
}
