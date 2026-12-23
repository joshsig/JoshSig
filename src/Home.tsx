import { useEffect, useRef, type MouseEvent, type PointerEvent } from 'react'
import { useLenis } from 'lenis/react'
import ContactForm from './ContactForm'
import { img, projects, sections } from './projects'

// No employer names on purpose: roles and the work handled only.
const experience = [
  { years: '2026 – Now', role: 'Innovation & Technology Lead', seed: 'design-office', where: 'Multi-office design firm',
    points: [
      'Own the technology roadmap: evaluate, recommend and roll out tools across three offices.',
      'Design and build in-house software: dashboards, reporting, portals and document automation.',
      'Put AI to work on proposals, meeting summaries, reports and repetitive admin.',
      'Integrate the firm’s platforms, and lead software rollouts, staff training and support.',
    ] },
  { years: '2025 – 2026', role: 'Software Developer & Financial Analyst', seed: 'real-estate', where: 'Real estate investment group',
    points: [
      'Led in-house web application development for cross-functional teams.',
      'Set the design language and brand; shipped the website, project management system, CMS and internal tools at zero platform cost.',
      'Built financial models, underwriting and investment analyses for multi-family residential and commercial developments.',
      'Ran insurance for a multi-province property portfolio, saving into six figures within a year.',
    ] },
  { years: '2023 – 2025', role: 'Technical Assistant', seed: 'research-lab', where: 'University research lab',
    points: [
      'Wrote Python tools that turn raw participant data into structured research data.',
      'Deployed a study web app (JavaScript, lab.js, Firebase, GitHub Pages) with real-time data collection.',
    ] },
]
const education = { years: '2019 – 2025', role: 'B.Sc. Computer Science', seed: 'university', where: 'University of Manitoba · Minor in Business and Management', points: [] as string[] }
// Experience card colours, in the skill cards' order
const tones = [
  { bg: 'var(--teal)', fg: 'var(--cyan)' },
  { bg: 'var(--indigo)', fg: 'var(--tangerine)' },
  { bg: 'var(--cyan)', fg: 'var(--indigo)' },
  { bg: 'var(--tangerine)', fg: 'var(--indigo)' },
]
const skills = [
  { title: 'Software', text: 'React, TypeScript, Python, Node.js, SQL. Architecture through deployment.', bg: 'var(--teal)', fg: 'var(--cyan)', seed: 'software' },
  { title: 'Automation', text: 'AI workflows, document generation, integrations and dashboards.', bg: 'var(--indigo)', fg: 'var(--tangerine)', seed: 'automation' },
  { title: 'Finance', text: 'Financial modelling, underwriting, valuation and investment analysis.', bg: 'var(--cyan)', fg: 'var(--indigo)', seed: 'finance' },
  { title: 'Operations', text: 'Process mapping, rollouts, training, vendor and risk management.', bg: 'var(--tangerine)', fg: 'var(--indigo)', seed: 'operations' },
]
const depth = [
  { cls: 'a', speed: '-0.25' },
  { cls: 'b', speed: '0.2' },
  { cls: 'c', speed: '0.45' },
]
// Icon paths are from Feather (MIT)
const links = [
  { label: 'GitHub', href: 'https://github.com/joshsig', icon: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/joshua-sigurdson', icon: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z' },
  { label: 'Email', href: 'mailto:joshuasigurdson@gmail.com', icon: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6' },
]

// Section dividers. Each edge leads the eye down into the next section: toward the centred titles for WORK and the footer.
// Bottom curves sit inside the section above, filled with the next section's colour; `top` hangs from the next section in the colour above.
const toRight = 'M100 100H90C58 100 42 0 0 0V100Z'
const toRightWave = 'M100 100H92C70 100 58 40 32 40S8 12 0 0V100Z'
const arch = 'M0 100C20 -33 80 -33 100 100Z'
const toCentre = 'M0 0C20 133 80 133 100 0V100H0Z'
const hangToCentre = 'M0 0H100C80 133 20 133 0 0Z'
function Curve({ d, fill, top = false }: { d: string; fill: string; top?: boolean }) {
  return (
    <svg className={top ? 'curve top' : 'curve'} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path d={d} fill={fill} />
    </svg>
  )
}

// Split-flap board: each letter flips through the alphabet in order and lands on its own letter.
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
let flapped = false // once per visit: coming back from a project page shows the name settled
function flip(el: HTMLElement, flips: number, delay = 65) {
  const final = el.textContent!
  const end = ABC.indexOf(final.toUpperCase())
  if (end < 0 || el.dataset.flipping) return // mid-flip the text is not its own letter
  el.dataset.flipping = 'true'
  let step = flips // flips left before landing
  const show = () => {
    el.dataset.prev = el.textContent!
    el.textContent = step ? ABC[(end - step + 52) % 26] : final
    // the old top half falls over the hinge, uncovering the new letter
    el.animate([{ opacity: 1, transform: 'rotateX(0)' }, { opacity: 1, transform: 'rotateX(-90deg)' }], { duration: 60, easing: 'ease-in', pseudoElement: '::before' })
  }
  const tick = () => { step--; show(); if (step) setTimeout(tick, 65); else delete el.dataset.flipping }
  show() // first card shows at once, so nothing blank flashes when the loader lifts
  setTimeout(tick, delay)
}
function splitFlap(h1: HTMLElement) {
  h1.querySelectorAll<HTMLElement>('.word > span').forEach((el, i) => flip(el, 12 + Math.floor(Math.random() * 10), 120 + i * 70)) // board ripples left to right
}
const flipLetter = (el: HTMLElement) => {
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) flip(el, 8)
}
const flipOnHover = (e: PointerEvent<HTMLElement>) => { if (e.pointerType !== 'touch') flipLetter(e.currentTarget) }
// Touch has no hover: a tap flips the letter and fades it to tangerine and back. A click, so a scroll that starts on the name does nothing.
const flipOnTap = (e: MouseEvent<HTMLElement>) => {
  flipLetter(e.currentTarget)
  e.currentTarget.animate([{}, { color: 'var(--tangerine)', offset: 0.4 }, {}], { duration: 1200, easing: 'ease' })
}

