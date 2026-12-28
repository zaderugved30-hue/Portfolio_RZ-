import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Star } from 'lucide-react';
import {
  GitHubRepoMeta,
  PROJECTS,
  ProjectFilter,
  ProjectItem,
} from '../data/portfolioData';
import { formatShortDate } from '../utils/githubSync';
import { handleGlassCardMouseMove } from '../utils/cardGlow';
import { CornerWebFiligree } from './HeroSpiderWeb';

interface ProjectsSectionProps {
  activeFilter: ProjectFilter;
  onFilterChange: (filter: ProjectFilter) => void;
  onSelectProject: (project: ProjectItem) => void;
  githubMeta: Record<string, GitHubRepoMeta>;
}

const ANALYST_COUNT = PROJECTS.filter((p) => p.category === 'analyst').length;
const ENGINEER_COUNT = PROJECTS.filter((p) => p.category === 'engineer').length;
const ML_COUNT = PROJECTS.filter((p) => p.category === 'ml').length;

const FILTER_TABS: { id: ProjectFilter; label: string; count: number }[] = [
  { id: 'analyst', label: 'Data Analyst', count: ANALYST_COUNT },
  { id: 'engineer', label: 'Data Engineer', count: ENGINEER_COUNT },
  { id: 'ml', label: 'ML Projects', count: ML_COUNT },
  { id: 'all', label: 'All Projects', count: PROJECTS.length },
];

export function ProjectsSection({
  activeFilter,
  onFilterChange,
  onSelectProject,
  githubMeta,
}: ProjectsSectionProps) {
  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  // Balanced grid: 2 columns when 2 or 4 cards, 3 columns when 3 or 9 cards (zero orphans)
  const useTwoColumnGrid =
    visibleProjects.length === 2 || visibleProjects.length === 4;
  const gridColsClass = useTwoColumnGrid
    ? 'grid-cols-1 md:grid-cols-2'
    : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id="projects"
      className="relative max-w-[1200px] mx-auto px-gutter-md lg:px-gutter-lg py-16 md:py-20"
    >
      {/* Ambient diffused radial spotlight behind header */}
      <div
        aria-hidden="true"
        className="ambient-spotlight-cyan absolute -top-6 inset-x-0 h-80 pointer-events-none"
      />

      <div className="relative flex flex-col gap-gutter-xl">
        {/* Header + Segmented Tab Switcher with sliding pill indicator */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="inline-flex items-center self-start px-3 py-1 rounded-full bg-primary-container/50 border border-primary/30 font-mono text-[11px] tracking-wider text-primary">
              PORTFOLIO WORK
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Featured Projects
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-xl">
              End-to-end profitability suites, payment reconciliation pipelines, and streaming ML systems.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Project categories"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-md bg-surface-container/90 backdrop-blur-md border border-on-surface-variant/15 self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="projects-grid"
                  onClick={() => onFilterChange(tab.id)}
                  className={`relative px-3.5 py-2 rounded font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isSelected
                      ? 'text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeProjectTab"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded bg-primary shadow-[0_0_20px_-6px_rgba(34,211,238,0.6)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5 tabular-nums">
                    <span>{tab.label}</span>
                    <span
                      className={
                        isSelected ? 'text-on-primary/80' : 'text-on-surface-variant/75'
                      }
                    >
                      ({tab.count})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced Responsive Deduplicated Project Grid */}
        <motion.div
          layout
          id="projects-grid"
          role="tabpanel"
          aria-labelledby={`tab-${activeFilter}`}
          className={`grid ${gridColsClass} gap-gutter-lg items-stretch`}
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => {
              const meta = project.repoSlug
                ? githubMeta[project.repoSlug.toLowerCase()]
                : undefined;
              const updatedLabel = meta ? formatShortDate(meta.updatedAt) : '';

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  onMouseMove={handleGlassCardMouseMove}
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className="group relative overflow-hidden glass-card h-full rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <CornerWebFiligree corner="tr" />
                  <div className="relative z-10 flex flex-col gap-gutter-md">
                    <header className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-mono text-mono-sm text-primary bg-primary-container/60 border border-primary/25 px-2.5 py-1 rounded">
                        {project.categoryLabel}
                      </span>
                      <div className="flex items-center gap-2">
                        {meta && meta.stargazersCount > 0 && (
                          <span
                            title={`${meta.stargazersCount} GitHub stars`}
                            className="inline-flex items-center gap-1 font-mono text-mono-sm text-on-surface-variant tabular-nums"
                          >
                            <Star className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                            <span>{meta.stargazersCount}</span>
                          </span>
                        )}
                        <a
                          href={meta?.htmlUrl || project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`${project.title} on GitHub`}
                          className="text-on-surface-variant hover:text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded p-0.5"
                        >
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        </a>
                      </div>
                    </header>

                    <div className="flex flex-col gap-gutter-xs">
                      <h3 className="font-headline text-title-lg text-on-surface text-pretty">
                        {project.title}
                      </h3>
                      <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                        {project.description}
                      </p>
                    </div>

                    <div className="bg-surface-container-low/90 border border-secondary/35 rounded px-3 py-2">
                      <span className="font-mono text-mono-md text-secondary tabular-nums">
                        {project.metric}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-mono-sm text-on-surface-variant bg-surface-container-high/90 border border-on-surface-variant/10 px-2 py-0.5 rounded whitespace-nowrap"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <footer className="relative z-10 pt-gutter-sm border-t border-on-surface-variant/15 flex items-center justify-between gap-gutter-sm">
                    <span className="font-mono text-[11px] text-on-surface-variant truncate">
                      {meta
                        ? [meta.language, updatedLabel ? `Updated ${updatedLabel}` : '']
                            .filter(Boolean)
                            .join(' · ') || 'GitHub Repo'
                        : 'GitHub Repository'}
                    </span>
                    <span className="font-label text-label-md text-primary whitespace-nowrap">
                      Case Study →
                    </span>
                  </footer>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
