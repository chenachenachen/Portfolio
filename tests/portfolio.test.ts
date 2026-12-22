import { describe, expect, it } from 'vitest'
import { projects } from '../src/content'
import { compose } from '../src/Drawing'
import { smoothStep } from '../src/interactions'
import { goBack, linkFor, readView } from '../src/navigation'

describe('Navigation', () => {
  it.each(['projects', 'about'] as const)('opens and closes %s', (section) => {
    const next = readView(linkFor(readView(''), section))
    expect(next.section).toBe(section)
    expect(linkFor(next, section)).toBe('#home')
    expect(goBack(next)).toBe('#home')
  })

  it('switches sections without routing through the landing page', () => {
    expect(linkFor(readView('#about'), 'projects')).toBe('#projects')
    expect(linkFor(readView('#projects'), 'about')).toBe('#about')
  })

  it.each(projects)('supports a direct link to $title, then list, then home', (project) => {
    const detail = readView('#projects/' + project.slug)
    expect(detail).toEqual({ section: 'projects', project })
    expect(linkFor(detail, 'projects')).toBe('#projects')
    expect(goBack(detail)).toBe('#projects')
    expect(goBack(readView(goBack(detail)))).toBe('#home')
    expect(linkFor(detail, 'about')).toBe('#about')
  })

  it('handles a stale project URL', () => {
    expect(readView('#projects/missing')).toEqual({ section: 'home' })
  })
})

describe('Drawing and motion', () => {
  const size = { width: 1774, height: 886, signature: 292 }
  it('preserves the approved line endpoints and diagonal through the center', () => {
    const home = compose(size, 0, 0)
    expect(home.diagonal(436.55)).toBeCloseTo(545.1)
    expect(home.diagonal(1636.4)).toBeCloseTo(44.5)
    expect(home.blue).toEqual({"left": 83.3, "right": 646})
    expect(home.about.points[0]).toEqual([1482, 683.2])
    expect(home.projects.points[2]).toEqual([843.8, 705.2])
  })
  it('extends the signature to both edges without moving the navigation', () => {
    const home = compose(size, 0, 0)
    const hover = compose(size, 0, 1)
    expect(hover.blue).toEqual({ left: 0, right: size.width })
    expect(hover.projects).toEqual(home.projects)
    expect(hover.about).toEqual(home.about)
  })
  it('has a bounded easing curve', () => {
    expect([-0.5, 0, 0.5, 1, 1.5].map(smoothStep)).toEqual([0, 0, 0.5, 1, 1])
  })
  it.each([
    [320, 568, 185], [375, 667, 204], [390, 844, 204], [430, 932, 204],
    [768, 1024, 225], [844, 390, 231], [1024, 768, 252], [1440, 900, 285],
    [1920, 1080, 285], [2560, 1080, 285],
  ])('keeps both links attached to the drawing at %d × %d', (width, height, signature) => {
    const screen = { width, height, signature }
    for (const stage of [0, 0.25, 0.5, 0.75, 1]) {
      const c = compose(screen, stage, 0)
      expect(c.projects.left).toBeGreaterThan(c.projects.points[2][0])
      expect(c.projects.top).toBeCloseTo(c.projects.points[2][1])
      expect(c.about.left).toBeCloseTo(c.about.points[0][0])
      expect(c.about.top).toBeGreaterThan(c.about.points[0][1])
      expect(c.about.left + 30).toBeLessThan(width)
      expect(c.name.left + signature).toBeLessThan(width)
      expect(c.name.top).toBeGreaterThan(22)
      expect(c.arc).not.toContain('NaN')
    }
    const a = compose(screen, 0, 0)
    const b = compose(screen, 1, 0)
    const labelRight = a.about.left + 23
    const radius = 1150.0937613
    const arcAtLabel = 360.55 + radius - Math.sqrt(radius ** 2 - (labelRight / a.scale - 967.1) ** 2)
    expect(a.about.top - a.y(arcAtLabel)).toBeGreaterThan(15)
    expect(b.projects.left).toBeLessThan(a.projects.left)
    expect(b.projects.top).toBeGreaterThan(a.projects.top)
    expect(b.about.top).toBeLessThan(a.about.top)
    expect(b.projects.points[0][1]).toBe(b.projects.points[2][1])
    expect(b.projects.top + 22).toBeLessThan(height)
  })
})
