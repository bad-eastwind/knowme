export type Track = 'gentraclabs' | 'tcs' | 'jio'

/** Which generative cover to draw for a project. See components/ProjectCover.tsx. */
export type CoverKind =
  | 'chart'
  | 'bilirubin'
  | 'iris'
  | 'graph'
  | 'xray'
  | 'face'
  | 'tokens'
  | 'mask'
  | 'wave'
  | 'enrol'
  | 'squeeze'
  | 'tap'
  | 'wall'
  | 'booklet'
  | 'clauses'
  | 'trace'
  | 'profile'

/**
 * Optional deeper write-up shown under the body on the detail page. Only for projects with
 * genuinely distinct parts; most projects need none. `points` renders as a numbered list.
 */
export type ProjectSection = {
  title: string
  body?: string[]
  points?: { label: string; text: string }[]
}

export type Project = {
  slug: string
  title: string
  kicker: string
  track: Track
  featured?: boolean
  badge?: string
  summary: string
  body: string[]
  sections?: ProjectSection[]
  result?: string
  stack: string[]
  cover: CoverKind
  /** Only set where the year is known for certain. */
  year?: string
}

export const projects: Project[] = [
  {
    slug: 'normatrace',
    title: 'NormaTrace',
    kicker: 'Factory QC and lot release',
    track: 'gentraclabs',
    badge: 'Web · Android · iOS · AWS',
    summary: 'Takes every printed lot of NormaCards from the vendor to a signed, QA-released colour truth that field apps can verify.',
    body: [
      'The quality and release system for NormaCard. A printed lot comes back from the vendor, is sampled and checked card by card, has its colour truth measured independently, and is released by QA with an e-signature. The result is published as a signed truth bundle with a status list and retired serials, so any field app can check a card offline.',
      'One modular-monolith FastAPI service on PostgreSQL 16 runs the API, a Postgres job queue (SKIP LOCKED) and a scheduler from a single image. Row-level security is forced per organisation and user, every write lands in an insert-only, hash-chained audit log, and migrations are plain numbered SQL, linted before they run.',
    ],
    sections: [
      {
        title: 'Three surfaces',
        points: [
          {
            label: 'Trace Desk',
            text: 'The web app for lots, vendors, instruments, review and release: React 19 and TypeScript on a client generated from the OpenAPI contract.',
          },
          {
            label: 'Trace Bench',
            text: 'The native QC phone app for Android (Kotlin and Jetpack Compose) and iOS, with native camera capture and QR scanning. Photos queue on the device and retry until the server has every one.',
          },
          {
            label: 'Trace Truth',
            text: 'No interface at all: signed files and a machine verification API for partner apps, authorised with KMS-signed ES256 tokens.',
          },
        ],
      },
      {
        title: 'Trust by construction',
        body: [
          "Each card's serial is authenticated with an HMAC whose key never leaves AWS KMS. Truth is signed with ECDSA P-256 over RFC 8785 canonical JSON and pinned by golden test vectors. Sampling follows ISO 2859-1, a tester can never review their own work, and training records are walled off from real ones.",
          'On the phone, the session lives under an AES-256-GCM Keystore key that only a strong biometric can release, never the device PIN, and that dies when enrolled biometrics change. Release builds talk to one pinned server, Recents screenshots are blocked, and the server refuses outdated app versions.',
        ],
      },
      {
        title: 'Infrastructure as code',
        body: [
          'The whole AWS estate is Terraform: an arm64 EC2 host with no SSH (SSM only) behind CloudFront and WAF, RDS, S3 Object Lock for lot records, KMS, Lambda, Cognito, Secrets Manager and CloudWatch, with MFA on every role switch through IAM Identity Center. Containers cannot reach instance metadata, and production and training run on separate short-lived credentials.',
        ],
      },
    ],
    result: '7,000+ automated tests across server, web and Android, including an end-to-end run from an empty database to a released lot.',
    stack: ['FastAPI', 'PostgreSQL 16 · RLS', 'React 19 · TypeScript', 'Kotlin · Compose', 'iOS', 'AWS KMS', 'ECDSA P-256', 'Terraform', 'CloudFront + WAF', 'Playwright'],
    cover: 'trace',
    year: '2026',
  },
  {
    slug: 'normaengine',
    title: 'NormaEngine',
    kicker: 'Per-phone camera profiling',
    track: 'gentraclabs',
    badge: 'Web · Android · iOS · AWS',
    summary: "Profiles each phone's camera and serves its colour profile, signed, to the apps that capture clinical photos.",
    body: [
      "A profiling service for the phones that take clinical photographs. Each phone is calibrated against a measured reference, and the server builds that device's own colour profile with NormaCore, so every capture app starts from the same ground truth.",
      'Every profile carries its full provenance, from engine version and libraries to hashes of the original captures, and is renewed when the phone changes. Field apps fetch profiles as signed JWS (ES256) documents, and NormaTrace uses them to profile its own QC phones.',
    ],
    sections: [
      {
        title: 'Three clients',
        points: [
          { label: 'Web', text: 'React and Vite, for operators and calibration review.' },
          { label: 'Android', text: 'Kotlin and Jetpack Compose with native Camera2 capture.' },
          { label: 'iOS', text: 'Swift 6 and SwiftUI with native AVFoundation capture.' },
        ],
      },
      {
        title: 'Server and cloud',
        body: [
          'FastAPI with SQLAlchemy 2 and Alembic on PostgreSQL 16, argon2id passwords with TOTP or Cognito sign-in, and a hash-chained audit log. Terraform runs it on ECS Fargate behind CloudFront and WAF, with IAM-authenticated RDS, KMS-encrypted S3 and P-256 signing in KMS, built and tested by GitHub Actions.',
        ],
      },
    ],
    stack: ['FastAPI', 'PostgreSQL 16', 'React · Vite', 'Kotlin · Camera2', 'Swift 6 · AVFoundation', 'JWS ES256', 'ECS Fargate', 'Terraform', 'GitHub Actions', 'NormaCore'],
    cover: 'profile',
    year: '2026',
  },
  {
    slug: 'normacore',
    title: 'NormaCore',
    kicker: 'Device-independent colour',
    track: 'gentraclabs',
    badge: 'Physics, not AI',
    summary: 'Clinical colour rectification with no neural network anywhere, only optics and linear algebra.',
    body: [
      "The reference colour engine behind every GentracLabs product, built for non-invasive clinical AI. It turns an eye photograph from any phone into standard, device-independent colour, so anemia and jaundice models read true tissue colour rather than each phone's own interpretation of it.",
      'Each phone gets its own calibrated profile, and a phone without one still gets a result, clearly marked as lower-trust. Every reading comes back with a trust level, and one that cannot be trusted is refused rather than guessed.',
    ],
    sections: [
      {
        title: 'What it delivers',
        points: [
          {
            label: 'Device-independent colour',
            text: 'The same tissue reads as the same colour on any supported phone, in any room, with the error measured rather than assumed.',
          },
          {
            label: 'Built-in quality control',
            text: 'Every capture is checked before it is used, and the result says how far it can be trusted.',
          },
          {
            label: 'Signed results',
            text: 'Reports and colour truth are signed as JWS over RFC 8785 canonical JSON, so any downstream app can verify them offline.',
          },
        ],
      },
      {
        title: 'NormaCard v8',
        body: [
          'A small printed reference card designed at GentracLabs and tuned to the colours the clinical models care about. The engine finds and reads it on its own, and refuses any card it cannot verify. Every print batch carries its own measured colour truth and an expiry, so an aged card cannot pass for a fresh one.',
        ],
      },
      {
        title: 'Authenticating the card',
        body: [
          'Before trusting a card\'s colours, the engine proves it is genuine: authenticated single-use serials, a lot registry with expiry, print-quality checks and an independent colour cross-check.',
          'It ships as a pinned, hash-manifested library inside NormaTrace and NormaEngine, never edited in place. Its first product was a card authenticator web app running on AWS since November 2026, which NormaTrace now replaces.',
        ],
      },
    ],
    result:
      'Real-world cross-device error: mean ΔE2000 14.2 → 5.9 across 600 measurements (6 phones × 5 lighting conditions); ΔE2000 < 2 under controlled capture.',
    stack: [
      'Python',
      'CIE Lab · ΔE2000',
      'Colour calibration',
      'NumPy / SciPy',
      'OpenCV',
      'JWS · RFC 8785',
      'NormaCard v8',
    ],
    cover: 'chart',
    year: '2026',
  },
  {
    slug: 'neonatal-jaundice',
    title: 'Neonatal Jaundice Screening',
    kicker: 'Physics-guided learning',
    track: 'gentraclabs',
    badge: 'Patent-track',
    summary: 'Screens newborns for jaundice from a whole-body photograph, with optics in the loss.',
    body: [
      'The novelty is physical rather than architectural: melanin and bilirubin absorb and scatter light differently, and that optical difference is written into the training objective itself, so the model is forced to separate skin tone from bilirubin instead of quietly correlating with it.',
      'A cephalocaudal bilirubin field is fitted per infant, matching the head-to-toe progression clinicians already grade by, with illuminant normalisation and causal disentanglement upstream.',
    ],
    stack: ['PyTorch', 'Physics-Guided Loss', 'Causal Disentanglement', 'Illuminant Normalisation'],
    cover: 'bilirubin',
    year: '2026',
  },
  {
    slug: 'ocular-anemia',
    title: 'Ocular Anemia Detection',
    kicker: 'Haemoglobin from the eye',
    track: 'gentraclabs',
    badge: 'HbPRISM Ocular · AWS',
    summary: 'Estimates haemoglobin from conjunctival pallor and flags anemia against WHO cutoffs.',
    body: [
      "Estimates haemoglobin from the pallor of the eye's conjunctiva, then flags anemia against WHO cutoffs stratified by sex and age. Regressing Hgb and thresholding afterwards, rather than classifying directly, is what keeps it stable across cohorts with 72% and 19% anemia prevalence.",
      'SimCLR self-supervised pretraining on unlabelled crops (pallor-preserving augmentations only) hardens the encoder against capture conditions. The model ships in the HbPRISM Ocular app, deployed on AWS.',
    ],
    result: 'Cross-site AUC 0.90, training in India and testing in Italy.',
    stack: ['PyTorch', 'SegFormer', 'SimCLR SSL', 'Gradient Boosting'],
    cover: 'iris',
    year: '2026',
  },
  {
    slug: 'dgca-policy-matcher',
    title: 'Policy Matcher · DGCA',
    kicker: 'Multi-agent compliance matching on Bedrock',
    track: 'tcs',
    badge: 'Multi-agent · Bedrock',
    summary:
      "Matches third-party vendors' terms against the aviation regulator's policy: full, partial or no match, rolled into one priority-weighted score.",
    body: [
      "Built for DGCA, India's civil aviation regulator. Policy documents live in Amazon S3; LlamaParse turns them into clean, structured text, which is embedded and indexed in an Amazon Bedrock Knowledge Base for retrieval.",
      'When a third-party vendor submits its terms, an orchestrator agent on Claude Sonnet coordinates three specialist agents that check every clause against the policy corpus two ways: lexical matching for exact wording, and semantic, intent-level matching for clauses that say the same thing in different words.',
      'Each clause lands in one of three buckets (fully matched, partially matched, not matched) in an operator UI built for fast review, then is weighted against a priority list into a single match score. The operator makes the final call on one number, with the clause-level evidence right beside it.',
    ],
    result: 'One priority-weighted compliance score per vendor submission, backed by full / partial / no-match evidence for every clause.',
    stack: ['Amazon Bedrock', 'Claude Sonnet', 'Bedrock Knowledge Bases', 'Amazon S3', 'LlamaParse', 'Multi-agent orchestration', 'Lexical + semantic matching'],
    cover: 'clauses',
  },
  {
    slug: 'hybrid-rag-passport-seva',
    title: 'Hybrid RAG · Passport Seva',
    kicker: 'Policy intelligence',
    track: 'tcs',
    featured: true,
    badge: 'Production · Govt. platform',
    summary: 'Enterprise policy Q&A with hybrid retrieval, reranking and guarded, low-latency inference.',
    body: [
      'Contextual semantic chunking, metadata-aware retrieval and Qwen3-Reranker-8B reranking over Qdrant with NV-Embed-v2 embeddings.',
      'Lakera Guard for prompt-injection defence and vLLM PagedAttention for low-latency production serving. Significantly reduced hallucinations in long-context policy queries.',
    ],
    stack: ['GPT-5.4 Pro', 'DeepSeek-V3', 'Qdrant', 'NV-Embed-v2', 'LangGraph', 'vLLM'],
    cover: 'graph',
  },
  {
    slug: 'passport-seva-enrolment',
    title: 'Enrolment Stack · Passport Seva',
    kicker: 'Paperless capture at the counter',
    track: 'tcs',
    badge: '6–7 min → 30 s',
    summary: 'The full IoT capture setup behind every application: face, signature, fingerprints and documents, all digital.',
    body: [
      'Architected and delivered the complete IoT environment at the application counter: camera capture with automated ICAO 9303 / ISO/IEC 19794-5 face-image compliance checks, digital signature capture, digital fingerprint capture and a document scanner.',
      'It took paper out of every step. Thumb impressions used to be inked on paper and scanned afterwards, and supporting documents were photocopied; now each one is captured digitally, straight into the application, cutting a huge volume of printing and paper waste.',
    ],
    result: 'Per-applicant capture time cut from 6–7 minutes to about 30 seconds.',
    stack: ['IoT devices', 'ICAO 9303', 'ISO/IEC 19794-5', 'Fingerprint scanner', 'Signature pad', 'Document scanner'],
    cover: 'enrol',
  },
  {
    slug: 'passport-seva-compression',
    title: 'Compression Suite · Passport Seva',
    kicker: 'Three purpose-built codecs',
    track: 'tcs',
    badge: 'Up to 10× smaller',
    summary: 'Three compression algorithms for photos, scanned PDFs and fingerprints, shrinking each 7–10×.',
    body: [
      'Wrote three compression algorithms, one for each kind of data the platform stores: applicant images, scanned PDF documents, and biometric fingerprints converted to WSQ, the FBI-standard wavelet codec for fingerprint images.',
      'Smaller payloads everywhere: an enormous amount of server storage saved, and far faster syncing between the primary data centre and the disaster-recovery site.',
    ],
    result: 'Images ≈8× smaller, scanned PDFs ≈7×, fingerprints (WSQ) ≈10×.',
    stack: ['Image compression', 'PDF compression', 'WSQ (FBI standard)', 'DC–DR sync'],
    cover: 'squeeze',
  },
  {
    slug: 'passport-seva-payments',
    title: 'Digital Payments · Passport Seva',
    kicker: 'Cashless at the counter',
    track: 'tcs',
    summary: 'A payment machine wired into the application flow: debit and credit cards, QR, NFC and UPI.',
    body: [
      'Architected and implemented a payment machine integrated with the Passport Seva application, so applicants can pay digitally by debit card, credit card, QR code, NFC tap or UPI.',
      'Fast, fully digital payments with no cash changing hands, built to shut out fraud and keep every transaction secure.',
    ],
    stack: ['Payment terminal', 'Debit & credit cards', 'UPI QR', 'NFC'],
    cover: 'tap',
  },
  {
    slug: 'passport-print-qc',
    title: 'Print & Verify · Passport Seva',
    kicker: 'ICAO 9303 personalisation & verification',
    track: 'tcs',
    badge: 'Manual QC → automated',
    summary: 'Drove the personalisation printers and automated QC: the eMRTD chip verified against MRZ, barcode, LSI token and ghost image.',
    body: [
      'Personalisation: owned everything at the physical level of the passport printers, from the inputs each printer needs and the data-page formatting to hardware error handling, and passed clean job and device status up to the operator application.',
      'Quality check: replaced a manual inspection that had been open to fraud with automated ICAO 9303 verification. A passport reader pulls the eMRTD chip data and matches it against everything printed on the data page: the MRZ, the barcode data, the LSI token and the ghost image. Passive authentication then confirms the chip\'s keys and hash values, and each passport is ruled a pass, a fail or a flag for human review.',
      'Scope: the device and verification layer was mine; the application screens that show these results were built by another team.',
    ],
    stack: ['ICAO 9303', 'eMRTD chip', 'Passive authentication', 'MRZ', 'Barcode match', 'LSI token', 'Ghost image', 'Personalisation printers'],
    cover: 'booklet',
  },
  {
    slug: 'firewall-access-console',
    title: 'Firewall Access Console',
    kicker: 'LDAP access control, without the shell',
    track: 'tcs',
    summary: 'A MERN app that turned a day of risky firewall CLI work into a few clicks for the network team.',
    body: [
      "Passport Seva's infrastructure firewall is tied to every user's LDAP account. Revoking access or acting on a user meant running Bash scripts and proprietary commands by hand on the Linux VM hosting the firewall, where one changed command could ripple across the whole system.",
      'Built a MERN application tightly integrated with the firewall APIs, behind a friendly UI: people sign in with their own LDAP credentials and, depending on their privileges, take the available actions on other LDAP accounts.',
    ],
    result: 'Work that took experienced engineers a whole day became something a newcomer to the network team could do.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'LDAP', 'Firewall APIs'],
    cover: 'wall',
  },
  {
    slug: 'digiyatra',
    title: 'DigiYatra Biometrics',
    kicker: 'Airport face recognition',
    track: 'tcs',
    summary: 'Facial recognition for seamless airport check-in with biometric tokenisation at scale.',
    body: [
      'Facial recognition for airport check-in with biometric tokenisation and cross-verification against Aadhaar/UIDAI at scale.',
      'Reduced manual verification overhead significantly.',
    ],
    stack: ['OpenCV', 'UIDAI API', 'FastAPI'],
    cover: 'face',
  },
  {
    slug: 'edge-ner',
    title: 'Edge NER Pipeline',
    kicker: 'Patent-track NLP',
    track: 'tcs',
    badge: '180 → 10 ms',
    summary: 'SpaCy NER on 120K+ logistics documents, quantised for x86 edge: 180ms → 10ms.',
    body: [
      'SpaCy NER trained on 120K+ logistics documents, reaching 89% F1 across 8 entity types.',
      'Quantised and exported for x86 edge hardware: 180ms → 10ms inference, removing the cloud API dependency.',
    ],
    result: '18× latency reduction at 89% F1.',
    stack: ['SpaCy', 'Quantisation', 'x86 Export'],
    cover: 'tokens',
  },
  {
    slug: 'facial-segmentation',
    title: 'Facial Segmentation',
    kicker: 'Patent-track CV',
    track: 'tcs',
    badge: '91% mIoU',
    summary: 'Lightweight encoder-decoder with boundary-aware loss, 91% mIoU across domains.',
    body: [
      'A lightweight encoder-decoder with a custom boundary-aware loss function.',
      '91% mIoU on facial-region benchmarks, generalised across 3 additional segmentation domains beyond the original task.',
    ],
    stack: ['PyTorch', 'Custom Loss', 'Segmentation'],
    cover: 'mask',
  },
  {
    slug: 'sarima-billing',
    title: 'SARIMA Billing Forecaster',
    kicker: 'Time-series anomaly detection',
    track: 'tcs',
    summary: '10+ years of billing data with tiered real-time anomaly alerting.',
    body: [
      'Forecasting on 10+ years of enterprise billing data with real-time anomaly monitoring.',
      'Tiered alerting (10L early warning / 50L critical) for enterprise-scale financial deviation detection.',
    ],
    stack: ['SARIMA', 'Time Series', 'Anomaly Detection'],
    cover: 'wave',
  },
  {
    slug: 'capcam',
    title: 'CAPCAM',
    kicker: 'Chest X-ray AI',
    track: 'jio',
    summary: 'Weakly supervised multi-disease localisation across 13 thoracic pathologies.',
    body: [
      'A Confidence-Aware Probabilistic Class Activation Map localises 13 thoracic diseases in chest X-rays without bounding-box annotations.',
      'Built at Jio Institute. The early framework appeared at IEEE IRI 2023 and the full method in Elsevier Applied Soft Computing, 2024.',
    ],
    result: '94% IoBB and 90% Dice on NIH + CheXpert.',
    stack: ['PyTorch', 'CAM', 'Saliency Maps'],
    cover: 'xray',
    year: '2022',
  },
]

export const trackLabel: Record<Track, string> = {
  gentraclabs: 'GentracLabs',
  tcs: 'TCS Innovation Labs',
  jio: 'Jio Institute',
}
