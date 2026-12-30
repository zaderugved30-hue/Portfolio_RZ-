import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Star, X } from 'lucide-react';
import { GitHubRepoMeta, ProjectItem } from '../data/portfolioData';
import { formatShortDate } from '../utils/githubSync';

interface ProjectModalProps {
  project: ProjectItem | null;
  githubMeta?: GitHubRepoMeta;
  onClose: () => void;
}

export function ProjectModal({ project, githubMeta, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  const updatedLabel = githubMeta ? formatShortDate(githubMeta.updatedAt) : '';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex justify-end"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="bg-surface-container border-l border-on-surface-variant/20 w-full max-w-xl h-full overflow-y-auto p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg shadow-2xl"
          >
            <div className="flex flex-col gap-gutter-lg">
              {/* Header */}
              <div className="flex items-start justify-between gap-gutter-md">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-mono-sm text-primary">
                      {project.categoryLabel}
                    </span>
                    {githubMeta && (
                      <>
                        <span className="text-on-surface-variant" aria-hidden="true">
                          ·
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-mono-sm text-on-surface-variant tabular-nums">
                          <Star className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                          <span>{githubMeta.stargazersCount}</span>
                        </span>
                        {updatedLabel && (
                          <>
                            <span className="text-on-surface-variant" aria-hidden="true">
                              ·
                            </span>
                            <span className="font-mono text-mono-sm text-on-surface-variant">
                              Updated {updatedLabel}
                            </span>
                          </>
                        )}
                      </>
                    )}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="font-headline text-headline-md text-on-surface mt-1.5"
                  >
                    {project.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="w-9 h-9 rounded bg-surface-container-high border border-on-surface-variant/20 text-on-surface-variant hover:text-on-surface flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Headline Metric */}
              <div className="bg-surface-container-low border border-secondary/30 rounded px-3.5 py-2.5 font-mono text-mono-md text-secondary tabular-nums">
                {project.metric}
              </div>

              {/* Problem */}
              <div className="flex flex-col gap-gutter-xs">
                <h4 className="font-headline text-title-md text-on-surface">
                  Problem
                </h4>
                <p className="font-body text-body-md text-on-surface-variant">
                  {project.problem}
                </p>
              </div>

              {/* Architecture / Approach */}
              <div className="flex flex-col gap-gutter-xs">
                <h4 className="font-headline text-title-md text-on-surface">
                  Architecture &amp; Approach
                </h4>
                <p className="font-body text-body-md text-on-surface-variant">
                  {project.approach}
                </p>
              </div>

              {/* Quantified Impact */}
              <div className="flex flex-col gap-gutter-xs">
                <h4 className="font-headline text-title-md text-on-surface">
                  Quantified Impact
                </h4>
                <ul className="flex flex-col gap-2 text-body-sm text-on-surface-variant">
                  {project.impact.map((line) => (
                    <li key={line} className="flex gap-2.5">
                      <span className="text-secondary shrink-0">•</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-col gap-gutter-xs">
                <h4 className="font-headline text-title-md text-on-surface">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-mono-sm text-on-surface bg-surface-container-high border border-on-surface-variant/15 px-2.5 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-end gap-gutter-sm pt-gutter-md border-t border-on-surface-variant/15">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded bg-surface-container-low border border-on-surface-variant/25 text-on-surface font-label text-label-md hover:border-on-surface-variant/50 transition-colors duration-state-change cursor-pointer"
              >
                Close
              </button>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded bg-cyan-400/15 border border-cyan-400/60 text-cyan-300 font-label text-label-md shadow-[0_0_18px_-5px_rgba(34,211,238,0.6)] hover:bg-cyan-400/25 transition-colors duration-state-change whitespace-nowrap"
                >
                  <span>Live Dashboard</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              )}
              <a
                href={githubMeta?.htmlUrl || project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-on-primary-container transition-colors duration-state-change whitespace-nowrap"
              >
                <span>View on GitHub</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
