import { GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { handleGlassCardMouseMove } from '../utils/cardGlow';
import { CornerWebFiligree } from './HeroSpiderWeb';

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative max-w-[1200px] mx-auto px-gutter-md lg:px-gutter-lg py-16 md:py-20"
    >
      {/* Ambient diffused radial spotlight behind header */}
      <div
        aria-hidden="true"
        className="ambient-spotlight-indigo absolute -top-6 left-0 right-0 h-72 pointer-events-none"
      />

      <div className="relative flex flex-col gap-gutter-sm mb-gutter-xl">
        <span className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-primary-container/50 border border-primary/30 font-mono text-[11px] tracking-wider text-primary">
          ACADEMIC BACKGROUND
        </span>
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
          Education
        </h2>
        <p className="font-body text-body-md text-on-surface-variant max-w-2xl">
          Structured foundation in Computer Science, Information Technology, and Big Data Analytics.
        </p>
      </div>

      {/* Connected 3-column desktop card grid / vertical stack on mobile */}
      <div className="relative">
        {/* Subtle horizontal timeline connector behind desktop cards */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-11 left-12 right-12 h-[1px] bg-gradient-to-r from-primary/40 via-primary/25 to-secondary/35 pointer-events-none"
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {PROFILE.education.map((edu) => (
            <article
              key={edu.id}
              onMouseMove={handleGlassCardMouseMove}
              className="group relative overflow-hidden glass-card rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md h-full"
            >
              <CornerWebFiligree corner="tr" />
              <div className="relative z-10 flex flex-col gap-gutter-md">
                <header className="flex items-start justify-between gap-gutter-sm">
                  <div className="w-11 h-11 rounded-md bg-primary-container/55 border border-primary/30 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[11px] tabular-nums whitespace-nowrap ${
                      edu.inProgress
                        ? 'bg-secondary-container/55 border-secondary/40 text-secondary'
                        : 'bg-surface-container-high border-on-surface-variant/20 text-on-surface-variant'
                    }`}
                  >
                    {edu.inProgress && (
                      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary" />
                      </span>
                    )}
                    <span>{edu.duration}</span>
                  </span>
                </header>

                <div className="flex flex-col gap-1.5">
                  <h3 className="font-headline text-title-lg text-on-surface text-pretty">
                    {edu.program}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {edu.institution}
                  </p>
                </div>

                {edu.scoreHighlight ? (
                  <div className="inline-flex items-center self-start px-3 py-1 rounded bg-secondary-container/45 border border-secondary/35 font-mono text-mono-sm text-secondary tabular-nums">
                    {edu.scoreHighlight}
                  </div>
                ) : (
                  <div className="inline-flex items-center self-start px-3 py-1 rounded bg-primary-container/40 border border-primary/30 font-mono text-mono-sm text-primary">
                    In Progress
                  </div>
                )}
              </div>

              <div className="relative z-10 pt-gutter-sm border-t border-on-surface-variant/15 flex flex-wrap gap-1.5">
                {edu.focusPills.map((pill) => (
                  <span
                    key={pill}
                    className="font-mono text-[11px] text-on-surface-variant bg-surface-container-high/90 border border-on-surface-variant/15 px-2 py-0.5 rounded whitespace-nowrap"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
