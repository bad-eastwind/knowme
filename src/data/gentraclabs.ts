/**
 * GentracLabs story page (/gentraclabs). The Home hero stays employer-neutral; this page is where the
 * co-founder role and the AI Research & Product Lead title live. Method details stay private: say what
 * was built, never how it works (see the KB's method-confidentiality rule).
 */
export type TeamMember = {
  id: string
  name: string
  /** short, sits on the photo */
  role: string
  /** full title, under the photo */
  title: string
  bio: string
  credentials: string[]
  photo: string
  linkedin?: string
}

export const gentraclabs = {
  name: 'GentracLabs',
  site: 'https://gentraclabs.com',
  since: 'Jun 2026',
  title: 'AI Research & Product Lead',
  lead: 'Clinical AI at the edge: making the camera in an ordinary phone measure colour reliably enough to screen for disease, without a blood draw or a lab.',
  quote: 'Every phone sees colour differently. The work is making it measure.',
  story: [
    'Phones and edge devices each process an image their own way, tuned to look good rather than to measure. When that variation is mistaken for biology, clinical AI fails on the phones patients actually own. GentracLabs builds the layer that removes it before any model runs, and the screening models that run on top.',
    'As co-founder and AI Research & Product Lead, I own both the research and the product: the reference colour engine and card, the factory QC and release system, per-phone camera profiling, and the clinical models for anemia and neonatal jaundice, across web, Android and iOS on AWS.',
  ],
}

export const team: TeamMember[] = [
  {
    id: 'sachin-malhotra',
    name: 'Dr. Sachin Malhotra',
    role: 'Founder',
    title: 'CEO',
    bio: 'Scientist-CEO with 25 years turning research into commercial healthcare. Built Tech Care for All, reaching 350,000 healthcare professionals and 280 institutional partners across India and Africa.',
    credentials: ['PhD', 'Oklahoma Medical Research Foundation', 'Harvard Medical School / ITN', '25 global biomarker clinical trials'],
    photo: '/team/sachin-malhotra.jpg',
    linkedin: 'https://www.linkedin.com/in/sachin1malhotra/',
  },
  {
    id: 'sudipta-roy',
    name: 'Dr. Sudipta Roy',
    role: 'Co-founder',
    title: 'Chief Scientist, AI & DS',
    bio: 'AI and data science researcher in domain generalisation, distribution-shift detection, and self-supervised and uncertainty-aware deep learning, applied to clinical trials and medical imaging.',
    credentials: ['h-index 42', 'Top 2% globally (Scopus 2023–25)', 'NeurIPS · CVPR · MICCAI', 'Postdoc, Washington University in St. Louis'],
    photo: '/team/sudipta-roy.jpg',
    linkedin: 'https://www.linkedin.com/in/sudipta-roy-236b9b34/',
  },
  {
    id: 'anwesh-kabiraj',
    name: 'Anwesh Kabiraj',
    role: 'Co-founder',
    title: 'AI Research & Product Lead',
    bio: 'Built the Norma platform end to end, from colour science and the clinical models to the cloud, web and mobile products around them, all running on AWS today.',
    credentials: [], // filled from stats on the page, so counts never drift
    photo: '/team/anwesh-kabiraj.jpg',
  },
]
