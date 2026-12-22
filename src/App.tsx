import { useState } from 'react'
import './styles/expanded.css'
import { identity } from './content'
import Drawing, { compose } from './Drawing'
import { useInteractions } from './interactions'
import { linkFor } from './navigation'
import { Reading } from './Reading'

export default function App() {
  const { stage, signature, panel, size, hash, view, expanded, open, wave, visible, signatureEvents } = useInteractions()
  const [active, setActive] = useState(view.section === 'projects' ? view.project?.slug ?? 'reviewflow' : 'reviewflow')
  const catalog = view.section === 'projects' && !view.project
  const layout = compose(size, open, wave)
  const { name, projects, about } = layout

  return (
    <main ref={stage} className="stage" data-view={view.section} data-wave={wave > 0}>
      <Drawing layout={layout} open={open} catalog={catalog} />
      <h1>
        <a href="#home" ref={signature} className="signature" style={name}
          aria-label={identity.name + ', ' + identity.role}
          {...signatureEvents}
        >
          <span className="signature-text">
            <span className="person">{identity.name}</span>
            <span className="occupation">{identity.role}</span>
          </span>
        </a>
      </h1>
      <nav aria-label="Portfolio">
        <a href={linkFor(view, 'projects')} className="nav-item projects"
          aria-controls="reading" aria-expanded={view.section === 'projects'}
          style={{ left: projects.left, top: projects.top }}>Projects</a>
        <a href={linkFor(view, 'about')} className="nav-item about"
          aria-controls="reading" aria-expanded={view.section === 'about'}
          style={{ left: about.left, top: about.top }}>About</a>
      </nav>
      <div id="reading" ref={panel} tabIndex={-1} aria-live="polite" aria-atomic="true"
        aria-label={view.section === 'about' ? 'About' : 'Projects'}
        role="region" hidden={!expanded} data-visible={visible}>
        <div key={hash} className="sheet"><Reading view={view} active={active} setActive={setActive} /></div>
      </div>
      {view.section === 'about' && !view.studies && visible && (
        <p className="site-credit">{identity.inspiration}</p>
      )}
    </main>
  )
}
