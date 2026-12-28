import { useReducedMotion } from 'framer-motion';
import { CornerWebFiligree } from './HeroSpiderWeb';
import { SectionHeaderBar } from './SectionHeaderBar';

interface OrbitalNode {
  id: string;
  label: string;
  accent: string;
  tooltip?: string;
  begin: string;
  staticX: number;
  staticY: number;
}

const ORBIT_PATH =
  'M 362 160 A 154 104 0 1 1 54 160 A 154 104 0 1 1 362 160';
const ORBIT_DURATION_SEC = 28;

// 6 nodes strictly spaced 60° apart along the same ellipse so they never collide
const ORBIT_NODES: OrbitalNode[] = [
  {
    id: 'sql',
    label: 'SQL',
    accent: '#22D3EE',
    begin: '0s',
    staticX: 362,
    staticY: 160,
  },
  {
    id: 'pbi',
    label: 'PBI',
    accent: '#22D3EE',
    begin: `-${(ORBIT_DURATION_SEC * 1) / 6}s`,
    staticX: 285,
    staticY: 250,
  },
  {
    id: 'stats',
    label: 'STATS',
    accent: '#10B981',
    tooltip: 'Statistics',
    begin: `-${(ORBIT_DURATION_SEC * 2) / 6}s`,
    staticX: 131,
    staticY: 250,
  },
  {
    id: 'py',
    label: 'PY',
    accent: '#10B981',
    begin: `-${(ORBIT_DURATION_SEC * 3) / 6}s`,
    staticX: 54,
    staticY: 160,
  },
  {
    id: 'xls',
    label: 'XLS',
    accent: '#22D3EE',
    begin: `-${(ORBIT_DURATION_SEC * 4) / 6}s`,
    staticX: 131,
    staticY: 70,
  },
  {
    id: 'ml',
    label: 'ML',
    accent: '#10B981',
    tooltip: 'Machine Learning',
    begin: `-${(ORBIT_DURATION_SEC * 5) / 6}s`,
    staticX: 285,
    staticY: 70,
  },
];

