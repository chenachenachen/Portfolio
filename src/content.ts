export const identity = {
  name: 'Jingxian Chen',
  role: 'Software Engineer',
  about: 'Clarity in complexity.\nSimplicity in use.',
  description: 'I build software products from concept to delivery, translating complex requirements into practical solutions, integrating systems and bringing them into production. A background in design informs how I shape the user experience.',
  inspiration: 'Inspired by Wassily Kandinsky’s Point and Line to Plane.',
}

// Use public URLs only. Empty strings hide the corresponding links.
export const urls = {
  email: 'mailto:gilbertnyan@gmail.com',
  github: 'https://github.com/chenachenachen',
  reviewFlowDemo: 'https://reviewflow-demo-five.vercel.app/',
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
    summary: 'Review requirements against their original sources, resolve conflicts and track which version is in effect.',
    tools: 'TypeScript · React · Node.js · PostgreSQL',
    links: [
      { label: 'Live Demo', url: urls.reviewFlowDemo, external: true },
      { label: 'GitHub', url: urls.reviewFlowGitHub, external: true },
    ],
  },
  {
    slug: 'railway-system',
    title: 'Railway Web Application',
    language: 'en',
    summary: 'A custom web application for searching railway records and reviewing the results. I worked on both the frontend and backend.',
    tools: 'JSP · JavaScript · CSS · MySQL',
    detail: 'I was responsible for most of the frontend design and implementation, including the user flows, interface layout and interaction logic. I also contributed substantially to backend development, frontend–backend integration and database connectivity.',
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
    summary: 'A looping video installation concept for a quantitative trading firm’s lobby, part of a larger commercial proposal.',
    tools: 'Concept development · Generative visualization',
    detail: 'I developed Abyss Mirror as the visual component of a commercial proposal that could be submitted as part of a bid. The design calls for a continuous loop in which scattered particles gradually reveal mathematical patterns, then disperse again. The idea draws on the firm’s work of finding structure in seemingly random data.',
    links: [
      { label: 'View Concept', url: '#projects/abyss-mirror', external: false },
    ],
  },
]
