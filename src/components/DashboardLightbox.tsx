import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { DashboardPreview } from './DashboardPreview';

interface DashboardLightboxProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function DashboardLightbox({ project, onClose }: DashboardLightboxProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[60] bg-[#050810]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-5xl rounded-2xl bg-[#0B1120]/96 border border-cyan-400/30 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.95),0_0_50px_-22px_rgba(34,211,238,0.35)] overflow-hidden flex flex-col max-h-[92vh]"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-800/80 flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                    {project.categoryLabel}
                  </span>
                  <span className="text-slate-600" aria-hidden="true">•</span>
                  <span className="font-mono text-[11px] text-slate-400 truncate">
                    {project.metric}
                  </span>
                </div>
                <h3
                  id="lightbox-title"
                  className="text-lg sm:text-xl font-bold text-white truncate"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close dashboard preview"
                className="w-9 h-9 rounded-lg bg-[#070B14] border border-slate-700/80 text-slate-300 hover:text-white hover:border-cyan-400/60 flex items-center justify-center shrink-0 cursor-pointer transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* High-Resolution 16:9 Preview Surface */}
            <div className="relative w-full aspect-video max-h-[60vh] bg-[#070B14] border-b border-slate-800/80 overflow-hidden">
              <DashboardPreview project={project} objectFit="contain" />
            </div>

            {/* Footer: Tech Tags + GitHub & Live Dashboard Links */}
            <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#070B14]/70">
              <div className="flex flex-wrap items-center gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] text-slate-200 bg-[#0F172A] border border-slate-700/70 px-2.5 py-1 rounded-md whitespace-nowrap"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F172A] border border-slate-700/80 text-slate-100 hover:border-cyan-400/60 hover:text-cyan-300 text-xs font-semibold transition whitespace-nowrap"
                >
                  <Github className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-400 to-emerald-400 text-[#05141A] text-xs font-semibold shadow-[0_0_24px_-6px_rgba(34,211,238,0.65)] hover:brightness-110 transition whitespace-nowrap"
                  >
                    <span>Live Dashboard</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