function OrbitalAnalyticsDiagram() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative mt-8 w-full max-w-[400px] mx-auto lg:mx-0 select-none overflow-visible">
      {/* Subtle backing glow */}
      <div
        aria-hidden="true"
        className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.14),rgba(52,211,153,0.06)_52%,transparent_75%)] blur-2xl pointer-events-none"
      />

      <svg
        viewBox="0 0 416 320"
        fill="none"
        className="relative w-full h-auto overflow-visible"
        role="img"
        aria-label="Orbital analytics diagram featuring SQL, Power BI, Statistics, Python, Excel, and Machine Learning orbiting Data Analytics"
      >
        <defs>
          <linearGradient id="orbitalRingCyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#94A3B8" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="orbitalCenterFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#070B14" />
          </linearGradient>
          <filter id="orbitalGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Crosshair subtle axis lines */}
        <line x1="20" y1="160" x2="396" y2="160" stroke="#334155" strokeOpacity="0.3" strokeDasharray="3 5" />
        <line x1="208" y1="20" x2="208" y2="300" stroke="#334155" strokeOpacity="0.3" strokeDasharray="3 5" />

        {/* Concentric elliptical orbital rings */}
        <ellipse
          cx="208"
          cy="160"
          rx="154"
          ry="104"
          stroke="url(#orbitalRingCyan)"
          strokeWidth="1.25"
        />
        <ellipse
          cx="208"
          cy="160"
          rx="118"
          ry="82"
          stroke="#94A3B8"
          strokeOpacity="0.2"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <ellipse
          cx="208"
          cy="160"
          rx="80"
          ry="80"
          stroke="#22D3EE"
          strokeOpacity="0.16"
          strokeWidth="1"
        />

        {/* Center Glowing Circle: DATA / ANALYTICS */}
        <circle
          cx="208"
          cy="160"
          r="50"
          fill="url(#orbitalCenterFill)"
          stroke="url(#orbitalRingCyan)"
          strokeWidth="1.6"
          filter="url(#orbitalGlow)"
        />
        <circle
          cx="208"
          cy="160"
          r="43"
          stroke="#34D399"
          strokeOpacity="0.25"
          strokeWidth="0.75"
          strokeDasharray="2 4"
        />
        <text
          x="208"
          y="156"
          textAnchor="middle"
          fill="#F8FAFC"
          fontSize="11.5"
          fontWeight="600"
          letterSpacing="2"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          DATA
        </text>
        <text
          x="208"
          y="172"
          textAnchor="middle"
          fill="#34D399"
          fontSize="9"
          fontWeight="500"
          letterSpacing="1.6"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          ANALYTICS
        </text>

        {/* 6 Uniform Orbiting Mono Pills (SQL, PBI, STATS, PY, XLS, ML) */}
        {ORBIT_NODES.map((node) => (
          <g
            key={node.id}
            transform={
              prefersReducedMotion
                ? `translate(${node.staticX}, ${node.staticY})`
                : undefined
            }
            className={node.tooltip ? 'cursor-help' : 'cursor-default'}
          >
            {node.tooltip && <title>{node.tooltip}</title>}
            {!prefersReducedMotion && (
              <animateMotion
                dur={`${ORBIT_DURATION_SEC}s`}
                begin={node.begin}
                repeatCount="indefinite"
                path={ORBIT_PATH}
              />
            )}
            <rect
              x="-34"
              y="-13"
              width="68"
              height="26"
              rx="13"
              fill="#0B1120"
              stroke={node.accent}
              strokeOpacity="0.72"
              strokeWidth="1.25"
              filter="url(#orbitalGlow)"
            />
            <circle cx="-21" cy="0" r="2.5" fill={node.accent} />
            <text
              x="5"
              y="3.8"
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize="10.5"
              fontWeight="600"
              letterSpacing="0.8"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function SummarySection() {
  return (
    <section
      id="summary"
      className="relative max-w-[1200px] mx-auto px-gutter-md lg:px-gutter-lg py-16 md:py-20 scroll-mt-20"
    >
      {/* Ambient radial spotlight */}
      <div
        aria-hidden="true"
        className="ambient-spotlight-cyan absolute -top-6 inset-x-0 h-80 pointer-events-none"
      />

      <div className="relative flex flex-col gap-10">
        <SectionHeaderBar label="01 / SUMMARY" />

        {/* 2-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column (5 cols): Editorial display hook + Orbital Analytics Diagram */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <span className="font-mono text-xs text-emerald-400 tracking-wider mb-3">
              A little about me
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
              <span className="block text-white">Data meets</span>
              <span className="block bg-gradient-to-r from-[#22D3EE] to-[#34D399] bg-clip-text text-transparent">
                decisions.
              </span>
            </h2>

            <OrbitalAnalyticsDiagram />
          </div>

          {/* Right Column (7 cols): Unified Plus Jakarta Sans Editorial Summary */}
          <div className="group relative overflow-hidden glass-card rounded-2xl p-7 sm:p-9 lg:col-span-7">
            <CornerWebFiligree corner="tr" />

            <div className="relative z-10">
              <p className="text-2xl sm:text-[26px] font-bold leading-snug text-white mb-6 text-pretty">
                Turning complex datasets into{' '}
                <span className="bg-gradient-to-r from-[#22D3EE] to-[#34D399] bg-clip-text text-transparent">
                  clear KPIs, clean models, and actionable insights.
                </span>
              </p>

              <div className="text-[15.5px] leading-[1.75] text-slate-300 font-normal space-y-4">
                <p>
                  Aspiring{' '}
                  <strong className="text-white font-semibold">Data Analyst</strong>{' '}
                  with a strong foundation in Computer Science and Big Data Analytics, passionate about turning raw financial, e-commerce, and operational datasets into clear business decisions.
                </p>

                <p>
                  Hands-on with{' '}
                  <strong className="text-white font-semibold">
                    SQL, Python (Pandas, NumPy), Power BI (DAX), and Advanced Excel (Power Query)
                  </strong>{' '}
                  across payment reconciliation, profitability analytics, and lending risk projects. Skilled in end-to-end data cleaning, exploratory data analysis (EDA), statistical analysis, and interactive KPI dashboarding to uncover revenue leaks and growth trends.
                </p>

                <p>
                  Ready to bring structured problem-solving, clean reporting workflows, and immediate analytical impact to a data-driven team.
                </p>
              </div>

              {/* 2-Column Quick-Highlight Strip */}
              <div className="border-t border-slate-800/80 pt-6 mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-[10.5px] tracking-[0.18em] text-emerald-400 uppercase">
                    FOCUS
                  </span>
                  <span className="text-[15px] font-semibold text-white">
                    Analytics, BI &amp; Reconciliation
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    SQL • Python • Power BI • Excel • ML &amp; Statistics
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="font-mono text-[10.5px] tracking-[0.18em] text-emerald-400 uppercase">
                    CURRENT PROGRAMME
                  </span>
                  <span className="text-[15px] font-semibold text-white">
                    PG Certificate • Big Data Analytics
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    C-DAC, Mumbai
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