type Props = { morphId: string | null; onOpen: (id: string) => void; onGo: (section: string) => void }

export default function Home({ morphId, onOpen, onGo }: Props) {
  const open = (id: string) => (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return // let new-tab clicks through
    e.preventDefault()
    onOpen(id)
  }
  // Hero button: the cloud turns orange first, then the page moves. Under a mouse it is orange already, so it goes at once.
  const lenis = useLenis()
  const goLit = (section: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const a = e.currentTarget
    if (a.parentElement!.querySelector('.lit')) return // already on its way
    if (matchMedia('(hover: hover)').matches && a.matches(':hover')) return onGo(section)
    a.classList.add('lit')
    lenis?.stop() // hold the page still while the cloud changes; onGo starts it again
    setTimeout(() => { a.classList.remove('lit'); onGo(section) }, 550) // the 0.5s colour fade in index.css, plus a beat
  }
  const name = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (flapped || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.documentElement
    const go = () => { flapped = true; splitFlap(name.current!) }
    if (root.classList.contains('loaded')) return go()
    const mo = new MutationObserver(() => { if (root.classList.contains('loaded')) { mo.disconnect(); go() } })
    mo.observe(root, { attributes: true, attributeFilter: ['class'] })
    return () => mo.disconnect()
  }, [])
  return (
    <>
      <section id="home" className="hero">
        <div className="layer hero-bg">
          <div className="hero-photo" data-speed="-0.35">
            <img src="/hero.webp" alt="" />
            {/* Tears the hero buttons' soft puffs into wispy vapour: noise bends the edges, then thins the body */}
            <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
              <filter id="cloud" x="-20%" y="-30%" width="140%" height="160%" colorInterpolationFilters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency="0.025 0.04" numOctaves="4" seed="7" result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="34" xChannelSelector="R" yChannelSelector="G" result="torn" />
                <feColorMatrix in="noise" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 2.4 0 -0.25" result="thin" />
                <feComposite in="torn" in2="thin" operator="in" />
                <feGaussianBlur stdDeviation="1.2" />
              </filter>
            </svg>
            <nav className="hero-nav" aria-label="Sections" data-flash="off">
              {sections.filter((x) => x.id !== 'home').map((x) => (
                <a key={x.id} href={`/#${x.id}`} onClick={goLit(x.id)}>{x.title}</a>
              ))}
            </nav>
          </div>
        </div>
        <div className="layer center">
          <div className="hero-mid" data-speed="0.15">
            <h1 ref={name} aria-label="Josh Sigurdson">
              {['Josh', 'Sigurdson'].map((word) => (
                <span key={word} className="word" aria-hidden="true">
                  {[...word].map((ch, i) => <span key={i} onPointerEnter={flipOnHover} onClick={flipOnTap}>{ch}</span>)}
                </span>
              ))}
            </h1>
          </div>
        </div>
        <p className="credit">Photo: Josh Sigurdson · Lauterbrunnen, Switzerland, 2022</p>
        <Curve d={toRight} fill="var(--bg)" />
      </section>

      <section id="about" className="frames">
        <h2 data-reveal>About me</h2>
        <div className="about-row">
        <p className="lede" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
          I build the tools that make teams and individuals faster. A Computer Science degree with a minor in Business and Management
          means <span className="highlight">I work where software meets operations</span>: internal apps, automation and the numbers behind them.
        </p>
        <figure data-reveal="clip" style={{ '--i': 2 } as React.CSSProperties}><img data-speed="-0.18" src={img('about', 1200, 1600)} alt="" /></figure>
        </div>
        <Curve d={toRightWave} fill="var(--bg-alt)" />
      </section>

      <section id="experience" className="exp" style={{ '--n': experience.length + 1 } as React.CSSProperties}>
        <div className="exp-run">
          <div className="exp-pin">
          <h2 data-reveal>Experience</h2>
          <div className="exp-scroll" data-lenis-prevent-horizontal>
          {[...experience, education].map((x, i) => <span key={x.role} className="exp-snap" style={{ '--i': i } as React.CSSProperties} />)}
          <ol className="exp-track">
            {[...experience, education].map((x, i) => (
              <li key={x.role} className="exp-card" style={{ '--i': i, background: tones[i % tones.length].bg, color: tones[i % tones.length].fg } as React.CSSProperties}>
                <span className="exp-years">{x.years}</span>
                <figure data-reveal="clip"><img src={img(x.seed, 1600, 900)} alt="" decoding="async" /></figure>
                <div data-flash>
                  <h3 data-reveal>{x.role}</h3>
                  <p className="exp-where" data-reveal style={{ '--i': 1 } as React.CSSProperties}>{x.where}</p>
                  {x.points.length > 0 && <ul data-reveal style={{ '--i': 2 } as React.CSSProperties}>{x.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>}
                </div>
              </li>
            ))}
          </ol>
          </div>
          </div>
        </div>
        <Curve d={arch} fill="var(--bg)" />
      </section>

      <section id="skills" className="stack">
        <div className="stack-rail"><h2 className="stack-title" data-reveal>Skills</h2></div>
        {skills.map((c, i) => (
          <div key={c.title} className="card">
            <div className="card-inner" style={{ background: c.bg, color: c.fg }}>
              <span className="num">0{i + 1}</span>
              <div data-flash><h2 data-reveal>{c.title}</h2><p className="card-text" data-reveal style={{ '--i': 1 } as React.CSSProperties}>{c.text}</p></div>
              <figure data-reveal="clip"><img data-speed="-0.15" src={img(c.seed, 1400, 1000)} alt="" /></figure>
            </div>
          </div>
        ))}
      </section>

      <section id="work" className="layers">
        <Curve d={hangToCentre} fill="var(--bg)" top />
        <div className="giant"><span data-speed="-0.8">WORK</span></div>
        {projects.map((p, i) => (
          <a key={p.id} href={`/project/${p.id}`} onClick={open(p.id)} className={`project-link ${depth[i].cls}`}>
            <img data-speed={depth[i].speed} src={p.hero} alt={p.title}
              style={{ viewTransitionName: morphId === p.id ? 'project-hero' : undefined }} />
            <span className="label" data-speed={depth[i].speed}>{p.title} →</span>
          </a>
        ))}
        <div className="note"><p data-speed="0.1">Side projects. No templates, no builders, just code.</p></div>
        <Curve d={toCentre} fill="var(--bg)" />
      </section>

      <footer id="contact">
        <h2 data-reveal><span className="with">with</span>joshsig</h2>
        <p data-reveal style={{ '--i': 1 } as React.CSSProperties}>Let's build something together.</p>
        <ul className="socials" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
          {links.map((l) => <li key={l.label}><a href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label} title={l.label}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={l.icon} /></svg></a></li>)}
        </ul>
        <ContactForm />
      </footer>
    </>
  )
}
