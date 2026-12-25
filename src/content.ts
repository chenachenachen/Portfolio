export const identity = {
  name: 'Jingxian Chen',
  role: 'Software Engineer',
  about: 'Clarity in complexity.\nSimplicity in use.',
  description: 'I build software from concept to delivery, turning complex requirements into clear workflows and integrating the systems behind them. My background in design helps me shape how people understand and interact with the product I build.',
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
    summary: 'A review workspace that helps users compare conflicting requirements, trace decisions to their sources and manage revisions.',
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
    summary: 'A custom web application that translates railway professionals’ requirements into workflows for searching records, managing documents and tracking tasks.',
    tools: 'Java · JSP · JavaScript · CSS · MySQL',
    links: [
      { label: 'View case study', url: '#projects/railway-system', external: false },
    ],
  },
  {
    slug: 'flight-simulator-hud',
    title: 'Flight Simulator HUD',
    language: 'en',
    summary: 'A real-time visualization system that integrates two flight simulation environments to help pilots identify traffic and anticipate potential conflicts.',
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

export const railway = {
  overview: 'European rail market research drew on scattered vehicle records, technical papers and industry bulletins. Our team built a shared application to collect, organize and search those sources.',
  role: 'Full-stack developer',
  period: '2022–2024',
  team: '3 people',
  modules: [
    {
      title: 'Data entry & review',
      task: 'Contributors can add a single vehicle through a form, upload a CSV for multiple records or propose changes to an existing entry.',
      implementation: 'User submissions go to an administrator for review. Approval applies the changes. Rejection leaves existing records intact. Administrators can also edit records directly.',
    },
    {
      title: 'Search & retrieval',
      task: 'Researchers can search across categories by keyword or narrow a vehicle search by combining fields such as manufacturer, type and series.',
      implementation: 'Java request handlers pass the selected criteria to the search service. JSP pages display matches by category and link each result to its full record.',
    },
    {
      title: 'Industry news',
      task: 'Editors can add an individual article or prepare several items from an industry bulletin. They can check the titles, text and categories before submission.',
      implementation: 'A preview presents the articles together for review. Editors can submit the batch in one step. Readers can browse the news list and open individual articles.',
    },
    {
      title: 'Technical literature',
      task: 'Researchers can add technical publications to a shared archive, browse existing entries and open a paper to read it in the application.',
      implementation: 'Each entry has a detail page with a document viewer. Related reading links let researchers move from the current paper to other publications in the archive.',
    },
    {
      title: 'Task management',
      task: 'Administrators can publish tasks for the team. Members can check new assignments on the homepage or browse the full task list.',
      implementation: 'Each task opens on a dedicated page. The page groups the task description and replies so team members can follow the discussion and add a response.',
    },
    {
      title: 'Users & permissions',
      task: 'Users can register, activate an account and reset a password. Administrators can review access requests, change permissions and block accounts.',
      implementation: 'The application checks permissions before allowing restricted actions. For example, a contributor can submit a proposed edit, while an administrator can decide whether to apply it.',
    },
  ],
  layers: [
    { name: 'JSP / JavaScript / CSS', purpose: 'Display forms and results', involved: true },
    { name: 'Java request handlers', purpose: 'Read submitted fields', involved: true },
    { name: 'Business logic', purpose: 'Apply review rules', involved: true },
    { name: 'Data access', purpose: 'Read and update records', involved: false },
    { name: 'MySQL', purpose: 'Store railway data', involved: false },
  ],
  scope: 'My work covered the three layers in blue. A teammate handled data access and database design.',
  contributions: [
    {
      title: 'Requirements & Product Design',
      description: 'Worked directly with client engineers and researchers to clarify requirements, propose implementation options and translate feedback from live demonstrations into functional improvements.',
    },
    {
      title: 'Full-Stack Development',
      description: 'Designed and implemented user interfaces and Java server-side logic across multiple modules, including multi-criteria search, data entry, CSV imports and approval workflows.',
    },
    {
      title: 'Integration & Collaboration',
      description: 'Coordinated feature development with another developer, integrated independently implemented modules and worked with the database developer to identify additional data requirements.',
    },
  ],
} as const
