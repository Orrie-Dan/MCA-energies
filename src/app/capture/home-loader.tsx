import { useEffect, useRef } from 'react'

// Outlines from public/reversed.svg, in its original coordinate system.
// Use the same vectors for the pen strokes and the opening onto the page.
const MCA = 'M0 0L84 0L272 156.8L460 0L544 0L544 282L464 282L464 98L272 258L80 98L80 282L0 282ZM1068 0L696 0A80 80 0 0 0 616 80L616 202A80 80 0 0 0 696 282L1068 282L1068 204L708 204A12 12 0 0 1 696 192L696 90A12 12 0 0 1 708 78L1068 78ZM1107.5 282L1326 0L1430 0L1648.6 282L1556.6 282L1530.2 248L1273.8 248L1320.3 188L1483.7 188L1378 51.6L1199.5 282Z'
const ENERGIES = 'M954.2 426L900 426L900 356L952.9 356L952.9 369L916.1 369L916.1 384.2L948.6 384.2L948.6 396.8L916.1 396.8L916.1 413L954.2 413L954.2 426ZM1020 426L1004 426L1004 356L1017.4 356L1052.2 398.5L1052.2 356L1068.2 356L1068.2 426L1054.9 426L1020 383.5L1020 426ZM1174.2 426L1120 426L1120 356L1172.9 356L1172.9 369L1136.1 369L1136.1 384.2L1168.6 384.2L1168.6 396.8L1136.1 396.8L1136.1 413L1174.2 413L1174.2 426ZM1240.2 426L1224 426L1224 356L1253.9 356Q1268.5 356 1276.6 362.8Q1284.7 369.5 1284.7 381.4L1284.7 381.4Q1284.7 389.2 1281 394.9Q1277.3 400.5 1270.5 403.5L1270.5 403.5Q1270.4 403.5 1270.4 403.6L1270.4 403.6L1286 426L1268.5 426L1255.1 406.5Q1254.7 406.5 1254.3 406.5L1254.3 406.5L1240.2 406.5L1240.2 426ZM1240.2 369.2L1240.2 393.6L1253.4 393.6Q1260.9 393.6 1264.6 390.4Q1268.3 387.1 1268.3 381.4L1268.3 381.4Q1268.3 375.6 1264.6 372.4Q1260.9 369.2 1253.4 369.2L1253.4 369.2L1240.2 369.2ZM1370.2 427.2L1370.2 427.2Q1361.9 427.2 1354.9 424.6Q1348 421.9 1342.8 417Q1337.7 412.1 1334.8 405.5Q1332 398.9 1332 391Q1332 383.1 1334.8 376.5Q1337.7 369.9 1342.9 365Q1348.1 360.1 1355.1 357.4Q1362.1 354.8 1370.5 354.8L1370.5 354.8Q1379.8 354.8 1387.3 357.9Q1394.7 361 1399.8 366.9L1399.8 366.9L1389.4 376.5Q1385.6 372.5 1381.1 370.6Q1376.6 368.6 1371.3 368.6L1371.3 368.6Q1366.2 368.6 1362 370.2Q1357.8 371.8 1354.8 374.8Q1351.7 377.8 1350.0 381.9Q1348.4 386 1348.4 391L1348.4 391Q1348.4 395.9 1350.0 400Q1351.7 404.1 1354.8 407.1Q1357.8 410.2 1361.9 411.8Q1366.1 413.4 1371.1 413.4L1371.1 413.4Q1375.9 413.4 1380.5 411.8L1380.5 411.8Q1382.1 411.3 1383.7 410.5L1383.7 410.5L1383.7 389.9L1398.5 389.9L1398.5 418.3Q1392.8 422.6 1385.3 424.9Q1377.7 427.2 1370.2 427.2ZM1468.2 426L1452 426L1452 356L1468.2 356L1468.2 426ZM1574.2 426L1520 426L1520 356L1572.9 356L1572.9 369L1536.1 369L1536.1 384.2L1568.6 384.2L1568.6 396.8L1536.1 396.8L1536.1 413L1574.2 413L1574.2 426ZM1648.5 427.2L1648.5 427.2Q1640.1 427.2 1632.4 424.9Q1624.7 422.7 1620 419.1L1620 419.1L1625.5 406.9Q1630 410.1 1636.2 412.1Q1642.3 414.2 1648.6 414.2L1648.6 414.2Q1653.4 414.2 1656.4 413.3Q1659.3 412.3 1660.7 410.6Q1662.1 408.9 1662.1 406.7L1662.1 406.7Q1662.1 403.9 1659.9 402.3Q1657.7 400.6 1654.1 399.6Q1650.5 398.5 1646.2 397.6Q1641.8 396.6 1637.5 395.2Q1633.1 393.8 1629.5 391.6Q1625.9 389.4 1623.7 385.8Q1621.4 382.2 1621.4 376.6L1621.4 376.6Q1621.4 370.6 1624.7 365.6Q1627.9 360.7 1634.5 357.8Q1641 354.8 1650.9 354.8L1650.9 354.8Q1657.5 354.8 1663.9 356.4Q1670.3 357.9 1675.2 361L1675.2 361L1670.2 373.3Q1665.3 370.5 1660.4 369.1Q1655.5 367.8 1650.8 367.8L1650.8 367.8Q1646.1 367.8 1643.1 368.9Q1640.1 370 1638.8 371.8Q1637.5 373.5 1637.5 375.8L1637.5 375.8Q1637.5 378.5 1639.7 380.1Q1641.9 381.8 1645.5 382.8Q1649.1 383.8 1653.5 384.8Q1657.8 385.8 1662.2 387.1Q1666.5 388.4 1670.1 390.6Q1673.7 392.8 1676.0 396.4Q1678.2 400 1678.2 405.5L1678.2 405.5Q1678.2 411.4 1674.9 416.3Q1671.6 421.2 1665.0 424.2Q1658.5 427.2 1648.5 427.2Z'

