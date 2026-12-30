import { useState } from 'react';
import {
  BarChart3,
  Box,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Flame,
  GitBranch,
  Github,
  Layers,
  LineChart,
  MessageSquare,
  Radio,
  Server,
  Sigma,
  Terminal,
  Wrench,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { handleGlassCardMouseMove } from '../utils/cardGlow';
import { SectionHeaderBar } from './SectionHeaderBar';

type CustomGlyphId = 'sql' | 'powerbi' | 'excel' | 'seaborn' | 'statistics' | 'xgboost';

interface SkillBadge {
  name: string;
  devicon?: string;
  invert?: boolean;
  custom?: CustomGlyphId;
  lucide?: LucideIcon;
  lucideColor?: string;
  fallbackIcon: LucideIcon;
  fallbackColor: string;
}

interface SkillCategoryCard {
  id: string;
  title: string;
  subtitle: string;
  headerIcon: LucideIcon;
  headerAccent: string;
  skills: SkillBadge[];
}

const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

function CustomSkillGlyph({ id }: { id: CustomGlyphId }) {
  switch (id) {
    case 'sql':
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" aria-hidden="true">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="3" fill="#0B1120" stroke="#22D3EE" strokeWidth="1.6" />
          <path d="M4.5 5.5v13c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-13" fill="#0B1120" stroke="#22D3EE" strokeWidth="1.6" />
          <text
            x="12"
            y="15.4"
            textAnchor="middle"
            fill="#67E8F9"
            fontSize="6.4"
            fontWeight="700"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            SQL
          </text>
        </svg>
      );

    case 'powerbi':
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" aria-hidden="true">
          <rect x="3.5" y="11" width="4.4" height="9.5" rx="1.2" fill="#D97706" />
          <rect x="9.8" y="6.8" width="4.4" height="13.7" rx="1.2" fill="#F59E0B" />
          <rect x="16.1" y="3.2" width="4.4" height="17.3" rx="1.2" fill="#FDE047" />
        </svg>
      );

    case 'excel':
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" aria-hidden="true">
          <rect x="7" y="3.5" width="13.5" height="17" rx="2" fill="#065F46" stroke="#10B981" strokeWidth="1.2" />
          <line x1="12" y1="8.5" x2="18.5" y2="8.5" stroke="#34D399" strokeWidth="1.1" />
          <line x1="12" y1="12.5" x2="18.5" y2="12.5" stroke="#34D399" strokeWidth="1.1" />
          <line x1="12" y1="16.5" x2="18.5" y2="16.5" stroke="#34D399" strokeWidth="1.1" />
          <rect x="3" y="6" width="10.5" height="12" rx="1.8" fill="#10B981" />
          <path d="M5.7 9l5.1 6M10.8 9l-5.1 6" stroke="#052E22" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'seaborn':
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" aria-hidden="true">
          <path d="M2 18c3 0 4.5-9 8-9s5 9 8 9 3-4 4-4v5H2z" fill="#38BDF8" fillOpacity="0.45" />
          <path d="M2 18c2.8 0 5-12 9.5-12S17.5 18 22 18" fill="none" stroke="#22D3EE" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M2 18c3.2 0 6-6.5 10.5-6.5S18.5 18 22 18" fill="none" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'statistics':
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" aria-hidden="true">
          <line x1="2.5" y1="19" x2="21.5" y2="19" stroke="#334155" strokeWidth="1.2" strokeLinecap="round" />
          <path
            d="M3 19c3.2 0 4.6-12.5 9-12.5S17.8 19 21 19"
            fill="#22D3EE"
            fillOpacity="0.22"
            stroke="#22D3EE"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <line x1="12" y1="6.5" x2="12" y2="19" stroke="#67E8F9" strokeWidth="1.1" strokeDasharray="2 2" />
        </svg>
      );

    case 'xgboost':
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" aria-hidden="true">
          <line x1="12" y1="5.5" x2="6" y2="12.5" stroke="#22D3EE" strokeWidth="1.5" />
          <line x1="12" y1="5.5" x2="18" y2="12.5" stroke="#10B981" strokeWidth="1.5" />
          <line x1="6" y1="12.5" x2="3.8" y2="19" stroke="#22D3EE" strokeWidth="1.3" />
          <line x1="6" y1="12.5" x2="9.2" y2="19" stroke="#22D3EE" strokeWidth="1.3" />
          <line x1="18" y1="12.5" x2="15" y2="19" stroke="#10B981" strokeWidth="1.3" />
          <line x1="18" y1="12.5" x2="20.2" y2="19" stroke="#10B981" strokeWidth="1.3" />
          <circle cx="12" cy="5.2" r="2.7" fill="#22D3EE" />
          <circle cx="6" cy="12.5" r="2.3" fill="#0B1120" stroke="#22D3EE" strokeWidth="1.6" />
          <circle cx="18" cy="12.5" r="2.3" fill="#0B1120" stroke="#10B981" strokeWidth="1.6" />
          <circle cx="3.8" cy="19" r="1.8" fill="#10B981" />
          <circle cx="9.2" cy="19" r="1.8" fill="#22D3EE" />
          <circle cx="15" cy="19" r="1.8" fill="#22D3EE" />
          <circle cx="20.2" cy="19" r="1.8" fill="#10B981" />
        </svg>
      );
  }
}

