import { useState } from 'react'
import { flushSync } from 'react-dom'

type Theme = 'light' | 'dark'
const root = document.documentElement

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => root.dataset.theme as Theme)
  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    const apply = () => {
      root.dataset.theme = next
      localStorage.setItem('theme', next)
      flushSync(() => setTheme(next))
    }
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply()
    // The new theme grows as a circle from the button's centre out past the farthest corner.
    const b = e.currentTarget.getBoundingClientRect()
    const x = b.left + b.width / 2, y = b.top + b.height / 2
    root.style.setProperty('--vt-x', `${x}px`)
    root.style.setProperty('--vt-y', `${y}px`)
    root.style.setProperty('--vt-r', `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`)
    root.classList.add('vt-theme')
    document.startViewTransition(apply).finished.finally(() => root.classList.remove('vt-theme'))
  }
  return (
    <button className="theme" onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
      {/* Aperture: the sun's rays are shutter blades that spin and close, leaving a crescent moon (CSS drives it off data-theme) */}
      <svg className="aperture" viewBox="0 0 24 24" aria-hidden="true">
        <g className="blades">
          {Array.from({ length: 8 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 45} 12 12)`}><path d="M12 0.5 14.6 4.4 12 5.4 9.4 4.4Z" /></g>
          ))}
        </g>
        <g className="disc">
          <circle cx="12" cy="12" r="5" />
          <circle className="bite" cx="15.5" cy="8.5" r="4.6" />
        </g>
      </svg>
    </button>
  )
}
