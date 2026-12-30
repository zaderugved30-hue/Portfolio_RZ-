export type ProjectCategory = 'analyst' | 'engineer' | 'ml';
export type ProjectFilter = ProjectCategory | 'all';

export interface ProjectItem {
  id: string;
  slug: string;
  repoSlug: string | null;
  category: ProjectCategory;
  categoryLabel: string;
  title: string;
  description: string;
  metric: string;
  stack: string[];
  previewImage: string;
  repoUrl: string;
  liveUrl?: string;
  problem: string;
  approach: string;
  impact: string[];
}

export interface GitHubRepoMeta {
  name: string;
  stargazersCount: number;
  updatedAt: string;
  language: string | null;
  htmlUrl: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: 'analytics' | 'engineering' | 'ml';
  subtitle: string;
  skills: string[];
}

export interface EducationItem {
  id: string;
  program: string;
  institution: string;
  duration: string;
  inProgress?: boolean;
  scoreHighlight?: string;
  focusPills: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  status?: string;
  verifyUrl?: string;
  attachmentUrl?: string;
  attachmentType?: 'image' | 'pdf';
  attachmentName?: string;
  source?: 'seed' | 'user';
}

export const PROFILE = {
  name: 'Rugved Zade',
  fullName: 'Rugved Tushar Zade',
  monogram: 'RZ',
  location: 'Mumbai / Pune, India',
  phone: '+91 9356752701',
  phoneHref: 'tel:+919356752701',
  email: 'rugvedzade@gmail.com',
  githubUsername: 'zaderugved30-hue',
  githubDisplay: 'github.com/zaderugved30-hue',
  githubUrl: 'https://github.com/zaderugved30-hue',
  linkedinUrl: 'https://www.linkedin.com/in/rugved-zade',
  linkedinDisplay: 'linkedin.com/in/rugved-zade',
  headline: 'Rugved Zade',
  subheadline:
    'Transforming complex financial, payment, and operational datasets into reliable KPIs, automated analytics pipelines, and actionable business intelligence.',
  defaultPortraitUrl: './assets/aistudio/prortfolio_1e8cbe62.webp',
  defaultResumeUrl: './Rugved_Zade_Resume.pdf',
  defaultResumeFilename: 'Rugved_Zade_Resume.pdf',
  portraitBadgeTop: 'SQL • Python • Power BI • ML',
  portraitBadgeBottom: 'GitHub Verified',
  education: [
    {
      id: 'cdac-pgcp-bda',
      program: 'PGCP-BDA / PG-DBDA (Big Data Analytics)',
      institution: 'C-DAC Mumbai (Kharghar)',
      duration: 'Aug 2026 – Present',
      inProgress: true,
      focusPills: ['Big Data', 'PySpark', 'SQL', 'Linux', 'Statistics'],
    },
    {
      id: 'gh-raisoni-btech',
      program: 'B.Tech in Computer Science & Engineering',
      institution: 'GH Raisoni University, Amravati',
      duration: '2023 – 2026',
      scoreHighlight: '7.82 CGPA • 8.6 Final Sem SGPA',
      focusPills: ['DBMS', 'Data Structures', 'Python', 'Machine Learning'],
    },
    {
      id: 'gp-murtizapur-diploma',
      program: 'Diploma in Information Technology',
      institution: 'Government Polytechnic, Murtizapur',
      duration: '2021 – 2023',
      scoreHighlight: '75.13%',
      focusPills: ['SQL Basics', 'Programming', 'Web & Databases'],
    },
  ] as EducationItem[],
  resumeHighlights: [
    {
      label: 'Core Strengths',
      value: 'SQL, Python, Power BI, Excel & Financial Reconciliation',
      icon: 'layers' as const,
    },
    {
      label: 'Target Roles',
      value: 'Data Analyst • BI Analyst • SQL / Reporting • Junior ML Analyst',
      icon: 'target' as const,
    },
    {
      label: 'Availability',
      value: 'Full-Time Fresher • Immediate / Relocatable',
      icon: 'calendar' as const,
    },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'analytics',
    title: 'Analytics & BI',
    icon: 'analytics',
    subtitle: 'KPI modeling, dashboards & statistical analysis',
    skills: [
      'Python',
      'SQL',
      'MySQL',
      'PostgreSQL',
      'Power BI',
      'Excel',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Statistics',
    ],
  },
  {
    id: 'engineering',
    title: 'Data Engineering',
    icon: 'engineering',
    subtitle: 'ETL pipelines, streaming & backend APIs',
    skills: [
      'PySpark',
      'Apache Kafka',
      'ETL Pipelines',
      'REST APIs',
      'Flask',
      'Redis',
      'Docker',
      'Git',
    ],
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    icon: 'ml',
    subtitle: 'Applied modeling, NLP & model serving',
    skills: ['Scikit-learn', 'XGBoost', 'NLP', 'FastAPI', 'Streamlit'],
  },
];

