import { CalendarCheck, Download, ExternalLink, FileText, Layers, Target } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { handleGlassCardMouseMove } from '../utils/cardGlow';
import { CornerWebFiligree } from './HeroSpiderWeb';

function renderHighlightIcon(icon: 'layers' | 'target' | 'calendar') {
  const className = 'w-4 h-4 text-primary shrink-0';
  switch (icon) {
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'target':
      return <Target className={className} aria-hidden="true" />;
    case 'calendar':
      return <CalendarCheck className={className} aria-hidden="true" />;
  }
}

export function ResumeSection() {
  return (
    <section
      id="resume"
      className="relative max-w-[1200px] mx-auto px-gutter-md lg:px-gutter-lg py-16 md:py-20"
    >
      {/* Ambient diffused radial spotlight */}
      <div
        aria-hidden="true"
        className="ambient-spotlight-cyan absolute inset-x-0 top-0 h-80 pointer-events-none"
      />

      <div
        onMouseMove={handleGlassCardMouseMove}
        className="group glass-card relative overflow-hidden rounded-xl p-gutter-lg lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
      >
        <CornerWebFiligree corner="tr" />
        {/* Left Side (7 cols): Structured ATS Resume Snapshot */}
        <div className="relative z-10 lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-primary-container/50 border border-primary/30 font-mono text-[11px] tracking-wider text-primary">
              ATS-OPTIMIZED CURRICULUM VITAE
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Resume
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-xl">
              Ready for immediate Data Analyst, BI Analyst, and SQL Analyst opportunities across India.
            </p>
          </div>

          <ul className="flex flex-col gap-gutter-sm">
            {PROFILE.resumeHighlights.map((item) => (
              <li
                key={item.label}
                className="flex items-start gap-3.5 p-3.5 rounded-lg bg-surface-container-low/85 border border-on-surface-variant/15"
              >
                <div className="w-9 h-9 rounded-md bg-primary-container/55 border border-primary/30 flex items-center justify-center shrink-0">
                  {renderHighlightIcon(item.icon)}
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-mono text-[11px] text-primary tracking-wide">
                    {item.label}
                  </span>
                  <span className="font-body text-body-md text-on-surface">
                    {item.value}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side (5 cols): Direct Conversion Document Card */}
        <div className="relative z-10 lg:col-span-5">
          <div className="relative rounded-lg bg-gradient-to-b from-surface-container-high/90 to-surface-container-lowest/95 border border-primary/35 shadow-[0_0_38px_-14px_rgba(34,211,238,0.4)] p-gutter-lg flex flex-col items-center text-center gap-gutter-md">
            <div className="w-16 h-16 rounded-xl bg-primary-container/65 border border-primary/45 shadow-[0_0_24px_-8px_rgba(34,211,238,0.5)] flex items-center justify-center">
              <FileText className="w-8 h-8 text-primary" aria-hidden="true" />
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-mono text-mono-md text-on-surface font-semibold break-all">
                {PROFILE.defaultResumeFilename}
              </span>
              <span className="font-mono text-[11px] text-secondary">
                {PROFILE.name} • Data Analyst • ATS PDF
              </span>
            </div>

            <div className="w-full flex flex-col gap-3 pt-gutter-xs">
              <a
                href="./Rugved_Zade_Resume.pdf"
                download="Rugved_Zade_Resume.pdf"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg shadow-[0_0_26px_-6px_rgba(34,211,238,0.65)] hover:bg-on-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>

              <a
                href="./Rugved_Zade_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-surface-container/70 border border-on-surface-variant/25 text-on-surface font-label text-label-md hover:border-primary hover:text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Preview in New Tab</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
