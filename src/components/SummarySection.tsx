import { BarChart3, Database, Scale } from 'lucide-react';
import { CornerWebFiligree } from './HeroSpiderWeb';
import { handleGlassCardMouseMove } from '../utils/cardGlow';

const VALUE_PILLARS = [
  {
    id: 'reconciliation',
    icon: Scale,
    title: 'Financial & Ops Reconciliation',
    description:
      'Multi-source matching, MDR auditing, margin & unit-economics analysis.',
  },
  {
    id: 'pipelines',
    icon: Database,
    title: 'SQL & Automated Pipelines',
    description:
      'PostgreSQL/MySQL schema modeling, Python ETL, API ingestion workflows.',
  },
  {
    id: 'bi',
    icon: BarChart3,
    title: 'Executive BI & Storytelling',
    description:
      'Interactive Power BI (DAX) & Excel KPI dashboards built for rapid decisions.',
  },
];

export function SummarySection() {
  return (
    <section
      id="summary"
      className="relative max-w-[1200px] mx-auto px-gutter-md lg:px-gutter-lg py-16 md:py-20 scroll-mt-20"
    >
      {/* Ambient radial spotlights */}
      <div
        aria-hidden="true"
        className="ambient-spotlight-cyan absolute -top-6 inset-x-0 h-72 pointer-events-none"
      />

      <div className="relative flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-sm">
          <span className="inline-flex items-center self-start px-3 py-1 rounded-full bg-primary-container/50 border border-primary/30 font-mono text-[11px] tracking-wider text-primary">
            EXECUTIVE PROFILE • ATS SUMMARY
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            Professional Summary
          </h2>
        </div>

        {/* Main Glass Card with top-right hover-illuminating web filigree */}
        <article
          onMouseMove={handleGlassCardMouseMove}
          className="glass-card group relative overflow-hidden rounded-xl p-7 sm:p-9 lg:p-10"
        >
          <CornerWebFiligree corner="tr" />
          <p className="relative z-10 font-body text-body-md sm:text-body-lg lg:text-[18px] leading-relaxed text-on-surface/90 text-pretty max-w-4xl">
            Aspiring Data Analyst with a strong foundation in Computer Science and Big Data Analytics, passionate about turning raw financial, e-commerce, and operational datasets into clear business decisions. Hands-on with{' '}
            <span className="text-slate-100 font-medium">SQL</span>,{' '}
            <span className="text-slate-100 font-medium">Python (Pandas, NumPy)</span>,{' '}
            <span className="text-slate-100 font-medium">Power BI (DAX)</span>, and{' '}
            <span className="text-slate-100 font-medium">Advanced Excel (Power Query)</span>{' '}
            across payment reconciliation, profitability analytics, and lending risk projects. Skilled in end-to-end data cleaning, exploratory data analysis (EDA), statistical analysis, and interactive KPI dashboarding to uncover revenue leaks and growth trends. Ready to bring structured problem-solving, clean reporting workflows, and immediate analytical impact to a data-driven team.
          </p>
        </article>

        {/* 3-Column Core Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {VALUE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.id}
                onMouseMove={handleGlassCardMouseMove}
                className="glass-card group relative overflow-hidden rounded-lg p-gutter-lg flex flex-col gap-3 h-full"
              >
                <CornerWebFiligree corner="tr" />
                <div className="relative z-10 w-10 h-10 rounded-md bg-primary-container/55 border border-primary/30 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <h3 className="relative z-10 font-headline text-title-lg text-on-surface">
                  {pillar.title}
                </h3>
                <p className="relative z-10 font-body text-body-sm text-on-surface-variant text-pretty">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
