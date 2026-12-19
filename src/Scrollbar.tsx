import { useEffect, useRef } from 'react'
import { useLenis } from 'lenis/react'

// Replaces the hidden native bar: thumb follows Lenis, and dragging it scrolls the page.
export default function Scrollbar() {
  const thumb = useRef<HTMLDivElement>(null)
  const sync = ({ scroll, limit }: { scroll: number; limit: number }) => {
    const t = thumb.current
    if (!t) return
    const size = Math.max(40, (innerHeight / (limit + innerHeight)) * innerHeight)
    t.style.height = `${size}px`
    t.style.transform = `translateY(${limit ? (scroll / limit) * (innerHeight - size) : 0}px)`
    t.hidden = limit <= 0
  }
  const lenis = useLenis(sync)
  useEffect(() => { if (lenis) sync(lenis) }, [lenis]) // size it before the first scroll

  const drag = (e: React.PointerEvent) => {
    if (!lenis) return
    e.preventDefault()
    const t = thumb.current!
    t.setPointerCapture(e.pointerId)
    const startY = e.clientY, startScroll = lenis.scroll
    const travel = innerHeight - t.offsetHeight
    const move = (ev: PointerEvent) => lenis.scrollTo(startScroll + ((ev.clientY - startY) / travel) * lenis.limit, { immediate: true })
    const up = () => { t.removeEventListener('pointermove', move); t.classList.remove('dragging') }
    t.classList.add('dragging')
    t.addEventListener('pointermove', move)
    t.addEventListener('pointerup', up, { once: true })
  }

  return <div className="scrollbar" aria-hidden="true"><div className="scroll-thumb" ref={thumb} onPointerDown={drag} /></div>
}
