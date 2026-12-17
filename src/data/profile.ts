/**
 * Profile — the single source of truth for identity, links and headline copy.
 * Counts shown on the site (publications, patents, years) are derived from the
 * other data files, never typed by hand. See src/data/stats.ts.
 */
export const profile = {
  name: 'Anwesh Kabiraj',
  firstName: 'Anwesh',
  lastName: 'Kabiraj',
  initials: 'AK',
  /** Drop a square-ish photo at public/portrait.jpg and it replaces the monogram. */
  portrait: '/portrait.jpg',
  /** Full-height crop for the phone cover on Home; only phones download it. */
  portraitTall: '/portrait-tall.jpg',
  headlineTop: 'Applied AI',
  /** Home's second headline line cycles through these; the first is also the static fallback. */
  headlineRoles: ['Researcher', 'Architect', 'Engineer'],
  /** Plain title for the tab, meta tags and screen readers. Keep in step with headlineRoles. */
  title: 'Applied AI Researcher, Architect & Engineer',
  /** Shown under the name on the profile card and in the venture band on Home; the hero stays employer-neutral. */
  founder: {
    role: 'Co-founder',
    org: 'GentracLabs',
    since: 'Jun 2026',
    pitch: 'Turning an ordinary phone camera into a clinical colour instrument, from the reference card to the apps in the field.',
    site: 'https://gentraclabs.com',
    to: '/gentraclabs',
  },
  tagline: 'Building explainable AI for clinical imaging and production LLM systems.',
  intro:
    'Applied researcher and engineer translating novel architectures from papers into systems that actually ship. I work on medical image analysis, physics-guided vision and production LLM systems, and I care about AI that is explainable, efficient and useful, not just benchmark-optimised.',
  location: 'Vile Parle East, Mumbai, India',
  email: 'anweshkabiraj@icloud.com',
  phone: '+91 89670 87246',
  status: 'Open to research collaborations',
  /** Year AI work started — drives the "years in AI" stat. */
  careerStart: new Date('2022-01-01'),
  /**
   * Download CV menu, one PDF per hiring track. Each is a copy of a tailored resume in the KB
   * (resume-kb/applications/…), published as is (owner, 2026-12-17). Never GentracLabs content.
   */
  cvs: [
    {
      id: 'ai-ml',
      label: 'AI / ML Engineer',
      blurb: 'Machine learning, deep learning, computer vision and GenAI',
      file: '/files/Anwesh_Kabiraj_CV_AI-ML-Engineer.pdf',
      pages: 2,
    },
    {
      id: 'genai',
      label: 'Generative AI & LLM Engineer',
      blurb: 'RAG, AI agents, fine-tuning and LLM serving',
      file: '/files/Anwesh_Kabiraj_CV_Generative-AI-LLM-Engineer.pdf',
      pages: 1,
    },
    {
      id: 'architect',
      label: 'AI & Solution Architect',
      blurb: 'System design, cloud architecture and client-facing delivery',
      file: '/files/Anwesh_Kabiraj_CV_AI-Solution-Architect.pdf',
      pages: 2,
    },
    {
      id: 'fullstack',
      label: 'Full-Stack & Agentic AI Engineer',
      blurb: 'React, Node.js and FastAPI with agentic AI on AWS',
      file: '/files/Anwesh_Kabiraj_CV_Full-Stack-Agentic-AI-Engineer.pdf',
      pages: 1,
    },
  ],
  /** default single CV (Contact page): the broadest one */
  cv: '/files/Anwesh_Kabiraj_CV_AI-ML-Engineer.pdf',
  links: {
    github: 'https://github.com/bad-eastwind',
    scholar: 'https://scholar.google.com/citations?hl=en&user=53iw2xoAAAAJ',
    linkedin: 'https://www.linkedin.com/in/anweshkabiraj/',
  },
} as const

export const focusAreas = [
  {
    id: 'clinical',
    title: 'Clinical imaging, physics-guided ML',
    blurb: 'Colour science and optics written into the objective, so a phone camera becomes a measuring instrument.',
    tone: 'orange' as const,
    to: '/projects?track=gentraclabs',
  },
  {
    id: 'llm',
    title: 'LLM systems, RAG & agentic AI',
    blurb: 'Hybrid retrieval, guarded inference and agentic automation in production for government platforms.',
    tone: 'lime' as const,
    to: '/projects?track=tcs',
  },
]
