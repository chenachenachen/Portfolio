import { expect, it } from 'vitest'
import { readView, goBack, linkFor } from '../src/navigation'
import { projects } from '../src/content'

it('opens Visual Studies directly and returns to About', () => {
  const view = readView('#about/visual-studies')
  expect(view).toEqual({section:'about', studies:true})
  expect(goBack(view)).toBe('#about')
  expect(linkFor(view, 'about')).toBe('#about')
  expect(linkFor(view, 'projects')).toBe('#projects')
})
it.each(['railway-system', 'abyss-mirror'])('returns from %s to the catalog', slug => {
  const project = projects.find(p => p.slug === slug)!
  const view = readView(project.links[0].url)
  expect(view).toEqual({section:'projects', project})
  expect(goBack(view)).toBe('#projects')
})
