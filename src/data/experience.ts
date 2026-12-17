export type Metric = { value: string; label: string }

export type Role = {
  id: string
  org: string
  orgShort: string
  title: string
  start: string
  /** null = ongoing. Both GentracLabs and TCS are concurrent, ongoing posts. */
  end: string | null
  location?: string
  summary?: string
  focus: string[]
  metrics?: Metric[]
  highlights?: { title: string; body: string }[]
  /** Major roles get the full treatment; earlier roles render as compact rows. */
  major: boolean
}

export const roles: Role[] = [
  {
    id: 'gentraclabs',
    org: 'GentracLabs',
    orgShort: 'GL',
    title: 'Co-founder · AI Research & Product Lead',
    start: 'Jun 2026',
    end: null,
    summary:
      "Architect and builder of GentracLabs' colour-measurement platform for non-invasive clinical imaging, end to end: the NormaCore reference engine, the NormaCard reference card and its authentication, NormaTrace for factory QC and lot release, and NormaEngine for per-phone camera profiling, across web, Android and iOS on AWS. It grew out of the clinical models, which screen disease from an ordinary photograph rather than a blood draw, with the optics written into the method instead of left for a network to rediscover.",
    focus: ['Colour Science', 'Physics-Guided ML', 'FastAPI', 'PostgreSQL', 'Kotlin · Android', 'Swift · iOS', 'AWS · Terraform', 'Applied Cryptography', 'Clinical AI'],
    metrics: [
      { value: '4', label: 'Products' },
      { value: '3', label: 'Client platforms' },
      { value: '7,000+', label: 'Automated tests' },
      { value: '2.4×', label: 'Colour-error cut' },
      { value: '0.90', label: 'Cross-site AUC' },
    ],
    highlights: [
      {
        title: 'Colour engine & reference card',
        body: 'NormaCore uses no neural network anywhere, only optics and linear algebra: it gives every phone a calibrated colour profile and refuses a reading rather than guessing it. The same engine authenticates the printed NormaCard and signs its colour truth.',
      },
      {
        title: 'Factory QC & lot release',
        body: 'NormaTrace takes each printed lot from the vendor to a QA-released, ECDSA-signed truth bundle: a FastAPI and PostgreSQL service with forced row-level security and a hash-chained audit log, a React web desk, native QC apps for Android and iOS, and Terraform-built AWS behind CloudFront and WAF.',
      },
      {
        title: 'Per-phone camera profiling',
        body: "NormaEngine profiles each capture phone and serves its colour profile as a signed JWS document with full provenance, to web, Android and iOS clients, running on ECS Fargate.",
      },
      {
        title: 'Clinical models',
        body: 'Neonatal jaundice from a whole-body photograph, with the different optics of melanin and bilirubin written into the training objective; and haemoglobin from conjunctival pallor, thresholded against WHO cutoffs, with cross-site AUC 0.90 training in India and testing in Italy, shipped in the HbPRISM Ocular app on AWS.',
      },
    ],
    major: true,
  },
  {
    id: 'tcs',
    org: 'TCS Innovation Labs',
    orgShort: 'TCS',
    title: 'AI Engineer / Researcher',
    start: 'Oct 2022',
    end: null,
    location: 'Kolkata',
    summary:
      'Working across the full AI stack, from publishing novel architectures in peer-reviewed venues to deploying them in production systems used by millions. Focus areas: generative AI pipelines, medical computer vision, biometric identity systems, NLP and edge AI.',
    focus: ['PyTorch', 'LLM Systems', 'RAG', 'Computer Vision', 'Biometrics', 'IoT', 'Edge AI', 'Amazon Bedrock', 'FastAPI', 'React', 'MERN'],
    metrics: [
      { value: '2', label: 'Patent-track' },
      { value: '18×', label: 'Latency reduction' },
      { value: '91%', label: 'Mean IoU' },
    ],
    highlights: [
      {
        title: 'Generative AI & LLMs',
        body: 'Most recently, a multi-agent policy matcher for DGCA on Amazon Bedrock: an orchestrator and three Claude Sonnet agents match vendor terms to regulatory policy (LlamaParse, Bedrock Knowledge Bases, lexical + semantic matching) and roll the result into one priority-weighted score. Before that, an enterprise Hybrid RAG pipeline for Passport Seva policy intelligence on GPT-5.4 Pro / DeepSeek-V3, NV-Embed-v2, Qdrant and Qwen3-Reranker-8B, with Lakera Guard, FSDP2 and vLLM PagedAttention. Plus agentic form automation: RAG → LLM → JSON → React Hook Form.',
      },
      {
        title: 'Passport Seva platform',
        body: 'Architected the paperless IoT capture stack at the counter (ICAO-compliant face capture, signature, fingerprints, documents), cutting capture from 6–7 minutes to about 30 seconds. Wrote three compression algorithms (images ≈8×, scanned PDFs ≈7×, fingerprints to WSQ ≈10×) that saved huge storage and sped up DC–DR sync, built the in-app payment machine for cards, QR, NFC and UPI, and a MERN + LDAP firewall console that made a day of CLI work self-serve. Also owned the hardware layer for passport personalisation and the automated ICAO 9303 quality check: eMRTD chip data matched against MRZ, barcode, LSI token and ghost image, with passive authentication.',
      },
      {
        title: 'Biometric systems',
        body: 'Multimodal biometrics (fingerprint, signature, face) in Passport Seva with real-time UIDAI/Aadhaar authentication, and DigiYatra facial recognition for airport check-in with biometric tokenisation at scale.',
      },
      {
        title: 'Patent-track CV & NLP',
        body: 'A lightweight encoder-decoder with boundary-aware loss at 91% mIoU across 3 domains, and a SpaCy NER pipeline on 120K+ logistics documents at 89% F1, quantised from 180ms to 10ms on x86.',
      },
    ],
    major: true,
  },
  {
    id: 'jio',
    org: 'Jio Institute',
    orgShort: 'JIO',
    title: 'Research Intern',
    start: 'Jan 2022',
    end: 'Jul 2022',
    location: 'Navi Mumbai',
    summary: 'Built CAPCAM, weakly supervised chest X-ray localisation, later published in Elsevier Applied Soft Computing',
    focus: [],
    major: false,
  },
  {
    id: 'seethos',
    org: 'Seethos',
    orgShort: 'SE',
    title: 'Data Analyst Intern',
    start: 'Feb 2021',
    end: 'Jun 2021',
    summary: 'Data analysis and insights.',
    focus: [],
    major: false,
  },
  {
    id: 'srm',
    org: 'SRM Films',
    orgShort: 'SRM',
    title: 'Video Editor & Motion Graphics',
    start: 'Jan 2020',
    end: 'Oct 2020',
    location: 'Mumbai',
    focus: [],
    major: false,
  },
]

export type Education = { id: string; school: string; degree: string; period: string; detail: string }

export const education: Education[] = [
  {
    id: 'gcelt',
    school: 'Govt. College of Engineering & Leather Technology, Kolkata',
    degree: 'B.Tech in Information Technology',
    period: '2018 – 2022',
    detail: 'CGPA 8.5 / 10',
  },
  {
    id: 'hsms',
    school: 'Hem Sheela Model School, Durgapur',
    degree: 'Higher Secondary (Pure Science)',
    period: '2015 – 2017',
    detail: 'CBSE · CGPA 8.0 / 10',
  },
  {
    id: 'avm',
    school: 'Aurobindo Vidyamandir, Durgapur',
    degree: 'Secondary (Class X)',
    period: '2015',
    detail: 'ICSE · 92%',
  },
]

export const currentRoles = roles.filter((r) => r.end === null)