const RAW_PROJECTS: ProjectItem[] = [
  // DATA ANALYST (5)
  {
    id: 'testdrift',
    slug: 'testdrift',
    repoSlug: 'TestDrift',
    category: 'analyst',
    categoryLabel: 'Data Analyst',
    title: 'TestDrift',
    description:
      'End-to-end exploratory data analysis and interactive KPI dashboarding workflow combining SQL querying, Python analytics, and Power BI reporting to surface trends, anomalies, and decision-ready metrics.',
    metric: 'SQL • Python • Power BI • Live Dashboard',
    stack: ['SQL', 'Python', 'Power BI', 'EDA'],
    previewImage: './projects/testdrift.png',
    repoUrl: 'https://github.com/zaderugved30-hue/TestDrift',
    liveUrl: 'https://zaderugved30-hue.github.io/TestDrift/',
    problem:
      'Analytical teams often spend excessive effort piecing together disjointed SQL extracts, Python checks, and static slide decks before spotting metric drift or anomalous trends.',
    approach:
      'Combined structured SQL querying, Python exploratory data analysis (EDA), and interactive Power BI KPI reporting into one cohesive workflow published with a live web dashboard.',
    impact: [
      'Unified SQL extraction, Python anomaly profiling, and Power BI visual storytelling into an end-to-end analytical pipeline.',
      'Surfaced key metric drift patterns, outliers, and trend inflections inside an interactive, browser-accessible dashboard.',
      'Delivered reproducible code and decision-ready KPI views published live via GitHub Pages.',
    ],
  },
  {
    id: 'swiftmargin',
    slug: 'swiftmargin',
    repoSlug: 'SwiftMargin',
    category: 'analyst',
    categoryLabel: 'Data Analyst',
    title: 'SwiftMargin — Quick Commerce & Dark Store Intelligence',
    description:
      'End-to-end profitability and unit-economics analytics evaluating contribution margins and delivery costs across 12 dark stores.',
    metric: '428K+ Records • 100K Orders • 12 Dark Stores',
    stack: ['PostgreSQL', 'SQL', 'Power BI', 'DAX'],
    previewImage: './projects/swiftmargin.png',
    repoUrl: 'https://github.com/zaderugved30-hue/SwiftMargin',
    problem:
      'Quick-commerce operations teams struggled to reconcile daily store-level P&Ls across delivery fees, packaging, inventory wastage, and fixed dark-store overhead.',
    approach:
      'Built normalized PostgreSQL analytical views across 428K+ records (100K orders across 12 dark stores in 3 cities), reconciled 1,080 daily store reports against raw order data in SQL, and modeled interactive unit-economics dashboards in Power BI using DAX.',
    impact: [
      'Reconciled 1,080 daily store-level reports directly against raw PostgreSQL order tables for single-source-of-truth accuracy.',
      'Quantified delivery cost, fixed overhead, and inventory wastage absorbing 82.5% of total contribution, leaving 17.5% as operating profit.',
      'Developed a dashboard to support decisions with SKU- and store-level unit economics to benchmark margins across all 12 dark stores.',
    ],
  },
  {
    id: 'marginpulse-360',
    slug: 'marginpulse',
    repoSlug: 'MarginPulse-360',
    category: 'analyst',
    categoryLabel: 'Data Analyst',
    title: 'MarginPulse 360',
    description:
      'Executive retail margin and discount-leakage intelligence suite uncovering SKU-level profitability drivers.',
    metric: '50,000 Txns • 30 Live KPIs',
    stack: ['Excel', 'Power Query', 'VBA', 'Financial Analytics'],
    previewImage: './projects/marginpulse.png',
    repoUrl: 'https://github.com/zaderugved30-hue/MarginPulse-360',
    problem:
      'Commercial teams lacked a unified SKU-level profitability view, making it difficult to pinpoint where heavy discounting, returns, and fulfillment costs were eroding net contribution margin.',
    approach:
      'Built an automated Power Query ingestion pipeline normalizing 50,000 raw transaction records into a star-ready workbook powered by VBA controls and 30 dynamic financial KPI formulas.',
    impact: [
      'Consolidated 50,000 retail transactions into a single executive margin command view with zero manual copy-paste.',
      'Tracked 30 live KPIs spanning gross-to-net margin waterfall, discount leakage, category mix, and return impact.',
      'Enabled pricing stakeholders to isolate margin-negative promo bands and prioritize corrective assortment decisions.',
    ],
  },
  {
    id: 'borrowerlens',
    slug: 'lending-risk',
    repoSlug: 'Consumer-Lending-Risk-Analysis',
    category: 'analyst',
    categoryLabel: 'Data Analyst',
    title: 'BorrowerLens: Consumer Lending Risk Analysis',
    description:
      'Large-scale credit default risk segmentation surfacing high-risk applicant cohorts and debt-to-income thresholds.',
    metric: '307,511 Loan Applications',
    stack: ['Python', 'Pandas', 'SciPy', 'EDA'],
    previewImage: './projects/lending-risk.png',
    repoUrl: 'https://github.com/zaderugved30-hue/Consumer-Lending-Risk-Analysis',
    problem:
      'Underwriting teams needed statistically validated risk signals to distinguish high-probability defaulters without introducing duplicate loan counts when joining historical bureau tables.',
    approach:
      'Aggregated 1.67 million prior loan applications to applicant-level summaries in Pandas, safely joined to 307,511 current applications, and validated key risk differentials using SciPy hypothesis testing.',
    impact: [
      'Profiled 307,511 loan applications cleanly with strict deduplication across multi-table historical joins.',
      'Quantified elevated payment difficulty among previously refused applicants (10.32% vs. 7.07%) via two-proportion z-test.',
      'Mapped income tier, employment tenure, and debt-to-income thresholds into actionable risk segments for credit policy.',
    ],
  },
  {
    id: 'indian-ecommerce',
    slug: 'ecommerce',
    repoSlug: 'Indian-Ecommerce-Analysis',
    category: 'analyst',
    categoryLabel: 'Data Analyst',
    title: 'Indian E-Commerce Transaction Analysis',
    description:
      'Multi-year cohort retention, payment method mix, and regional GMV velocity study for marketplace growth.',
    metric: '2022–2024 • 8 Analytical Modules',
    stack: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
    previewImage: './projects/ecommerce.png',
    repoUrl: 'https://github.com/zaderugved30-hue/Indian-Ecommerce-Analysis',
    problem:
      'Marketplace leadership needed a multi-year lens on seasonal demand volatility, regional growth disparities, and payment method return behavior across India.',
    approach:
      'Engineered an 8-module Python analytical suite spanning 2022–2024 orders, combining cohort retention matrices, RFM customer tiering, basket analysis, and publication-grade Matplotlib/Seaborn visuals.',
    impact: [
      'Delivered 8 structured modules covering GMV seasonality, category elasticity, cohort retention, and delivery SLAs.',
      'Contrasted UPI, card, and cash-on-delivery cancellation and return rates across Tier-1 and emerging regional markets.',
      'Produced executive-ready visual narratives highlighting peak festive drivers and repeat-buyer retention levers.',
    ],
  },

  // DATA ENGINEER (3)
  {
    id: 'upi-recon-engine',
    slug: 'upi-recon',
    repoSlug: 'upi-recon-engine',
    category: 'engineer',
    categoryLabel: 'Data Engineer',
    title: 'UPI Payment Reconciliation Engine',
    description:
      'Automated 3-way settlement ledger matching engine flagging MDR fee leaks and orphan gateway transactions.',
    metric: '40,000 Txns • 93.36% Match Rate',
    stack: ['Python', '3-Way ETL', 'Excel', 'MDR Audit'],
    previewImage: './projects/upi-recon.png',
    repoUrl: 'https://github.com/zaderugved30-hue/upi-recon-engine',
    problem:
      'Manual spreadsheet checks between internal order ledgers, payment gateway logs, and bank settlement statements left orphaned payouts and unflagged MDR fee discrepancies undetected.',
    approach:
      'Built a deterministic and tolerance-aware 3-way ETL reconciliation pipeline in Python cross-matching UTR references, timestamps, and settlement amounts with automated exception export to Excel audit workbooks.',
    impact: [
      'Reconciled 40,000 UPI transactions automatically, achieving a verified 93.36% exact settlement match rate.',
      'Separated unmatched records into actionable exception buckets: orphan gateway logs, delayed T+1 payouts, and MDR leaks.',
      'Reduced manual finance reconciliation effort while producing audit-ready variance reports for dispute resolution.',
    ],
  },
  {
    id: 'citypulse',
    slug: 'citypulse',
    repoSlug: 'CityPulse',
    category: 'engineer',
    categoryLabel: 'Data Engineer',
    title: 'CityPulse Environmental Data Pipeline',
    description:
      'Automated ETL pipeline ingesting live public civic telemetry APIs into normalized PostgreSQL warehouse schemas.',
    metric: 'Automated Public API Ingestion',
    stack: ['Python', 'PostgreSQL', 'REST APIs', 'ETL'],
    previewImage: './projects/citypulse.png',
    repoUrl: 'https://github.com/zaderugved30-hue/CityPulse',
    problem:
      'Environmental monitoring data from public REST APIs arrives asynchronously with inconsistent schemas, requiring reliable automated ingestion for historical trend analytics.',
    approach:
      'Architected a fault-tolerant Python ETL pipeline polling public endpoints with retry backoff, payload validation, deduplication, and idempotent upserts into normalized PostgreSQL tables.',
    impact: [
      'Automated recurring REST API extraction and validation without manual CSV downloads.',
      'Designed indexed PostgreSQL warehouse tables supporting time-series environmental comparisons across city stations.',
      'Embedded logging and schema-check guardrails to prevent corrupted payloads from entering analytical tables.',
    ],
  },
  {
    id: 'freshalert',
    slug: 'freshalert',
    repoSlug: 'FreshAlert',
    category: 'engineer',
    categoryLabel: 'Data Engineer',
    title: 'FreshAlert Inventory & Expiry System',
    description:
      'Perishable stock expiry & reorder threshold tracking system minimizing warehouse spoilage waste.',
    metric: 'Automated Relational Tracking',
    stack: ['Python', 'Flask', 'MySQL', 'Backend'],
    previewImage: './projects/freshalert.png',
    repoUrl: 'https://github.com/zaderugved30-hue/FreshAlert',
    problem:
      'Retail and cold-chain teams frequently suffer preventable shrinkage when batch expiry windows and low-stock thresholds are tracked manually in disconnected sheets.',
    approach:
      'Developed a normalized MySQL relational database paired with a Flask backend service exposing inventory CRUD endpoints, batch expiration monitoring, and automated reorder threshold flags.',
    impact: [
      'Centralized batch, supplier, stock-level, and expiry metadata inside a normalized MySQL relational schema.',
      'Automated near-expiry alerts and low-stock flags to accelerate markdowns and timely replenishment.',
      'Provided clean REST endpoints enabling reliable daily stock movement tracking and operational visibility.',
    ],
  },

  // ML PROJECTS (2)
  {
    id: 'fraudshield-ps2',
    slug: 'fraudshield',
    repoSlug: 'FraudShield-PS2',
    category: 'ml',
    categoryLabel: 'ML Projects',
    title: 'FraudShield (PS2) Real-Time UPI Fraud Detection',
    description:
      'Low-latency streaming UPI fraud scoring engine detecting anomalous payment velocity in real time.',
    metric: 'Real-Time Streaming + XGBoost',
    stack: ['XGBoost', 'Kafka', 'Spark', 'Redis', 'FastAPI', 'Docker'],
    previewImage: './projects/fraudshield.png',
    repoUrl: 'https://github.com/zaderugved30-hue/FraudShield-PS2',
    problem:
      'Batch post-settlement fraud reviews catch compromised UPI accounts too late; payment networks need sub-second behavioral velocity scoring before funds clear.',
    approach:
      'Architected a streaming ML pipeline moving events through Kafka into Spark Structured Streaming with Redis feature state, served via FastAPI and scored by a class-balanced XGBoost model inside Docker.',
    impact: [
      'Unified real-time event ingestion (Kafka), stateful feature enrichment (Redis/Spark), and low-latency inference (FastAPI).',
      'Evaluated class-imbalance tuning for XGBoost to prioritize fraud capture while keeping false positives operationally manageable.',
      'Containerized the entire streaming and scoring stack with Docker for reproducible end-to-end execution.',
    ],
  },
  {
    id: 'fake-news-detection',
    slug: 'fake-news',
    repoSlug: 'fake-news-detection',
    category: 'ml',
    categoryLabel: 'ML Projects',
    title: 'Fake News Detection Web App',
    description:
      'Automated TF-IDF and supervised NLP classification service deployed via Flask API for article credibility scoring.',
    metric: 'Automated NLP Classification',
    stack: ['Python', 'Scikit-learn', 'NLP', 'Flask'],
    previewImage: './projects/fake-news.png',
    repoUrl: 'https://github.com/zaderugved30-hue/fake-news-detection',
    problem:
      'High-volume user-submitted text feeds require fast, interpretable baseline credibility triage before human editorial review.',
    approach:
      'Built an end-to-end NLP preprocessing pipeline with tokenization, stopword normalization, and TF-IDF n-gram vectorization feeding supervised Scikit-learn classifiers exposed via a Flask web interface.',
    impact: [
      'Benchmarked linear and ensemble NLP classifiers using cross-validated accuracy and F1 scoring.',
      'Deployed an interactive Flask web application returning instant credibility classifications on pasted headlines or articles.',
      'Packaged preprocessing and model artifacts together for deterministic training-to-inference parity.',
    ],
  },
];

/**
 * Strictly deduplicates projects by unique `id` to guarantee zero duplicates
 * across all tabs and views.
 */
export function deduplicateProjects(items: ProjectItem[]): ProjectItem[] {
  const seen = new Set<string>();
  const unique: ProjectItem[] = [];
  for (const item of items) {
    const key = item.id.trim().toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(item);
    }
  }
  return unique;
}

export const PROJECTS: ProjectItem[] = deduplicateProjects(RAW_PROJECTS);

export const SEED_CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-power-bi-udemy',
    title: 'Microsoft Power BI Desktop for Business Intelligence',
    issuer: 'Udemy',
    date: 'Oct 2025',
    status: 'Credential Verification Uploading Soon',
    source: 'seed',
  },
  {
    id: 'cert-sql-bootcamp-udemy',
    title: 'The Complete SQL Bootcamp',
    issuer: 'Udemy',
    date: 'Aug 2025',
    status: 'Credential Verification Uploading Soon',
    source: 'seed',
  },
  {
    id: 'cert-advanced-excel-udemy',
    title: 'Advanced Excel for Data Analysis',
    issuer: 'Udemy',
    date: 'Jun 2025',
    status: 'Credential Verification Uploading Soon',
    source: 'seed',
  },
];
