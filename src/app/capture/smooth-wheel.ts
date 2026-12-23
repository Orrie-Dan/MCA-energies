// Smooth vertical wheel input only. Keep browser scrolling for zoom, nested
// scroll areas, horizontal gestures, keyboard, touch and history navigation.
export function smoothWheel() {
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
