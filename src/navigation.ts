import { projects } from './content'

export type Section = 'projects' | 'about'
type Project = (typeof projects)[number]
export type View =
  | { section: 'home' }
  | { section: 'about'; studies?: boolean }
  | { section: 'projects'; project?: Project }

// Hashes also work when the portable HTML is opened from the file system.
export function readView(hash: string): View {
  if (hash === '#about/visual-studies') return { section: 'about', studies: true }
  if (hash === '#about') return { section: 'about' }
  if (hash === '#projects') return { section: 'projects' }
  const project = projects.find(({ slug }) => hash === '#projects/' + slug)
  return project ? { section: 'projects', project } : { section: 'home' }
}

export function linkFor(view: View, tab: Section) {
  if (view.section === 'about' && view.studies && tab === 'about') return '#about'
  if (view.section === 'projects' && view.project && tab === 'projects') return '#projects'
  return view.section === tab ? '#home' : '#' + tab
}

export function goBack(view: View) {
  if (view.section === 'about' && view.studies) return '#about'
  if (view.section === 'projects' && view.project) return '#projects'
  return '#home'
}