export default function HomeLoader() {
  const overlay = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const screen = overlay.current
    const root = document.documentElement
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const events = new AbortController()
    const { signal } = events
    let frame = 0
    const finish = () => {
      events.abort()
      cancelAnimationFrame(frame)
      screen.classList.add('is-ready')
    }
    if (motion.matches || scrollY || location.hash || root.hasAttribute('data-routed') ||
        root.hasAttribute('data-intro-seen') || !screen.getAnimations().length) {
      finish()
      return
    }
    try { sessionStorage.setItem('mca-intro-seen', '1') } catch {}
    for (const event of ['scroll','wheel','pointerdown','focusin','keydown','touchstart']) {
      window.addEventListener(event, finish, { passive:true, signal })
    }
    motion.addEventListener('change', finish, { signal })
    document.querySelector<HTMLImageElement>('.ih-cover .ih-photo')?.decode().catch(()=>{})

    // Keep the original pen timing and aperture without the old scroll effects.
    const writing = screen.querySelector<SVGGElement>('.mca-writing')
    const aperture = screen.querySelector<SVGGElement>('.mca-window')
    const wordmark = screen.querySelector<SVGSVGElement>('.mca-intro')
    const phone = matchMedia('(max-width:767px)').matches
    const elapsed = Number(screen.getAnimations()[0].currentTime ?? 0)
    if (phone) {
      for (const stroke of writing.getAnimations({subtree:true})) stroke.updatePlaybackRate(1.45)
    }
    const start = performance.now() + Math.max(0,1850-elapsed)/(phone ? 1.45 : 1)
    const reveal = (now:number) => {
      const time = (now-start)*(phone ? 1.4 : 1)
      if (time >= 1400 || !wordmark.clientWidth) return finish()
      if (time >= 0) {
        aperture.setAttribute('opacity',String(Math.min(1,time/180)))
        writing.style.opacity = String(Math.max(0,1-time/320))
        // Centre the vertical stroke of the C as the logo opens onto the hero.
        const t = Math.min(1,Math.max(0,(time-230)/1160))
        const k = t < .5 ? 4*t**3 : 1-4*(1-t)**3
        const scale = (1+Math.max(innerWidth,innerHeight)*1683/(68*wordmark.clientWidth))**k
        aperture.setAttribute('transform',`translate(839.5 214) scale(${scale}) translate(${-839.5+183.5*k} ${-214+73*k})`)
      }
      frame = requestAnimationFrame(reveal)
    }
    frame = requestAnimationFrame(reveal)
    return finish
  }, [])

  return (
    <div className="mca-home-loader" ref={overlay} aria-hidden="true">
      <svg viewBox="-2 -2 1683 432" className="mca-intro">
        <defs>
          <path id="intro-mca" d={MCA} />
          <path id="intro-name" d={ENERGIES} />
          <rect id="intro-dot" y="352" width="76" height="76" rx="18" />
          <clipPath id="intro-letters"><path d={MCA} /></clipPath>
          <clipPath id="intro-subtitle"><path d={ENERGIES} /></clipPath>
          <mask id="intro-aperture" maskUnits="userSpaceOnUse" x="-16000" y="-16000" width="32000" height="32000">
            <rect x="-16000" y="-16000" width="32000" height="32000" fill="white"/>
            <g className="mca-window" fill="black" opacity="0">
              <use href="#intro-mca" />
              <use href="#intro-name" />
              <use href="#intro-dot" x="626" />
              <use href="#intro-dot" x="762" />
            </g>
          </mask>
        </defs>
        <rect x="-16000" y="-16000" width="32000" height="32000" fill="var(--mca-night)" mask="url(#intro-aperture)" />
        <g className="mca-writing" fill="white">
          <g clipPath="url(#intro-letters)" fill="none" stroke="white" strokeWidth="104" strokeLinejoin="round">
            <path pathLength="1" d="M40 300V18L272 208L504 18V300" />
            <path pathLength="1" d="M1090 39H702Q656 39 656 85V197Q656 243 702 243H1090" />
            <path pathLength="1" d="M1140 305L1378 3L1610 305M1550 218H1260" />
          </g>
          <use href="#intro-mca" className="mca-ink" />
          <rect x="626" y="352" width="76" height="76" rx="18" className="mca-dot" />
          <rect x="762" y="352" width="76" height="76" rx="18" className="mca-dot" fill="var(--mca-red)" />
          <g className="mca-signature" clipPath="url(#intro-subtitle)" fill="none" stroke="white" strokeWidth="26" strokeLinejoin="round">
            <path pathLength="1" d="M960 362H908V390H953H908V420H960"/>
            <path pathLength="1" d="M1012 431V359L1060 423V351"/>
            <path pathLength="1" d="M1180 362H1128V390H1174H1128V420H1180"/>
            <path pathLength="1" d="M1232 431V362H1260Q1308 385 1260 396H1232L1260 396L1286 430"/>
            <path pathLength="1" d="M1405 371C1330 322 1325 462 1399 413V392H1370"/>
            <path pathLength="1" d="M1460 350V432"/>
            <path pathLength="1" d="M1580 362H1528V390H1574H1528V420H1580"/>
            <path pathLength="1" d="M1678 371C1625 337 1608 388 1651 391S1675 444 1615 412"/>
          </g>
          <use href="#intro-name" className="mca-ink mca-name-ink" />
        </g>
      </svg>
    </div>
  )
}
