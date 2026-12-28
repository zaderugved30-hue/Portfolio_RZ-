import { BarChart3, Cpu, Workflow } from 'lucide-react';
import { SKILL_GROUPS, SkillGroup } from '../data/portfolioData';
import { handleGlassCardMouseMove } from '../utils/cardGlow';

function renderSkillIcon(icon: SkillGroup['icon']) {
  const className = 'w-5 h-5 text-primary shrink-0';
  switch (icon) {
    case 'analytics':
      return <BarChart3 className={className} aria-hidden="true" />;
    case 'engineering':
      return <Workflow className={className} aria-hidden="true" />;
    case 'ml':
      return <Cpu className={className} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative max-w-[1200px] mx-auto px-gutter-md lg:px-gutter-lg py-16 md:py-20"
    >
      {/* Ambient diffused radial spotlight behind header */}
      <div
        aria-hidden="true"
        className="ambient-spotlight-indigo absolute -top-6 inset-x-0 h-72 pointer-events-none"
      />

      <div className="relative flex flex-col gap-gutter-sm mb-gutter-xl">
        <span className="inline-flex items-center self-start px-3 py-1 rounded-full bg-primary-container/50 border border-primary/30 font-mono text-[11px] tracking-wider text-primary">
          TECHNICAL CAPABILITIES
        </span>
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
          Core Tech Stack
        </h2>
        <p className="font-body text-body-md text-on-surface-variant max-w-2xl">
          Deduplicated production toolkit spanning analytics, data engineering, and applied machine learning.
        </p>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        {SKILL_GROUPS.map((group) => (
          <article
            key={group.id}
            onMouseMove={handleGlassCardMouseMove}
            className="glass-card h-full rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
          >
            <header className="flex items-start justify-between gap-gutter-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-primary-container/55 border border-primary/30 flex items-center justify-center shrink-0">
                  {renderSkillIcon(group.icon)}
                </div>
                <div>
                  <h3 className="font-headline text-title-lg text-on-surface">
                    {group.title}
                  </h3>
                  <p className="font-body text-[12px] text-on-surface-variant">
                    {group.subtitle}
                  </p>
                </div>
              </div>
            </header>

            <div className="pt-gutter-sm border-t border-on-surface-variant/15 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="font-mono text-mono-sm text-on-surface bg-surface-container-high/90 border border-on-surface-variant/15 px-2.5 py-1 rounded whitespace-nowrap"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