function SkillBadgeIcon({ skill }: { skill: SkillBadge }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (skill.custom) {
    return <CustomSkillGlyph id={skill.custom} />;
  }

  if (skill.lucide) {
    const Icon = skill.lucide;
    return (
      <Icon
        className="w-[18px] h-[18px] shrink-0"
        style={{ color: skill.lucideColor || '#22D3EE' }}
        aria-hidden="true"
      />
    );
  }

  if (skill.devicon && !imgFailed) {
    return (
      <img
        src={`${DEVICON_BASE}/${skill.devicon}/${skill.devicon}-original.svg`}
        alt=""
        width={18}
        height={18}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`w-[18px] h-[18px] object-contain shrink-0 ${
          skill.invert ? 'invert brightness-125' : ''
        }`}
      />
    );
  }

  const Fallback = skill.fallbackIcon;
  return (
    <Fallback
      className="w-[18px] h-[18px] shrink-0"
      style={{ color: skill.fallbackColor }}
      aria-hidden="true"
    />
  );
}

const SKILL_CARDS: SkillCategoryCard[] = [
  {
    id: 'analyst-bi',
    title: 'Data Analyst & BI',
    subtitle: 'Querying, EDA, statistical analysis & executive dashboards',
    headerIcon: BarChart3,
    headerAccent: 'text-cyan-400',
    skills: [
      { name: 'Python', devicon: 'python', fallbackIcon: Terminal, fallbackColor: '#FACC15' },
      { name: 'SQL', custom: 'sql', fallbackIcon: Database, fallbackColor: '#22D3EE' },
      { name: 'MySQL', devicon: 'mysql', fallbackIcon: Database, fallbackColor: '#38BDF8' },
      { name: 'PostgreSQL', devicon: 'postgresql', fallbackIcon: Database, fallbackColor: '#60A5FA' },
      { name: 'Power BI', custom: 'powerbi', fallbackIcon: BarChart3, fallbackColor: '#FBBF24' },
      { name: 'Excel', custom: 'excel', fallbackIcon: Layers, fallbackColor: '#10B981' },
      { name: 'Pandas', devicon: 'pandas', fallbackIcon: Layers, fallbackColor: '#A78BFA' },
      { name: 'NumPy', devicon: 'numpy', fallbackIcon: Sigma, fallbackColor: '#38BDF8' },
      { name: 'Matplotlib', devicon: 'matplotlib', fallbackIcon: LineChart, fallbackColor: '#34D399' },
      { name: 'Seaborn', custom: 'seaborn', fallbackIcon: LineChart, fallbackColor: '#22D3EE' },
      { name: 'Statistics', custom: 'statistics', fallbackIcon: Sigma, fallbackColor: '#22D3EE' },
    ],
  },
  {
    id: 'engineering-bigdata',
    title: 'Data Engineering & Big Data',
    subtitle: 'Distributed compute, streaming pipelines & API serving',
    headerIcon: Workflow,
    headerAccent: 'text-emerald-400',
    skills: [
      { name: 'PySpark', devicon: 'apachespark', fallbackIcon: Flame, fallbackColor: '#FB923C' },
      { name: 'Apache Kafka', devicon: 'apachekafka', invert: true, fallbackIcon: Radio, fallbackColor: '#E2E8F0' },
      { name: 'Hadoop', devicon: 'hadoop', fallbackIcon: Server, fallbackColor: '#FACC15' },
      { name: 'Docker', devicon: 'docker', fallbackIcon: Box, fallbackColor: '#38BDF8' },
      { name: 'Flask', devicon: 'flask', invert: true, fallbackIcon: Server, fallbackColor: '#E2E8F0' },
      { name: 'Streamlit', devicon: 'streamlit', fallbackIcon: Flame, fallbackColor: '#FB7185' },
    ],
  },
  {
    id: 'ml-ai',
    title: 'Machine Learning & AI',
    subtitle: 'Predictive modeling, tree ensembles & risk scoring',
    headerIcon: Cpu,
    headerAccent: 'text-cyan-400',
    skills: [
      { name: 'Scikit-learn', devicon: 'scikitlearn', fallbackIcon: Cpu, fallbackColor: '#FB923C' },
      { name: 'XGBoost', custom: 'xgboost', fallbackIcon: Cpu, fallbackColor: '#22D3EE' },
      { name: 'EDA & Modeling', lucide: LineChart, lucideColor: '#22D3EE', fallbackIcon: LineChart, fallbackColor: '#22D3EE' },
      { name: 'NLP & Risk Scoring', lucide: BrainCircuit, lucideColor: '#10B981', fallbackIcon: BrainCircuit, fallbackColor: '#10B981' },
    ],
  },
  {
    id: 'dev-tools',
    title: 'Developer & Workflow Tools',
    subtitle: 'Version control, notebooks, Linux & collaboration',
    headerIcon: Wrench,
    headerAccent: 'text-emerald-400',
    skills: [
      { name: 'Git', devicon: 'git', fallbackIcon: GitBranch, fallbackColor: '#F97316' },
      { name: 'GitHub', devicon: 'github', invert: true, fallbackIcon: Github, fallbackColor: '#F8FAFC' },
      { name: 'Jupyter', devicon: 'jupyter', fallbackIcon: Code2, fallbackColor: '#F97316' },
      { name: 'VS Code', devicon: 'vscode', fallbackIcon: Code2, fallbackColor: '#38BDF8' },
      { name: 'Linux / Ubuntu', devicon: 'linux', fallbackIcon: Terminal, fallbackColor: '#FDE047' },
      { name: 'Slack', devicon: 'slack', fallbackIcon: MessageSquare, fallbackColor: '#A78BFA' },
    ],
  },
];

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative max-w-[1200px] mx-auto px-gutter-md lg:px-gutter-lg py-16 md:py-20 scroll-mt-20"
    >
      {/* Ambient diffused radial spotlight behind header */}
      <div
        aria-hidden="true"
        className="ambient-spotlight-indigo absolute -top-6 inset-x-0 h-72 pointer-events-none"
      />

      <div className="relative flex flex-col gap-gutter-sm mb-10">
        <SectionHeaderBar label="02 / SKILLS" className="mb-3" />
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
          Core Tech Stack
        </h2>
        <p className="font-body text-body-md text-on-surface-variant max-w-2xl">
          Deduplicated production toolkit spanning analytics, big data engineering, machine learning, and developer workflows.
        </p>
      </div>

      {/* Clean 2x2 Grid of Icon-Rich Dark Obsidian Glass Category Cards */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {SKILL_CARDS.map((card) => {
          const HeaderIcon = card.headerIcon;
          return (
            <article
              key={card.id}
              onMouseMove={handleGlassCardMouseMove}
              className="glass-card bg-[#0B1120]/85 border border-slate-800/90 rounded-2xl p-6 flex flex-col gap-5 h-full"
            >
              <header className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#070B14]/90 border border-slate-700/80 flex items-center justify-center shrink-0">
                  <HeaderIcon className={`w-5 h-5 ${card.headerAccent}`} aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <h3 className="font-headline text-lg font-bold text-white">
                    {card.title}
                  </h3>
                  <p className="font-body text-xs text-slate-400">
                    {card.subtitle}
                  </p>
                </div>
              </header>

              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-2.5">
                {card.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#070B14]/90 border border-slate-700/70 hover:border-cyan-400/70 transition text-[13.5px] font-medium text-slate-100 whitespace-nowrap"
                  >
                    <SkillBadgeIcon skill={skill} />
                    <span>{skill.name}</span>
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
