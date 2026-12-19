import { useEffect, useRef, useState } from 'react'
import { img } from './projects'

// Ids match the section ids on the home page.
const sections = [
  { id: 'home', title: 'Home' },
  { id: 'about', title: 'About' },
  { id: 'experience', title: 'Experience' },
  { id: 'skills', title: 'Skills' },
  { id: 'work', title: 'Work' },
  { id: 'contact', title: 'Contact' },
].map((s) => ({ ...s, image: img(s.id === 'home' ? 'hero' : `nav-${s.id}`, 2000, 1400) }))

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

// One icon row: the old pill (A) on the left, the dot, and a hidden new pill (B) on the right.
// Each pill is drawn as left cap, right cap and two side lines, so it can stretch and shrink without distorting its round ends.
const cap = (x: number, side: 0 | 1) => `M${x} 2.75a1.915 1.915 0 0 ${side} 0 3.83`
function IconRow({ transform }: { transform?: string }) {
  return (
    <g transform={transform}>
      <g className="pa">
        <path d={cap(4.585, 0)} /><path className="a-sides" d="M4.585 2.75H11.925M4.585 6.58H11.925" /><path className="a-cap" d={cap(11.925, 1)} />
      </g>
      <circle className="dot" cx="19.4" cy="4.665" r="1.94" />
      <g className="pb">
        <path className="b-cap" d={cap(12.085, 0)} /><path className="b-sides" d="M12.085 2.75H19.425M12.085 6.58H19.425" /><path d={cap(19.425, 1)} />
      </g>
    </g>
  )
}

// Open motion. The dot slides left at a steady rate; offsets are where it touches (0.154) and crushes (0.651) pill A,
// and where pill B can seed behind it (0.2–0.349) and stretch after it (to 0.845), keeping the 5.185 centre gap of touching shapes.
const tx = (x: number) => ({ transform: `translateX(${x}px)` })
const sx = (s: number) => ({ transform: `scaleX(${s})` })
const sc = (s: number) => ({ transform: `scale(${s})` })
const iconMotion: Record<string, Keyframe[]> = {
  '.dot': [tx(0), tx(-14.8)],
  '.a-cap': [tx(0), { ...tx(0), offset: 0.154 }, { ...tx(-7.34), offset: 0.651 }, tx(-7.34)],
  '.a-sides': [sx(1), { ...sx(1), offset: 0.154 }, { ...sx(0.001), offset: 0.651 }, sx(0.001)],
  '.pa': [sc(1), { ...sc(1), offset: 0.651 }, { ...sc(0.7), offset: 0.7 }, { ...sc(0.12), offset: 0.8 }, { ...sc(0), offset: 0.85 }, sc(0)],
  '.pb': [sc(0), { ...sc(0), offset: 0.2 }, { ...sc(0.55), offset: 0.3 }, { ...sc(1), offset: 0.349 }, sc(1)],
  '.b-cap': [tx(7.34), { ...tx(7.34), offset: 0.349 }, { ...tx(0), offset: 0.845 }, tx(0)],
  '.b-sides': [sx(0.001), { ...sx(0.001), offset: 0.349 }, { ...sx(1), offset: 0.845 }, sx(1)],
}

type Props = { open: boolean; onToggle: () => void; onGo: (section: string) => void }

// Full-screen drawer. Hovering an item blurs the others and reveals that item's image.
export default function Nav({ open, onToggle, onGo }: Props) {
  const [active, setActive] = useState<number | null>(null)
  const button = useRef<HTMLButtonElement>(null)
  const first = useRef<HTMLAnchorElement>(null)
  const icon = useRef<SVGSVGElement>(null)
  const anims = useRef<Animation[]>([])
  const opened = useRef(false)

  // Build the icon's animations once, paused at the closed pose
  useEffect(() => {
    anims.current = Object.entries(iconMotion).flatMap(([sel, frames]) =>
      [...icon.current!.querySelectorAll(sel)].map((el) => {
        const a = el.animate(frames, { duration: 900, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'both' })
        a.pause()
        return a
      }))
    return () => anims.current.forEach((a) => a.cancel())
  }, [])
  // Forward on open, backward on close, reversing mid-flight if toggled fast
  useEffect(() => {
    if (open) opened.current = true
    if (!opened.current) return // a reverse play from 0 would rewind to the open pose on load
    anims.current.forEach((a) => {
      a.playbackRate = open ? 1 : -1
      a.play()
      if (reduced) a.finish()
    })
  }, [open])

  useEffect(() => {
    if (!open) return
    const btn = button.current
    first.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onToggle() }
    addEventListener('keydown', onKey)
    return () => { removeEventListener('keydown', onKey); btn?.focus({ preventScroll: true }) }
  }, [open, onToggle])

  return (
    <>
      <button ref={button} className="menu-btn" aria-expanded={open} aria-controls="site-nav" aria-label={open ? 'Close menu' : 'Menu'} onClick={onToggle}>
        {/* Traced from the supplied icon; the bottom row is the top row mirrored, so one set of keyframes drives both */}
        <svg className="menu-icon" ref={icon} viewBox="0 0 24 24" aria-hidden="true">
          <IconRow />
          <rect x="2.67" y="10.09" width="18.67" height="3.83" rx="1.915" />
          <IconRow transform="matrix(-1 0 0 1 24 14.69)" />
        </svg>
      </button>
      <nav id="site-nav" className={`nav ${open ? 'open' : ''}`} inert={!open} aria-label="Site">
        <div className="nav-images" aria-hidden="true">
          {sections.map((it, i) => (
            <img key={it.id} className={`nav-img ${active === i ? 'on' : ''}`} src={it.image} alt="" />
          ))}
        </div>
        <ul className="nav-list" onPointerLeave={() => setActive(null)}>
          {sections.map((it, i) => (
            <li key={it.id} style={{ '--d': i } as React.CSSProperties}>
              <a
                ref={i === 0 ? first : undefined}
                href={`/#${it.id}`}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                onClick={(e) => { e.preventDefault(); onGo(it.id) }}
              >
                <span className="nav-num">0{i + 1}</span>{it.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
