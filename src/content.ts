export const identity = {
  name: 'Jingxian Chen',
  role: 'Software Engineer',
  about: 'Clarity in complexity.\nSimplicity in use.',
  description: 'I build software products from concept to delivery, translating complex requirements into practical solutions, integrating systems and bringing them into production. A background in design informs how I shape the user experience.',
  inspiration: 'Inspired by Wassily Kandinsky’s Point and Line to Plane.',
}

// Use public URLs only. Empty strings hide the corresponding links.
export const urls = {
  reviewFlowDemo: 'https://reviewflow-h5gp.onrender.com',
  reviewFlowGitHub: 'https://github.com/chenachenachen/ReviewFlow',
  flightGitHub: 'https://github.com/chenachenachen/xplane-bluesky-qt-overlay',
}

export type Project = {
  slug: string
  title: string
  language: 'en' | 'zh-CN'
  tools: string
  summary: string
  detail?: string
  links: { label: string; url: string; external: boolean }[]
}

export const projects: readonly Project[] = [
  {
    slug: 'reviewflow',
    title: 'ReviewFlow',
    language: 'en',
    summary: 'Requirements review platform for comparing revisions, managing approval workflows and tracking decision history.',
    tools: 'TypeScript, React, Vite',
    links: [
      { label: 'Live Demo', url: urls.reviewFlowDemo, external: true },
      { label: 'GitHub', url: urls.reviewFlowGitHub, external: true },
    ],
  },
  {
    slug: 'railway-system',
    title: 'Railway Web Application',
    language: 'en',
    summary: 'Custom web application for searching and reviewing railway records stored in a database.',
    tools: 'Web development · Data retrieval · Database integration',
    detail: 'The interface connected a search request to the underlying records. My work focused on how users entered a query and how the application presented the results. Client data and source code are omitted from this overview.',
    links: [
      { label: 'Project Overview', url: '#projects/railway-system', external: false },
    ],
  },
  {
    slug: 'flight-simulator-hud',
    title: 'Flight Simulator HUD',
    language: 'en',
    summary: 'Real-time head-up display showing nearby aircraft, projected flight paths and potential conflicts in X-Plane.',
    tools: 'C++, Qt, Python, UDP',
    links: [
      { label: 'View on GitHub', url: urls.flightGitHub, external: true },
    ],
  },
  {
    slug: 'abyss-mirror',
    title: 'Abyss Mirror',
    language: 'en',
    summary: 'Visual concept for a commercial installation in which scattered particles gradually form mathematical patterns.',
    tools: 'Concept development · Generative visualization',
    detail: 'The original proposal was a looping visual for a lobby. As particles fall into place, equations emerge from their motion. For a separate interactive prototype, I plan to explore how viewers could influence that transition in real time.',
    links: [
      { label: 'View Concept', url: '#projects/abyss-mirror', external: false },
    ],
  },
]
