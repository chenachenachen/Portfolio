import './styles/projects.css'
import './styles/preview.css'
import { identity, projects, urls } from './content'
import type { View } from './navigation'

type Selection = { active: string; setActive: (slug: string) => void }

export function Reading({ view, active, setActive }: { view: View } & Selection) {
  if (view.section === 'home') return null

  if (view.section === 'about' && view.studies) {
    return (
      <article className="work-preview">
        <p className="work-status">Collection in progress</p>
        <h2>Visual Studies</h2>
        <p>I used Figma to explore visual identity concepts for a café. Trying different combinations of type and spacing helped me understand how small design choices shape the character of a brand.</p>
        <a href="#about">Back to About</a>
      </article>
    )
  }

  if (view.section === 'about') {
  return (
    <section className="about-content">
      <h2 className="bio">{identity.about}</h2>

      <p className="bio-description">
        {identity.description}
      </p>

      <div className="about-meta">
        <span>M.Sc. Computer Science · TU Darmstadt</span>
        <span>Germany</span>
      </div>
      <div className="about-links">
        <a href={urls.email}>Email</a>
        <a href={urls.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="#about/visual-studies">Visual Studies <span className="work-hint">In progress</span></a>
      </div>
    </section>
    )
  }

  if (view.project) {
    const { title, language, tools, summary, slug } = view.project
    const status = slug === 'railway-system' ? 'Case study in progress'
      : slug === 'abyss-mirror' ? 'Concept preview in progress' : null
    return (
      <article className="work-preview">
        {status && <p className="work-status">{status}</p>}
        <h2 lang={language}>{title}</h2>
        <small>{tools}</small>
        <p className="summary">{view.project.detail ?? summary}</p>
        <a className="all-projects" href="#projects">All projects</a>
      </article>
    )
  }

  return <ProjectCatalog active={active} setActive={setActive} />
}

type Destination = { label: string; url: string; external: boolean }

function ProjectLinks({ links = [] }: { links?: readonly Destination[] }) {
  const available = links.filter(({ url }) =>
    url.trim() && url !== '#' && !/YOUR_USERNAME|your-reviewflow\.vercel\.app/i.test(url)
  )
  if (!available.length) return null
  return (
    <div className="project-links">
      {available.map(({ label, url, external }) => (
        <a key={url} href={url}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}>
          {label} {['#projects/railway-system', '#projects/abyss-mirror'].includes(url) && <span className="work-hint">In progress</span>} <span aria-hidden="true">{external ? '↗' : '→'}</span>
        </a>
      ))}
    </div>
  )
}

function ProjectCatalog({ active, setActive }: Selection) {
  return (
    <ol style={{ gridTemplateRows: "repeat(" + projects.length + ", auto)" }} className="project-catalog" aria-label="Software projects">
      {projects.map(({ slug, title, language, summary, tools, links }, index) => {
        const selected = active === slug
        return (
          <li key={slug} data-active={selected}>
            <button type="button" className="catalog-link"
              id={'title-' + slug} aria-expanded={selected}
              aria-controls={'note-' + slug}
              style={{ gridRow: index + 1 }}
              onPointerEnter={event => {
                if (event.pointerType === 'mouse' && window.matchMedia('(min-width: 900px) and (hover: hover)').matches) {
                  setActive(slug)
                }
              }}
              onClick={() => setActive(slug)}
              onFocus={event => {
                if (event.currentTarget.matches(':focus-visible')) setActive(slug)
              }}>
              <span className="number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <span className="catalog-title" lang={language}>{title}</span>
            </button>
            <div className="project-note" id={'note-' + slug}
              role="region" aria-labelledby={'title-' + slug} aria-hidden={!selected}>
              <p>{summary}</p>
              <small>{tools}</small>
              <ProjectLinks links={links} />
            </div>
          </li>
        )
      })}
    </ol>
  )
}
