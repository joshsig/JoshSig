import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ReactLenis, useLenis } from 'lenis/react'
import Home from './Home'
import ProjectPage from './ProjectPage'
import Cursor from './Cursor'
import ThemeToggle from './ThemeToggle'
import Nav from './Nav'
import Scrollbar from './Scrollbar'
import { projects } from './projects'

const root = document.documentElement
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
// Phones and tablets scroll natively, so JS transforms trail the compositor and stutter: no parallax or card shrink there
const mobile = matchMedia('(max-width: 760px), (pointer: coarse)')

// One loop moves everything; measuring the parent keeps transforms from feeding back.
function update() {
  if (reduced || mobile.matches) return
  const vh = innerHeight
  document.querySelectorAll<HTMLElement>('[data-speed]').forEach((el) => {
    const r = el.parentElement!.getBoundingClientRect()
    const offset = r.top + r.height / 2 - vh / 2
    el.style.transform = `translate3d(0, ${offset * Number(el.dataset.speed)}px, 0)`
  })
  const cards = document.querySelectorAll<HTMLElement>('.card')
  cards.forEach((card, i) => {
    const next = cards[i + 1]
    if (!next) return
    const t = Math.min(1, Math.max(0, 1 - next.getBoundingClientRect().top / vh))
    const inner = card.firstElementChild as HTMLElement
    inner.style.transform = `scale(${1 - t * 0.1}) rotate(${t * -2}deg)`
    inner.style.filter = `brightness(${1 - t * 0.6})`
  })
}

// We restore scroll ourselves; the browser's restore would scroll the old page before the snapshot.
history.scrollRestoration = 'manual'

const idFromPath = () => location.pathname.match(/^\/project\/([\w-]+)/)?.[1] ?? null

function Site() {
  const lenis = useLenis(update)
  const [current, setCurrent] = useState(idFromPath)
  const [morphId, setMorphId] = useState(current) // the one home image that carries the morph name
  const homeY = useRef(0)
  const [navOpen, setNavOpen] = useState(false)
  const toggleNav = useCallback(() => setNavOpen((o) => !o), [])

  useEffect(() => {
    if (navOpen) lenis?.stop()
    else lenis?.start()
  }, [navOpen, lenis])

  // section: a home-page anchor to land on, from the menu
  const go = (next: string | null, push: boolean, section?: string) => {
    if (next === current) {
      setNavOpen(false)
      lenis?.start() // restart now: a later start() resets Lenis and cancels the scroll below
      if (section && lenis) lenis.scrollTo(`#${section}`, { force: true })
      else if (section) document.getElementById(section)?.scrollIntoView()
      return
    }
    if (current === null) homeY.current = scrollY
    if (next) flushSync(() => setMorphId(next)) // name the clicked image before the "old" snapshot
    // Leaving a project for a section, or with its hero scrolled away: a morph would fly in from off-screen, so just fade
    const hero = document.querySelector<HTMLElement>('.p-hero img')
    if (!next && hero && (section || hero.getBoundingClientRect().bottom < innerHeight * 0.4)) {
      hero.style.viewTransitionName = 'none'
      flushSync(() => setMorphId(null))
    }
    if (push) {
      history.pushState({ fromHome: current === null }, '', next ? `/project/${next}` : '/')
      history.scrollRestoration = 'manual' // the setting is per history entry, so set it on each new one
    }
    const swap = () => {
      flushSync(() => { setCurrent(next); setNavOpen(false) })
      lenis?.start() // the drawer stopped Lenis; a stopped Lenis ignores and later cancels this scroll
      lenis?.resize() // page height changed; without this the restore below gets clamped
      lenis?.scrollTo(next ? 0 : section ? `#${section}` : homeY.current, { immediate: true, force: true })
      if (!lenis && section) document.getElementById(section)?.scrollIntoView()
      else if (!lenis) scrollTo(0, next ? 0 : homeY.current)
      update()
    }
    if (document.startViewTransition && !reduced) {
      root.classList.add('vt-page') // scopes the page-change animation away from the theme toggle
      document.startViewTransition(swap).finished.finally(() => root.classList.remove('vt-page'))
    }
    else swap()
  }
  // Reveal [data-reveal] elements as they enter the view and hide them as they leave, both directions; reruns when the page swaps.
  // Show and hide use different lines: a hidden element sits 48px lower, so one shared line made it flicker at the edge.
  useEffect(() => {
    const reveal = (entries: IntersectionObserverEntry[]) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in') })
    const show = new IntersectionObserver(reveal, { rootMargin: '-8% 0px -8% 0px' })
    // Phones: Experience entries are tall, so wait until one is 30% up the screen before it slides in
    const showLate = new IntersectionObserver(reveal, { rootMargin: '-8% 0px -30% 0px' })
    const hide = new IntersectionObserver((entries) => entries.forEach((e) => { if (!e.isIntersecting) e.target.classList.remove('in') }),
      { rootMargin: '80px 0px 80px 0px' })
    document.querySelectorAll('[data-reveal]').forEach((el) => { (mobile.matches && el.closest('.exp') ? showLate : show).observe(el); hide.observe(el) })
    return () => { show.disconnect(); showLate.disconnect(); hide.disconnect() }
  }, [current])

  const goRef = useRef(go)
  useEffect(() => { goRef.current = go })

  useEffect(() => {
    const onPop = () => goRef.current(idFromPath(), false)
    addEventListener('popstate', onPop)
    return () => removeEventListener('popstate', onPop)
  }, [])

  const project = projects.find((p) => p.id === current)
  const page = project ? (
    <ProjectPage
      key={project.id} // fresh hero element, so a name cleared for a drawer morph never sticks
      project={project}
      onBack={() => (history.state?.fromHome ? history.back() : go(null, true))}
      onOpen={(id) => go(id, true)}
    />
  ) : (
    <Home morphId={morphId} onOpen={(id) => go(id, true)} />
  )
  return (
    <>
      {page}
      <Nav open={navOpen} onToggle={toggleNav} onGo={(section) => go(null, true, section)} />
    </>
  )
}

export default function App() {
  return (
    <ReactLenis root options={{ lerp: 0.08 }}>
      <Site />
      <ThemeToggle />
      <Scrollbar />
      <Cursor />
    </ReactLenis>
  )
}
