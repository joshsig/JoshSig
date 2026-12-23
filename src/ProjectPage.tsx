import { projects, type Project } from './projects'

type Props = { project: Project; onBack: () => void; onOpen: (id: string) => void }

export default function ProjectPage({ project: p, onBack, onOpen }: Props) {
  const next = projects[(projects.findIndex((x) => x.id === p.id) + 1) % projects.length]
  const [g1, g2, g3, g4, g5, g6] = p.gallery
  // Click: the arrow darts off to the left, then the page goes. 180ms is short enough not to feel like lag.
  const back = (btn: HTMLElement) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return onBack()
    btn.querySelector('svg')!.animate([{ translate: '0' }, { translate: '-140% 0', opacity: 0 }], { duration: 180, easing: 'cubic-bezier(0.5, 0, 0.9, 0.4)', fill: 'forwards' })
    setTimeout(onBack, 180)
  }
  return (
    <article className="project">
      <button className="back" aria-label="Back" onClick={(e) => back(e.currentTarget)}>
        <svg className="back-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path className="back-shaft" d="M5 12H19" /><path className="back-head" d="M11 6L5 12L11 18" />
        </svg>
      </button>

      <header className="p-hero">
        <img src={p.hero} alt={p.title} style={{ viewTransitionName: 'project-hero' }} />
      </header>

      <section className="p-head">
        <h1 data-reveal>{p.title}</h1>
        <dl data-reveal style={{ '--i': 2 } as React.CSSProperties}>
          <div><dt>Stack</dt><dd>{p.stack}</dd></div>
          <div><dt>Code</dt><dd><a href={p.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a></dd></div>
          {p.live && <div><dt>Live</dt><dd><a href={p.live} target="_blank" rel="noopener noreferrer">{p.live.replace(/^https?:\/\/|\/$/g, '')} ↗</a></dd></div>}
        </dl>
        <p className="p-intro" data-reveal style={{ '--i': 1 } as React.CSSProperties}>{p.intro}</p>
      </section>

      <section className="p-pair">
        <figure data-reveal="clip"><img data-speed="-0.15" src={g1} alt="" /></figure>
        <figure className="offset" data-reveal="clip"><img data-speed="-0.15" src={g2} alt="" /></figure>
      </section>

      <figure className="p-wide" data-reveal="clip"><img data-speed="-0.2" src={g3} alt="" /></figure>

      <section className="p-pair single">
        <figure data-reveal="clip"><img data-speed="-0.15" src={g4} alt="" /></figure>
        <p data-reveal>{p.intro}</p>
      </section>

      {g5 && g6 && (
        <section className="p-pair">
          <figure className="offset" data-reveal="clip"><img data-speed="-0.15" src={g5} alt="" /></figure>
          <figure data-reveal="clip"><img data-speed="-0.15" src={g6} alt="" /></figure>
        </section>
      )}

      <a data-reveal className="p-next" href={`/project/${next.id}`} onClick={(e) => { e.preventDefault(); onOpen(next.id) }}>
        <span>Next project</span>
        <strong>
          {next.title} →
          {/* Same text in tangerine, revealed left to right by a wavy mask */}
          <span className="liquid" aria-hidden="true">{next.title} →</span>
        </strong>
      </a>
    </article>
  )
}
