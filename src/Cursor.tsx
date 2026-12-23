import { useEffect, useRef } from 'react'

const TRAIL = 10
const fine = matchMedia('(pointer: fine)').matches
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

// True anywhere inside a text block's box: a [data-flash] container (unless ="off"), or any element holding text directly.
function overText(x: number, y: number) {
  const el = document.elementFromPoint(x, y)
  if (!el) return false
  const block = el.closest<HTMLElement>('[data-flash]') // nearest wins; data-flash="off" blocks the fallback below
  if (block) return block.dataset.flash !== 'off'
  return [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && !!n.textContent!.trim())
}

// Touch screens have no cursor: a tap plays its two effects once, at the tap point.
function TapEffects() {
  const light = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (reduced) return
    const tap = (e: globalThis.MouseEvent) => {
      const el = e.target as Element
      const at = `${e.clientX}px ${e.clientY}px`
      if (el.closest('.project-link')) {
        ring.current!.style.translate = at
        ring.current!.animate([{ scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, offset: 0.5 }, { scale: 1.6, opacity: 0 }], { duration: 700, easing: 'ease-out' })
      } else if (!el.closest('a, button, .hero h1') && overText(e.clientX, e.clientY)) { // those have tap effects of their own
        light.current!.style.translate = at
        light.current!.animate([{ scale: 0, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }, { scale: 1, offset: 0.4 }, { scale: 1, offset: 0.65, easing: 'ease-in' }, { scale: 0 }], 900)
      }
    }
    document.addEventListener('click', tap, true) // capture: runs before the page swaps
    return () => document.removeEventListener('click', tap, true)
  }, [])
  return (
    <>
      <div className="flashlight-layer" aria-hidden="true"><div className="flashlight" ref={light} /></div>
      <div className="cursor-layer tap" aria-hidden="true"><span className="ring" ref={ring} /></div>
    </>
  )
}

// Fullscreen-icon cursor with a dot; trailing dots each ease toward the one ahead.
export default function Cursor() {
  const main = useRef<HTMLDivElement>(null)
  const light = useRef<HTMLDivElement>(null)
  const dots = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    if (!fine) return
    const mouse = { x: innerWidth / 2, y: innerHeight / 2 }
    const pts = Array.from({ length: TRAIL }, () => ({ ...mouse }))
    const lamp = { ...mouse }
    let raf = 0
    const move = (e: PointerEvent) => {
      mouse.x = e.clientX; mouse.y = e.clientY
    }
    const tick = () => {
      main.current!.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`
      lamp.x += (mouse.x - lamp.x) * (reduced ? 1 : 0.2)
      lamp.y += (mouse.y - lamp.y) * (reduced ? 1 : 0.2)
      light.current!.style.translate = `${lamp.x}px ${lamp.y}px` // not transform: scale would shrink the offset toward 0,0
      // Checked every frame so it stays right while Lenis scrolls under a still mouse
      light.current!.classList.toggle('on', overText(mouse.x, mouse.y))
      // Over a project image the brackets give way to an expanding ring
      main.current!.classList.toggle('is-view', !!document.elementFromPoint(mouse.x, mouse.y)?.closest('.project-link'))
      pts.forEach((p, i) => {
        const lead = i === 0 ? mouse : pts[i - 1]
        const k = reduced ? 1 : 0.35
        p.x += (lead.x - p.x) * k
        p.y += (lead.y - p.y) * k
        dots.current[i]!.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`
      })
      raf = requestAnimationFrame(tick)
    }
    addEventListener('pointermove', move)
    raf = requestAnimationFrame(tick)
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])

  if (!fine) return <TapEffects />
  return (
    <>
    {/* Own layer so its inversion happens before the cursor's, keeping the cursor visible inside it */}
    <div className="flashlight-layer" aria-hidden="true"><div className="flashlight" ref={light} /></div>
    <div className="cursor-layer" aria-hidden="true">
      {Array.from({ length: TRAIL }, (_, i) => (
        <span key={i} className="trail" ref={(el) => { dots.current[i] = el }}
          style={{ '--s': 1 - i / TRAIL } as React.CSSProperties} />
      ))}
      <div className="cursor" ref={main}>
        <span className="ring" />
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M2 11V2h9M25 2h9v9M34 25v9h-9M11 34H2v-9" />
          <circle cx="18" cy="18" r="2.5" fill="currentColor" stroke="none" />
        </svg>
      </div>
    </div>
    </>
  )
}
