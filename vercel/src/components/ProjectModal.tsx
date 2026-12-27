import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { PROJECTS_DATA } from '../data/portfolioData';
import {
  X,
  ExternalLink,
  Github,
  Layers,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject?: (project: Project) => void;
}

const STATUS_BADGE: Record<Project['status'], string> = {
  'Live Beta':
    'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-300/70 dark:border-emerald-700/60',
  'Open Source':
    'bg-[#fcf8ef] dark:bg-[#1c180f] text-[#8c6b23] dark:text-[#d4af37] border-[#c5a059]/50 dark:border-[#d4af37]/50',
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

  const [copiedRepo, setCopiedRepo] = useState(false);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setCopiedRepo(false);
    bodyRef.current?.scrollTo({ top: 0 });
  }, [project?.id]);

  const handleCopyRepo = async () => {
    if (!project?.githubUrl) return;
    try {
      await navigator.clipboard.writeText(project.githubUrl);
      setCopiedRepo(true);
      window.setTimeout(() => setCopiedRepo(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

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
            className="w-full max-w-2xl bg-white dark:bg-[#121212] border-2 border-[#c5a059]/40 dark:border-[#d4af37]/40 rounded-2xl shadow-2xl overflow-hidden relative my-8"
          >
            {/* Header Bar */}
            <div className="p-5 bg-[#faf8f2] dark:bg-[#181818] border-b border-[#e8dfcf] dark:border-[#2a261c] flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white dark:bg-[#222222] text-[#8c6b23] dark:text-[#d4af37] border border-[#c5a059]/40 dark:border-[#d4af37]/40 font-bold shadow-xs">
                    {project.category}
                  </span>
                  <span
                    className={`text-[9px] font-mono px-2 py-0.5 rounded border font-semibold ${STATUS_BADGE[project.status]}`}
                  >
                    {project.status}
                  </span>
                  {currentIndex >= 0 && (
                    <span className="text-[9px] font-mono text-[#666666] dark:text-[#999999]">
                      {currentIndex + 1} / {PROJECTS_DATA.length}
                    </span>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="text-xl font-serif font-bold text-[#0a0a0a] dark:text-[#ffffff]"
                >
                  {project.title}
                </h3>
                <p className="text-xs text-[#8c6b23] dark:text-[#d4af37] font-semibold mt-0.5">
                  {project.tagline}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="p-2 rounded-xl bg-white dark:bg-[#222222] hover:bg-[#f5eedf] dark:hover:bg-[#2d2d2d] text-[#555555] dark:text-[#aaaaaa] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] border border-[#e8dfcf] dark:border-[#332e22] transition-colors cursor-pointer shadow-xs flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body Content */}
            <div
              ref={bodyRef}
              className="p-5 md:p-6 space-y-5 max-h-[65vh] overflow-y-auto custom-scrollbar"
            >
              {/* Overview */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#666666] dark:text-[#a0a0a0]">
                  System Overview
                </h4>
                <p className="text-xs md:text-sm text-[#333333] dark:text-[#cccccc] leading-relaxed font-normal">
                  {project.fullOverview}
                </p>
              </div>

              {/* Architecture breakdown */}
              <div className="space-y-2.5">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#666666] dark:text-[#a0a0a0] flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#b89047] dark:text-[#d4af37]" />
                  <span>Architectural Design &amp; Engineering</span>
                </h4>
                <div className="space-y-2">
                  {project.architectureDetails.map((detail, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-[#faf8f2] dark:bg-[#181818] border border-[#e8dfcf] dark:border-[#2a261c] text-xs text-[#333333] dark:text-[#cccccc] flex items-start gap-2.5 font-normal shadow-xs"
                    >
                      <CheckCircle className="w-4 h-4 text-[#b89047] dark:text-[#d4af37] mt-0.5 flex-shrink-0" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Metrics & Benchmark */}
              {project.metrics && (
                <div className="p-3.5 rounded-xl bg-[#faf8f2] dark:bg-[#181818] border border-[#c5a059]/40 dark:border-[#d4af37]/40 space-y-3 shadow-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#666666] dark:text-[#a0a0a0] block">
                        Benchmark
                      </span>
                      <span className="text-xs text-[#555555] dark:text-[#888888] font-normal">
                        As reported in the repository README
                      </span>
                    </div>
                    <span className="font-mono text-xs font-bold text-[#8c6b23] dark:text-[#d4af37] bg-white dark:bg-[#222222] px-2.5 py-1 rounded border border-[#c5a059]/50 dark:border-[#d4af37]/50 shadow-xs">
                      {project.metrics}
                    </span>
                  </div>

                  {project.id === 'cuda-lib' && (
                    <div className="space-y-2 pt-2 border-t border-[#e8dfcf] dark:border-[#2a261c]">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[10px] font-mono">
                          <span className="text-[#555555] dark:text-[#a8a8a8]">OpenMP CPU Baseline</span>
                          <span className="font-bold text-[#444444] dark:text-[#cccccc]">1x</span>
                        </div>
                        <div className="h-2 rounded-full bg-[#e8dfcf] dark:bg-[#262626] overflow-hidden">
                          <div className="h-full w-[2%] rounded-full bg-[#8c8c8c]" />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[10px] font-mono">
                          <span className="text-[#0a0a0a] dark:text-[#f5f5f5] font-semibold">
                            RTX 2050 Tiled 32×32 CUDA GEMM
                          </span>
                          <span className="font-bold text-[#8c6b23] dark:text-[#d4af37]">279x (852 GFLOPS)</span>
                        </div>
                        <div className="h-2 rounded-full bg-[#e8dfcf] dark:bg-[#262626] overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 0.65, ease: 'easeOut' }}
                            className="h-full rounded-full bg-gradient-to-r from-[#b89047] via-[#c5a059] to-[#d4af37]"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Tech stack */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#666666] dark:text-[#a0a0a0]">
                  Technologies &amp; Frameworks
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#faf8f2] dark:bg-[#1c1c1c] text-[#555555] dark:text-[#aaaaaa] border border-[#e8dfcf] dark:border-[#2a261c] font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="p-4 bg-[#faf8f2] dark:bg-[#181818] border-t border-[#e8dfcf] dark:border-[#2a261c] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {onSelectProject && prevProject && nextProject && (
                  <>
                    <button
                      type="button"
                      onClick={() => onSelectProject(prevProject)}
                      title={`Previous: ${prevProject.title}`}
                      aria-label={`Previous project: ${prevProject.title}`}
                      className="p-2 rounded-lg bg-white dark:bg-[#222222] hover:bg-[#f5eedf] dark:hover:bg-[#2d2d2d] text-[#555555] dark:text-[#aaaaaa] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] border border-[#e8dfcf] dark:border-[#332e22] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectProject(nextProject)}
                      title={`Next: ${nextProject.title}`}
                      aria-label={`Next project: ${nextProject.title}`}
                      className="p-2 rounded-lg bg-white dark:bg-[#222222] hover:bg-[#f5eedf] dark:hover:bg-[#2d2d2d] text-[#555555] dark:text-[#aaaaaa] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] border border-[#e8dfcf] dark:border-[#332e22] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="text-[10px] uppercase tracking-[0.18em] font-bold text-[#666666] dark:text-[#aaaaaa] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] px-3 py-2 cursor-pointer"
                >
                  Close
                </button>
              </div>

              <div className="flex items-center gap-2">
                {project.githubUrl && (
                  <>
                    <button
                      type="button"
                      onClick={handleCopyRepo}
                      title="Copy GitHub repository URL"
                      aria-label="Copy GitHub repository URL"
                      className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-white dark:bg-[#222222] hover:bg-[#f5eedf] dark:hover:bg-[#2d2d2d] text-[#444444] dark:text-[#cccccc] text-xs font-semibold border border-[#e8dfcf] dark:border-[#332e22] transition-all shadow-xs cursor-pointer"
                    >
                      {copiedRepo ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span className="hidden sm:inline">{copiedRepo ? 'Copied' : 'Copy URL'}</span>
                    </button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-[#222222] hover:bg-[#f5eedf] dark:hover:bg-[#2d2d2d] text-[#0a0a0a] dark:text-[#ffffff] text-xs font-bold border border-[#e8dfcf] dark:border-[#332e22] transition-all shadow-xs"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  </>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#c5a059] dark:bg-[#d4af37] hover:bg-[#b89047] dark:hover:bg-[#e5c158] text-[#0a0a0a] text-xs font-bold transition-all shadow-md border border-[#b89047] dark:border-[#d4af37]"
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
