import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DivisionWrapper } from './DivisionWrapper';
import { PROJECTS_DATA } from '../../data/portfolioData';
import { Project } from '../../types';
import { Star, ExternalLink, Github, Layers } from 'lucide-react';

interface ProjectsDivisionProps {
  onSelectProject: (project: Project) => void;
  initialCategory?: string;
}

const STATUS_STYLES: Record<Project['status'], { badge: string; dot: string }> = {
  'Live Beta': {
    badge: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-300/70 dark:border-emerald-700/60',
    dot: 'bg-emerald-500',
  },
  'Open Source': {
    badge: 'bg-[#f5eef9] dark:bg-[#412653] text-[#412653] dark:text-[#d174d2] border-[#d174d2]/50 dark:border-[#d174d2]/50',
    dot: 'bg-[#e0563f] dark:bg-[#d174d2]',
  },
  'In Progress': {
    badge: 'bg-amber-50 dark:bg-amber-950/35 text-amber-800 dark:text-amber-300 border-amber-300/70 dark:border-amber-700/60',
    dot: 'bg-amber-500',
  },
};

export const ProjectsDivision: React.FC<ProjectsDivisionProps> = ({
  onSelectProject,
  initialCategory = 'all',
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);

  useEffect(() => {
    setSelectedCategory(initialCategory || 'all');
  }, [initialCategory]);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    PROJECTS_DATA.forEach((p) => {
      counts.set(p.category, (counts.get(p.category) || 0) + 1);
    });
    return [
      { id: 'all', label: 'All Projects', count: PROJECTS_DATA.length },
      ...Array.from(counts.entries()).map(([cat, count]) => ({
        id: cat,
        label: cat,
        count,
      })),
    ];
  }, []);

  const filteredProjects =
    selectedCategory === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  return (
    <DivisionWrapper
      id="projects"
      title="PROJECTS"
      subtitle="Repositories on GitHub, including work in progress"
      iconName="FolderGit2"
      badgeText={`${filteredProjects.length} OF ${PROJECTS_DATA.length} REPOS`}
    >
      <div className="space-y-4">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative text-[10px] uppercase tracking-[0.14em] px-2.5 sm:px-3 py-1.5 rounded-xl font-bold transition-colors select-none cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'text-[#412653] dark:text-[#ffffff] border-2 border-[#e0563f] dark:border-[#d174d2] bg-[#f5eef9] dark:bg-[#412653] shadow-xs'
                    : 'text-[#3f567f] dark:text-white/80 hover:text-[#412653] dark:hover:text-[#ffffff] border border-[#dfd2e8] dark:border-white/20 bg-white dark:bg-[#3f567f] hover:bg-[#f2ebf7] dark:hover:bg-[#2b1e39]'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[9px] font-mono px-1.5 py-0.2 rounded-full ${
                    isActive
                      ? 'bg-[#d174d2]/20 dark:bg-[#d174d2]/25 text-[#412653] dark:text-[#d174d2]'
                      : 'bg-[#f4efe4] dark:bg-[#1f1f1f] text-[#56476d] dark:text-white/75'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const statusStyle = STATUS_STYLES[project.status];
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  onClick={() => onSelectProject(project)}
                  className="p-4 md:p-5 rounded-xl bg-[#f5f1f8] dark:bg-[#352046] border border-[#dfd2e8] dark:border-white/20 hover:border-[#d174d2] dark:hover:border-[#d174d2] shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-3.5 group relative overflow-hidden cursor-pointer"
                >
                  {/* Top row */}
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[9px] font-mono uppercase tracking-[0.16em] px-2 py-0.5 rounded bg-white dark:bg-[#3f567f] text-[#412653] dark:text-[#d174d2] border border-[#d174d2]/40 dark:border-white/30 font-bold shadow-xs">
                        {project.category}
                      </span>

                      <div className="flex items-center gap-1.5">
                        {project.stars && (
                          <span className="flex items-center gap-1 text-[10px] font-mono text-[#412653] dark:text-[#d174d2] bg-white dark:bg-[#3f567f] border border-[#d174d2]/50 dark:border-[#d174d2]/50 px-2 py-0.5 rounded font-bold shadow-xs">
                            <Star className="w-3 h-3 fill-[#e0563f] dark:fill-[#d174d2] text-[#e0563f] dark:text-[#d174d2]" />
                            {project.stars}
                          </span>
                        )}
                        <span
                          className={`inline-flex items-center gap-1.5 text-[9px] font-mono px-2 py-0.5 rounded border font-semibold ${statusStyle.badge}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
                          {project.status}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-base md:text-lg font-serif font-bold text-[#412653] dark:text-[#ffffff] group-hover:text-[#412653] dark:group-hover:text-[#d174d2] transition-colors leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-xs text-[#412653] dark:text-[#d174d2] font-semibold mt-0.5">
                        {project.tagline}
                      </p>
                    </div>

                    <p className="text-xs text-[#3f567f] dark:text-white/85 leading-relaxed font-normal">
                      {project.description}
                    </p>
                  </div>

                  {/* Benchmark highlight */}
                  {project.metrics && (
                    <div className="p-2.5 rounded-lg bg-white dark:bg-[#352046] border border-[#dfd2e8] dark:border-white/20 text-xs font-mono flex flex-wrap items-center justify-between gap-2 text-[#3f567f] dark:text-white/90 shadow-xs">
                      <span className="text-[10px] text-[#56476d] dark:text-white/75 uppercase tracking-wider font-semibold">
                        Benchmark
                      </span>
                      <span className="text-[#412653] dark:text-[#d174d2] font-bold">
                        {project.metrics}
                      </span>
                    </div>
                  )}

                  {/* Tags & Action Buttons */}
                  <div className="space-y-2.5 pt-2 border-t border-[#dfd2e8] dark:border-white/20">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-[#3f567f] text-[#3f567f] dark:text-white/80 border border-[#dfd2e8] dark:border-white/20 font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <button
                        id={`project-inspect-${project.id}`}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProject(project);
                        }}
                        className="text-[10px] uppercase tracking-[0.14em] font-bold text-[#412653] dark:text-[#ffffff] hover:text-[#412653] dark:hover:text-[#d174d2] flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-white dark:bg-[#352046] hover:bg-[#f2ebf7] dark:hover:bg-[#39284b] border-2 border-[#d174d2]/60 dark:border-[#d174d2]/50 hover:border-[#e0563f] dark:hover:border-[#d174d2] transition-all active:scale-95 cursor-pointer shadow-xs"
                      >
                        <Layers className="w-3.5 h-3.5 text-[#e0563f] dark:text-[#d174d2]" />
                        <span>Inspect Architecture</span>
                      </button>

                      <div className="flex items-center gap-1.5">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="p-1.5 rounded-lg bg-white dark:bg-[#3f567f] hover:bg-[#f2ebf7] dark:hover:bg-[#39284b] text-[#3f567f] dark:text-white/80 hover:text-[#412653] dark:hover:text-[#ffffff] border border-[#dfd2e8] dark:border-white/20 transition-colors shadow-xs"
                            title="GitHub Repository"
                            aria-label={`Open ${project.title} on GitHub`}
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#e0563f] hover:bg-[#c94731] text-[#ffffff] text-[10px] font-bold uppercase tracking-wider border border-[#e0563f] transition-colors shadow-xs"
                            title="Open Live Demo"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Live</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </DivisionWrapper>
  );
};
