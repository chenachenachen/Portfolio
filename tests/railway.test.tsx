import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from '../src/App'
import { projects, railway } from '../src/content'
import { Reading } from '../src/Reading'
import { readView } from '../src/navigation'

const project = projects.find(({ slug }) => slug === 'railway-system')!

function renderRoute(hash: string) {
  vi.stubGlobal('location', { hash })
  vi.stubGlobal('innerWidth', 1440)
  vi.stubGlobal('innerHeight', 900)
  return renderToStaticMarkup(<App />)
}

afterEach(() => { vi.unstubAllGlobals() })

describe('Railway case study', () => {
  it('keeps the geometric homepage as the default view', () => {
    const home = renderRoute('')
    expect(home).toContain('data-view="home"')
    expect(home).toContain('class="drawing"')
    expect(home).not.toContain(railway.overview)
  })

  it('links to the case study without a placeholder and keeps the concept preview', () => {
    const catalog = renderToStaticMarkup(
      <Reading view={readView('#projects')} active={project.slug} setActive={() => {}} />,
    )
    expect(catalog).toMatch(/href="#projects\/railway-system">View case study\s*<span aria-hidden="true">→/)
    expect(catalog).toMatch(/href="#projects\/abyss-mirror">View Concept\s*<span class="work-hint">In progress/)
  })

  it('renders the full page directly from the catalog URL with a return link at each end', () => {
    const page = renderRoute(project.links[0].url)
    expect(page).not.toContain('class="drawing"')
    expect(page).not.toContain('id="reading"')
    expect(page).toContain(railway.overview)
    expect(page).toContain(project.tools)
    expect(page.match(/href="#projects"/g)).toHaveLength(2)
    expect(page).toContain('href="#home"')
    expect(page).toContain('Back to top')
  })

  it('shows one module at a time and includes all layers and contributions', () => {
    const page = renderRoute(project.links[0].url)
    expect(page.match(/aria-controls="railway-detail"/g)).toHaveLength(6)
    expect(page.match(/aria-pressed="true"/g)).toHaveLength(1)
    expect(page).toContain(railway.modules[0].task)
    expect(page).toContain(railway.modules[0].implementation)
    for (const other of railway.modules.slice(1)) expect(page).not.toContain(other.task)
    for (const layer of railway.layers) expect(page).toContain(layer.name)
    expect(page.match(/data-involved="true"/g)).toHaveLength(3)
    for (const contribution of railway.contributions) expect(page).toContain(contribution.description)
  })
})
