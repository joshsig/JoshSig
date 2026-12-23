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
// Experience pins only on desktop where the browser has scroll timelines (index.css); elsewhere it's a plain sideways row
const pinsExp = CSS.supports('animation-timeline: view()')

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
  // Skills: the sideways title climbs its rail while the cards stack, like the Experience title turned upright
  const stack = document.querySelector<HTMLElement>('.stack')
  if (stack) {
    const s = stack.getBoundingClientRect()
    const t = Math.min(1, Math.max(0, -s.top / (s.height - vh)))
    stack.querySelector<HTMLElement>('.stack-title')!.style.translate = `0 ${25 - 50 * t}vh`
  }
  // Experience: the skill cards' motion turned sideways. p counts cards landed, 0 to n-1, across the pinned run.
  const run = document.querySelector<HTMLElement>('.exp-run')
  if (!run || !pinsExp) return
  const r = run.getBoundingClientRect()
  const exp = run.querySelectorAll<HTMLElement>('.exp-card')
  const last = exp.length - 1
  const p = Math.min(1, Math.max(0, -r.top / (r.height - vh))) * last
  run.querySelector<HTMLElement>('h2')!.style.translate = `${30 - (60 * p) / last}vw`
  exp.forEach((card, i) => {
    const enter = Math.min(1, Math.max(0, i - p)) // 1 = waiting off the right edge, 0 = landed
    const under = Math.min(1, Math.max(0, p - i)) // 0 = on top, 1 = fully under the next card
    card.style.transform = `translate3d(${enter * 100}vw, 0, 0) scale(${1 - under * 0.1}) rotate(${under * -2}deg)`
    card.style.filter = under ? `brightness(${1 - under * 0.6})` : ''
    card.style.visibility = p - i >= 2 ? 'hidden' : '' // two down it sits exactly behind the card above
    card.querySelector<HTMLElement>('img')!.style.transform = `translate3d(${enter * -15}vw, 0, 0)`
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

  // Sideways wheel or trackpad over the pinned Experience cards moves them too, stopping at the first and last card
  useEffect(() => lenis?.on('virtual-scroll', ({ deltaX, deltaY, event }) => {
    if (reduced || mobile.matches || !pinsExp || event.type !== 'wheel' || Math.abs(deltaX) <= Math.abs(deltaY)) return
    const run = (event.target as Element).closest('.exp-run')
    if (!run) return
    const r = run.getBoundingClientRect()
    const start = Math.ceil(lenis.scroll + r.top), end = Math.floor(lenis.scroll + r.bottom - innerHeight)
    if (lenis.targetScroll < start - 1 || lenis.targetScroll > end + 1) return // not pinned
    event.preventDefault() // no browser back/forward swipe
    Object.assign(event, { lenisStopPropagation: true }) // Lenis would add the gesture's stray vertical part
    lenis.scrollTo(Math.min(end, Math.max(start, lenis.targetScroll + deltaX)), { programmatic: false, lerp: lenis.options.lerp })
  }), [lenis])

  // section: a home-page anchor to land on, from the menu
  const go = (next: string | null, push: boolean, section?: string) => {
    if (next === current) {
      setNavOpen(false)
      lenis?.start() // restart now: a later start() resets Lenis and cancels the scroll below
      lenis?.reset() // drop any scroll still gliding
      // lock: a flick's leftover wheel or touch events would otherwise replace this scroll and strand the page short
      if (section && lenis) lenis.scrollTo(`#${section}`, { force: true, lock: true })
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
    const hide = new IntersectionObserver((entries) => entries.forEach((e) => { if (!e.isIntersecting) e.target.classList.remove('in') }),
      { rootMargin: '80px 0px 80px 0px' })
    document.querySelectorAll('[data-reveal]').forEach((el) => { show.observe(el); hide.observe(el) })
    return () => { show.disconnect(); hide.disconnect() }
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
    <Home morphId={morphId} onOpen={(id) => go(id, true)} onGo={(section) => go(null, true, section)} />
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
