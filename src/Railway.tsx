import { identity, railway, type Project } from './content'
import { useCaseStudyHeading, useRailwayModules } from './interactions'
import './styles/railway.css'

export function Railway({ project }: { project: Project }) {
  const { heading, backToTop } = useCaseStudyHeading()

  return (
    <main className="stage railway">
      <article lang={project.language}>
        <header className="railway-header">
          <a href="#home">{identity.name} <span>{identity.role}</span></a>
          <AllProjects />
        </header>

        <div className="railway-hero">
          <div className="railway-intro">
            <p className="railway-kicker">01 <span>Project overview</span></p>
            <h1 ref={heading} tabIndex={-1}>{project.title.replace(' ', '\n')}</h1>
            <p>{railway.overview}</p>
          </div>
          <TrainDrawing />
        </div>
        <dl className="railway-meta">
          <div><dt>Role</dt><dd>{railway.role}</dd></div>
          <div><dt>Period</dt><dd>{railway.period}</dd></div>
          <div><dt>Team</dt><dd>{railway.team}</dd></div>
          <div><dt>Technology</dt><dd>{project.tools}</dd></div>
        </dl>

        <section>
          <h2><span>02</span> Inside the platform</h2>
          <PlatformModules />
        </section>
        <section>
          <h2><span>03</span> System architecture</h2>
          <ArchitectureMap />
        </section>
        <section>
          <h2><span>04</span> My contribution</h2>
          <ol className="railway-contributions">
            {railway.contributions.map(({ title, description }, index) => (
              <li key={title}>
                <small>{String(index + 1).padStart(2, '0')}</small>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </section>

        <footer>
          <AllProjects />
          <button type="button" onClick={backToTop}>Back to top ↑</button>
        </footer>
      </article>
    </main>
  )
}

function AllProjects() {
  return (
    <a href="#projects">
      <svg width="23" height="16" viewBox="0 0 23 16" aria-hidden="true">
        <path d="M22 8H2M9 1L2 8L9 15" />
      </svg>
      All projects
    </a>
  )
}

function PlatformModules() {
  const { selected, moduleEvents } = useRailwayModules()
  const { title, task, implementation } = railway.modules[selected]

  return (
    <div className="railway-modules">
      <div role="group" aria-label="Platform modules">
        {railway.modules.map(({ title }, index) => (
          <button key={title} type="button" aria-pressed={index === selected}
            aria-controls="railway-detail" {...moduleEvents(index)}>
            <small aria-hidden="true">{String(index + 1).padStart(2, '0')}</small>
            {title}
          </button>
        ))}
      </div>
      <div id="railway-detail" role="region" aria-label={title} aria-live="polite" aria-atomic="true">
        <small>What users can do</small>
        <p>{task}</p>
        <small>How it works</small>
        <p>{implementation}</p>
      </div>
    </div>
  )
}

function ArchitectureMap() {
  return (
    <figure className="railway-map">
      <ol>
        {railway.layers.map(({ name, purpose, involved }) => (
          <li key={name} data-involved={involved}>
            <strong>{name}</strong>
            {purpose}
          </li>
        ))}
      </ol>
      <svg viewBox="0 0 1000 260" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-120 150H290L415 90H550M-120 157H292L417 97H550" />
        <path d="M550 90H590L715 150H1120M550 97H588L713 157H1120" />
      </svg>
      <figcaption>{railway.scope}</figcaption>
    </figure>
  )
}

function TrainDrawing() {
  return (
    <svg className="railway-train" viewBox="0 0 920 376" aria-hidden="true">
      <path className="train-rails" d="M-88 302H1470M-28 310H1470" />
      <g className="train-body">
        {[223, 311, 795, 883, 1180, 1268].map(x => <circle key={x} cx={x} cy="278" r="24" />)}
        <path d="M183 258H351V277H183ZM755 258H923V277H755ZM1140 258H1308V277H1140Z" />
        <path d="M93 254H180L164 277L91 287L105 268Z" />
        <path d="M130 263H175L168 270H130ZM362 251H731V276H362Z" />
        <path className="train-outline" d="M68 244C64 233 76 212 104 184L159 134Q183 111 223 108H1320Q1332 108 1332 120V259H159Q125 259 87 251Z" />
        <path className="train-windscreen" d="M102 187L162 133Q180 119 197 116L158 177Q151 188 130 188Z" />
        <path className="train-cab" d="M190 149Q195 139 208 139H263V181H174Z" />
        <path className="train-stripe" d="M75 223Q103 197 166 197H1331V204H170Q108 204 75 225Z" />
        <path d="M100 217L131 211L116 222H96ZM81 238L91 228H132L109 245H84Z" />
        <path d="M278 129H318V249H278Z M285 139H311V183H285Z M284 206H292M282 254H315" />
        {[351, 434, 632, 715, 798, 881, 964, 1047, 1130].map(x => (
          <rect key={x} x={x} y="137" width="72" height="46" rx="6" />
        ))}
        {[532, 1222].map(x => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path d="M0 258V137Q0 130 8 130H67Q74 130 74 137V258Z" />
            <rect x="7" y="139" width="23" height="56" rx="4" />
            <rect x="44" y="139" width="23" height="56" rx="4" />
          </g>
        ))}
      </g>
    </svg>
  )
}
