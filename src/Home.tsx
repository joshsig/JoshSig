import type { MouseEvent } from 'react'
import { img, projects } from './projects'

// No employer names on purpose: roles and the work handled only.
const experience = [
  { years: '2026 – Now', role: 'Innovation & Technology Lead', where: 'Multi-office design firm',
    points: [
      'Own the technology roadmap: evaluate, recommend and roll out tools across three offices.',
      'Design and build in-house software: dashboards, reporting, portals and document automation.',
      'Put AI to work on proposals, meeting summaries, reports and repetitive admin.',
      'Integrate the firm’s platforms, and lead software rollouts, staff training and support.',
    ] },
  { years: '2025 – 2026', role: 'Software Developer & Financial Analyst', where: 'Real estate investment group',
    points: [
      'Led in-house web application development for cross-functional teams.',
      'Set the design language and brand; shipped the website, project management system, CMS and internal tools at zero platform cost.',
      'Built financial models, underwriting and investment analyses for multi-family residential and commercial developments.',
      'Ran insurance for a multi-province property portfolio, saving into six figures within a year.',
    ] },
  { years: '2023 – 2025', role: 'Technical Assistant', where: 'University research lab',
    points: [
      'Wrote Python tools that turn raw participant data into structured research data.',
      'Deployed a study web app (JavaScript, lab.js, Firebase, GitHub Pages) with real-time data collection.',
    ] },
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
const links = [
  { label: 'GitHub', href: 'https://github.com/joshsig' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/joshua-sigurdson' },
  { label: 'Email', href: 'mailto:joshuasigurdson@gmail.com' },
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

type Props = { morphId: string | null; onOpen: (id: string) => void }

export default function Home({ morphId, onOpen }: Props) {
  const open = (id: string) => (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return // let new-tab clicks through
    e.preventDefault()
    onOpen(id)
  }
  return (
    <>
      <section id="home" className="hero">
        <div className="layer hero-bg"><img data-speed="-0.35" src="/hero.webp" alt="" /></div>
        <div className="layer center">
          <h1 data-speed="0.15" aria-label="Josh Sigurdson">
            {['Josh', 'Sigurdson'].map((word, w) => (
              <span key={word} className="word" aria-hidden="true">
                {[...word].map((ch, i) => <span key={i} style={{ '--i': w * 4 + i } as React.CSSProperties}>{ch}</span>)}
              </span>
            ))}
          </h1>
        </div>
        <div className="layer bottom"><p data-speed="0.5">Software · Automation · Finance</p></div>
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

      <section id="experience" className="exp">
        <h2 data-reveal>Experience</h2>
        <ol>
          {experience.map((x) => (
            <li key={x.role} data-reveal data-flash="off">
              <span className="exp-years">{x.years}</span>
              <div data-flash>
                <h3>{x.role}</h3>
                <p className="exp-where">{x.where}</p>
                <ul>{x.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              </div>
            </li>
          ))}
          <li data-reveal data-flash="off">
            <span className="exp-years">2019 – 2025</span>
            <div data-flash>
              <h3>B.Sc. Computer Science</h3>
              <p className="exp-where">University of Manitoba · Minor in Business and Management</p>
            </div>
          </li>
        </ol>
        <Curve d={arch} fill="var(--bg)" />
      </section>

      <section id="skills" className="stack">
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
        <div className="giant"><span data-speed="-0.6">WORK</span></div>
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
          {links.map((l) => <li key={l.label}><a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a></li>)}
        </ul>
      </footer>
    </>
  )
}
