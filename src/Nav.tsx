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

type Props = { open: boolean; onToggle: () => void; onGo: (section: string) => void }

// Full-screen drawer. Hovering an item blurs the others and reveals that item's image.
export default function Nav({ open, onToggle, onGo }: Props) {
  const [active, setActive] = useState<number | null>(null)
  const button = useRef<HTMLButtonElement>(null)
  const first = useRef<HTMLAnchorElement>(null)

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
      <button ref={button} className="menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={onToggle}>
        {open ? 'Close' : 'Menu'}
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
