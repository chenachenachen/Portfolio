import { useState } from "react"
import './styles/projects.css'
import { identity, projects } from './content'
import type { View } from './navigation'

export function Reading({ view }: { view: View }) {
  if (view.section === 'home') return null

  if (view.section === 'about') {
  return (
    <section className="about-content">
      <h2 className="bio">{identity.about}</h2>

      <p className="bio-description">
        {identity.description}
      </p>

      <a className="visual-link" href="/visual-studies/">
        Visual Studies ↗
      </a>

      
    </section>
    )
  }

  if (view.project) {
    const { title, language, tools, summary } = view.project
    return (
      <article className="detail">
        <h2 lang={language}>{title}</h2>
        <p className="tools">{tools}</p>
        <p className="summary">{view.project.detail ?? summary}</p>
        <a className="all-projects" href="#projects">All projects</a>
      </article>
    )
  }

  return <ProjectCatalog />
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
          {label} <span aria-hidden="true">{external ? '↗' : '→'}</span>
        </a>
      ))}
    </div>
  )
}

function ProjectCatalog() {
  const [active, setActive] = useState<string>('reviewflow')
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
