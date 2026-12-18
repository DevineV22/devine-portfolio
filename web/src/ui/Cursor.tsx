import { useEffect, useRef } from 'react'

const HOVER_SELECTOR = 'a, button, .wk-line-btn, h1, h2, h3'

function isOverTarget(x: number, y: number) {
  for (const el of document.querySelectorAll(HOVER_SELECTOR)) {
    const r = el.getBoundingClientRect()
    if (r.width && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) {
      const o = parseFloat(getComputedStyle(el).opacity)
      if (o > 0.2 && getComputedStyle(el).visibility !== 'hidden') return true
    }
  }
  return false
}

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return
    document.documentElement.classList.add('has-cursor')

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mouse = { x: -100, y: -100 }
    const ringPos = { x: -100, y: -100 }
    let raf = 0
    let hoverDirty = false

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`
      hoverDirty = true
      document.documentElement.classList.remove('cursor-out')
    }
    const onLeave = () => document.documentElement.classList.add('cursor-out')
    const onDown = () => document.documentElement.classList.add('cursor-down')
    const onUp = () => document.documentElement.classList.remove('cursor-down')

    const tick = () => {
      if (hoverDirty) {
        hoverDirty = false
        document.documentElement.classList.toggle('cursor-hover', isOverTarget(mouse.x, mouse.y))
      }
      const k = reduce ? 1 : 0.14
      ringPos.x += (mouse.x - ringPos.x) * k
      ringPos.y += (mouse.y - ringPos.y) * k
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const onScroll = () => (hoverDirty = true)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      document.documentElement.classList.remove('has-cursor', 'cursor-hover', 'cursor-out', 'cursor-down')
    }
  }, [])

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <span />
      </div>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true">
        <span />
      </div>
    </>
  )
}
