import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { identity, projects } from './content'
import type { DOMAttributes } from 'react'
import { goBack, readView } from './navigation'


type Timing = { forward: number; reverse: number; pause?: number }

export const reveal = { forward: 485, reverse: 440, pause: 105 }
export const extension = { forward: 590, reverse: 330 }

export function smoothStep(t: number) {
  const x = Math.min(1, Math.max(0, t))
  return x * x * (3 - 2 * x)
}

// Always continue from the last rendered frame, including a mid-flight reversal.
export function useProgress(on: boolean, { forward, reverse, pause = 0 }: Timing) {
  const [value, setValue] = useState(Number(on))
  const current = useRef(value)

  useLayoutEffect(() => {
    const start = current.current
    const end = Number(on)
    if (start === end) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = (v: number) => {
      current.current = v
      setValue(v)
    }
    if (preference.matches) {
      update(end)
      return
    }

    const begin = performance.now() + (on && start === 0 ? pause : 0)
    const duration = Math.max(90, (on ? forward : reverse) * Math.abs(end - start))
    let frame: number
    const tick = (now: number) => {
      const t = (now - begin) / duration
      if (t >= 1 || preference.matches) {
        update(end)
        return
      }
      if (t > 0) update(start + (end - start) * smoothStep(t))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [on, forward, reverse, pause])

  return value
}

// Name hover, touch, keyboard navigation, view transitions, and focus restoration
export function useInteractions() {
  const stage = useRef<HTMLElement>(null)
  const signature = useRef<HTMLAnchorElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ width: innerWidth, height: innerHeight, signature: 0 })
  const [hash, setHash] = useState(location.hash)
  const [hovering, setHovering] = useState(false)
  const [focusing, setFocusing] = useState(false)
  const [tapping, setTapping] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const lastHash = useRef(hash)
  const view = readView(hash)
  const project = view.section === 'projects' ? view.project : undefined
  const [active, setActive] = useState(project?.slug ?? projects[0].slug)
  const expanded = view.section !== 'home'
  const open = useProgress(expanded, reveal)
  const wave = useProgress(hovering || tapping || focusing, extension)

  useLayoutEffect(() => {
    // Full-page projects unmount the drawing and its signature.
    const page = stage.current
    const name = signature.current
    if (!page || !name) return
    const measure = () => setSize({
      width: page.clientWidth,
      height: page.clientHeight,
      signature: name.offsetWidth,
    })
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(page)
    observer.observe(name)
    return () => observer.disconnect()
  }, [project])

  useEffect(() => {
    const change = () => {
      const next = readView(location.hash)
      if (next.section === 'projects' && next.project) setActive(next.project.slug)
      setHash(location.hash)
    }
    const key = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      const current = readView(location.hash)
      if (current.section !== 'home') location.hash = goBack(current)
      setTapping(false)
    }
    window.addEventListener('hashchange', change)
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('hashchange', change)
      window.removeEventListener('keydown', key)
      window.clearTimeout(timer.current)
    }
  }, [])

  useLayoutEffect(() => {
    const current = readView(hash)
    const previous = readView(lastHash.current)
    lastHash.current = hash
    const title = current.section === 'projects'
      ? current.project?.title ?? 'Projects'
      : current.section === 'about' ? (current.studies ? 'Visual Studies' : 'About') : identity.role
    document.title = identity.name + ' — ' + title
    if (current.section === 'home') {
      if (previous.section !== 'home') {
        stage.current?.querySelector<HTMLElement>('.' + previous.section)?.focus({ preventScroll: true })
      }
    } else if (current.section === 'about' && !current.studies && previous.section === 'about' && previous.studies) {
      panel.current?.querySelector<HTMLAnchorElement>('a[href="#about/visual-studies"]')?.focus()
    } else if (current.section === 'projects' && !current.project &&
               previous.section === 'projects' && previous.project) {
      const link = panel.current?.querySelector<HTMLAnchorElement>('a[href="#projects/' + previous.project.slug + '"]')
      link?.focus({ preventScroll: true })
      link?.scrollIntoView({ block: 'nearest' })
    } else if (previous.section !== 'home' || hash) {
      panel.current?.focus({ preventScroll: true })
    }
  }, [hash])

  const visible = expanded && open >= 0.56
  const signatureEvents: DOMAttributes<HTMLAnchorElement> = {
    onPointerEnter: e => { if (e.pointerType !== 'touch') setHovering(true) },
    onPointerLeave: () => setHovering(false),
    onPointerDown: e => {
      if (e.pointerType !== 'touch') return
      setTapping(true)
      clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setTapping(false), 1880)
    },
    onFocus: e => setFocusing(e.currentTarget.matches(':focus-visible')),
    onBlur: () => setFocusing(false),
  }
  return { stage, signature, panel, size, hash, view, active, setActive,
    expanded, open, wave, visible, signatureEvents }
}

export function useRailwayModules() {
  const [selected, setSelected] = useState(0)
  const moduleEvents = (index: number): DOMAttributes<HTMLButtonElement> => ({
    onPointerEnter: event => {
      if (event.pointerType === 'mouse') setSelected(index)
    },
    onClick: () => setSelected(index),
  })
  return { selected, moduleEvents }
}

export function useCaseStudyHeading() {
  const heading = useRef<HTMLHeadingElement>(null)
  const backToTop = () => {
    window.scrollTo(0, 0)
    heading.current?.focus({ preventScroll: true })
  }
  useLayoutEffect(() => {
    backToTop()
    return () => window.scrollTo(0, 0)
  }, [])
  return { heading, backToTop }
}
