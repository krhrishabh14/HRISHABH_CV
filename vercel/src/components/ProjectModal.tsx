import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { PROJECTS_DATA } from '../data/portfolioData';
import { X, ExternalLink, Github, Layers, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject?: (project: Project) => void;
}

const STATUS_BADGE: Record<Project['status'], string> = {
  'Live Beta':
    'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-300/70 dark:border-emerald-700/60',
  'Open Source':
    'bg-[#f5eef9] dark:bg-[#412653] text-[#412653] dark:text-[#d174d2] border-[#d174d2]/50 dark:border-[#d174d2]/50',
  'In Progress':
    'bg-amber-50 dark:bg-amber-950/35 text-amber-800 dark:text-amber-300 border-amber-300/70 dark:border-amber-700/60',
};

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onSelectProject,
}) => {
  const currentIndex = project
    ? PROJECTS_DATA.findIndex((p) => p.id === project.id)
    : -1;

  const prevProject =
    currentIndex >= 0
      ? PROJECTS_DATA[(currentIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length]
      : null;
  const nextProject =
    currentIndex >= 0
      ? PROJECTS_DATA[(currentIndex + 1) % PROJECTS_DATA.length]
      : null;

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && prevProject && onSelectProject) {
        onSelectProject(prevProject);
      } else if (e.key === 'ArrowRight' && nextProject && onSelectProject) {
        onSelectProject(nextProject);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, prevProject, nextProject, onSelectProject]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md overflow-y-auto"
        >
          <motion.div
            key={project.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white dark:bg-[#3f567f] border-2 border-[#d174d2]/40 dark:border-white/30 rounded-2xl shadow-2xl overflow-hidden relative my-8"
          >
            {/* Header Bar */}
            <div className="p-5 bg-[#f5f1f8] dark:bg-[#372047] border-b border-[#dfd2e8] dark:border-white/20 flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white dark:bg-[#352046] text-[#412653] dark:text-[#d174d2] border border-[#d174d2]/40 dark:border-white/30 font-bold shadow-xs">
                    {project.category}
                  </span>
                  <span
                    className={`text-[9px] font-mono px-2 py-0.5 rounded border font-semibold ${STATUS_BADGE[project.status]}`}
                  >
                    {project.status}
                  </span>
                  {currentIndex >= 0 && (
                    <span className="text-[9px] font-mono text-[#56476d] dark:text-white/75">
                      {currentIndex + 1} / {PROJECTS_DATA.length}
                    </span>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="text-xl font-serif font-bold text-[#412653] dark:text-[#ffffff]"
                >
                  {project.title}
                </h3>
                <p className="text-xs text-[#412653] dark:text-[#d174d2] font-semibold mt-0.5">
                  {project.tagline}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="p-2 rounded-xl bg-white dark:bg-[#352046] hover:bg-[#ecdff3] dark:hover:bg-[#412653] text-[#3f567f] dark:text-white/80 hover:text-[#412653] dark:hover:text-[#ffffff] border border-[#dfd2e8] dark:border-white/25 transition-colors cursor-pointer shadow-xs flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body Content */}
            <div className="p-5 md:p-6 space-y-5 max-h-[65vh] overflow-y-auto custom-scrollbar">
              {/* Overview */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#56476d] dark:text-white/80">
                  System Overview
                </h4>
                <p className="text-xs md:text-sm text-[#3f567f] dark:text-white/85 leading-relaxed font-normal">
                  {project.fullOverview}
                </p>
              </div>

              {/* Architecture breakdown */}
              <div className="space-y-2.5">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#56476d] dark:text-white/80 flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#e0563f] dark:text-[#d174d2]" />
                  <span>Architectural Design &amp; Engineering</span>
                </h4>
                <div className="space-y-2">
                  {project.architectureDetails.map((detail, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-[#f5f1f8] dark:bg-[#372047] border border-[#dfd2e8] dark:border-white/20 text-xs text-[#3f567f] dark:text-white/85 flex items-start gap-2.5 font-normal shadow-xs"
                    >
                      <CheckCircle className="w-4 h-4 text-[#e0563f] dark:text-[#d174d2] mt-0.5 flex-shrink-0" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Metrics & Benchmark */}
              {project.metrics && (
                <div className="p-3.5 rounded-xl bg-[#f5f1f8] dark:bg-[#372047] border border-[#d174d2]/40 dark:border-white/30 flex flex-wrap items-center justify-between gap-2 shadow-xs">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#56476d] dark:text-white/80 block">
                      Benchmark
                    </span>
                    <span className="text-xs text-[#3f567f] dark:text-[#a99bbd] font-normal">
                      As reported in the repository README
                    </span>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#412653] dark:text-[#d174d2] bg-white dark:bg-[#352046] px-2.5 py-1 rounded border border-[#d174d2]/50 dark:border-[#d174d2]/50 shadow-xs">
                    {project.metrics}
                  </span>
                </div>
              )}

              {/* Tech stack */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#56476d] dark:text-white/80">
                  Technologies &amp; Frameworks
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#f5f1f8] dark:bg-[#352046] text-[#3f567f] dark:text-white/80 border border-[#dfd2e8] dark:border-white/20 font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="p-4 bg-[#f5f1f8] dark:bg-[#372047] border-t border-[#dfd2e8] dark:border-white/20 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {onSelectProject && prevProject && nextProject && (
                  <>
                    <button
                      type="button"
                      onClick={() => onSelectProject(prevProject)}
                      title={`Previous: ${prevProject.title}`}
                      aria-label={`Previous project: ${prevProject.title}`}
                      className="p-2 rounded-lg bg-white dark:bg-[#352046] hover:bg-[#ecdff3] dark:hover:bg-[#412653] text-[#3f567f] dark:text-white/80 hover:text-[#412653] dark:hover:text-[#ffffff] border border-[#dfd2e8] dark:border-white/25 transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectProject(nextProject)}
                      title={`Next: ${nextProject.title}`}
                      aria-label={`Next project: ${nextProject.title}`}
                      className="p-2 rounded-lg bg-white dark:bg-[#352046] hover:bg-[#ecdff3] dark:hover:bg-[#412653] text-[#3f567f] dark:text-white/80 hover:text-[#412653] dark:hover:text-[#ffffff] border border-[#dfd2e8] dark:border-white/25 transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="text-[10px] uppercase tracking-[0.18em] font-bold text-[#56476d] dark:text-white/80 hover:text-[#412653] dark:hover:text-[#ffffff] px-3 py-2 cursor-pointer"
                >
                  Close
                </button>
              </div>

              <div className="flex items-center gap-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-[#352046] hover:bg-[#ecdff3] dark:hover:bg-[#412653] text-[#412653] dark:text-[#ffffff] text-xs font-bold border border-[#dfd2e8] dark:border-white/25 transition-all shadow-xs"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#e0563f] hover:bg-[#c94731] text-[#ffffff] text-xs font-bold transition-all shadow-md shadow-[#e0563f]/25 border border-[#e0563f]"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Live</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
