import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DivisionWrapper } from './DivisionWrapper';
import { PROJECTS_DATA } from '../../data/portfolioData';
import { Project } from '../../types';
import { Star, ExternalLink, Github, Layers, Search, X, GitFork } from 'lucide-react';
import { useGitHubStats, formatRelativeDate } from '../../hooks/useGitHubStats';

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
    badge: 'bg-[#fcf8ef] dark:bg-[#1c180f] text-[#8c6b23] dark:text-[#d4af37] border-[#c5a059]/50 dark:border-[#d4af37]/50',
    dot: 'bg-[#b89047] dark:bg-[#d4af37]',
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
  const [searchQuery, setSearchQuery] = useState<string>('');
  const { getRepoStats } = useGitHubStats('krhrishabh14');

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

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS_DATA.filter((p) => {
      const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <DivisionWrapper
      id="projects"
      title="PROJECTS"
      subtitle="Repositories on GitHub, including work in progress"
      iconName="FolderGit2"
      badgeText={`${filteredProjects.length} OF ${PROJECTS_DATA.length} REPOS`}
    >
      <div className="space-y-4">
        {/* Search + Category Filters */}
        <div className="space-y-2.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#8c6b23] dark:text-[#d4af37] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="projects-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter projects by name, tech, or topic (e.g. CUDA, RISC-V, FastAPI)..."
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-[#faf8f2] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] focus:border-[#b89047] dark:focus:border-[#d4af37] focus:outline-none text-xs text-[#0a0a0a] dark:text-[#f5f5f5] placeholder-[#5f5f5f] dark:placeholder-[#9ca3af] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear project search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded text-[#555555] dark:text-[#a0a0a0] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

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
                    ? 'text-[#0a0a0a] dark:text-[#ffffff] border-2 border-[#b89047] dark:border-[#d4af37] bg-[#fcf8ef] dark:bg-[#1c180f] shadow-xs'
                    : 'text-[#555555] dark:text-[#a8a8a8] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] border border-[#e8dfcf] dark:border-[#2a261c] bg-white dark:bg-[#121212] hover:bg-[#faf7f0] dark:hover:bg-[#1c1c1c]'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[9px] font-mono px-1.5 py-0.2 rounded-full ${
                    isActive
                      ? 'bg-[#b89047]/20 dark:bg-[#d4af37]/25 text-[#8c6b23] dark:text-[#e5c158]'
                      : 'bg-[#f4efe4] dark:bg-[#1f1f1f] text-[#666666] dark:text-[#999999]'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="py-10 px-4 text-center rounded-xl border border-dashed border-[#e8dfcf] dark:border-[#2a261c] bg-[#faf8f2] dark:bg-[#141414] space-y-2">
            <p className="text-xs text-[#444444] dark:text-[#cccccc]">
              No projects match &ldquo;{searchQuery}&rdquo;{selectedCategory !== 'all' ? ` in ${selectedCategory}` : ''}.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg bg-white dark:bg-[#1e1e1e] border border-[#c5a059]/50 dark:border-[#d4af37]/50 text-[#8c6b23] dark:text-[#d4af37] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const statusStyle = STATUS_STYLES[project.status];
              const liveStats = getRepoStats(project.githubUrl);
              const starCount = liveStats ? liveStats.stars : project.stars ? Number(project.stars) : null;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  onClick={() => onSelectProject(project)}
                  className="p-4 md:p-5 rounded-xl bg-[#faf8f2] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] hover:border-[#c5a059] dark:hover:border-[#d4af37] shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-3.5 group relative overflow-hidden cursor-pointer"
                >
                  {/* Top row */}
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[9px] font-mono uppercase tracking-[0.16em] px-2 py-0.5 rounded bg-white dark:bg-[#1e1e1e] text-[#8c6b23] dark:text-[#d4af37] border border-[#c5a059]/40 dark:border-[#d4af37]/40 font-bold shadow-xs">
                        {project.category}
                      </span>

                      <div className="flex items-center gap-1.5">
                        {starCount !== null && starCount > 0 && (
                          <span className="flex items-center gap-1 text-[10px] font-mono text-[#8c6b23] dark:text-[#d4af37] bg-white dark:bg-[#1e1e1e] border border-[#c5a059]/50 dark:border-[#d4af37]/50 px-2 py-0.5 rounded font-bold shadow-xs">
                            <Star className="w-3 h-3 fill-[#b89047] dark:fill-[#d4af37] text-[#b89047] dark:text-[#d4af37]" />
                            {starCount}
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
                      <h3 className="text-base md:text-lg font-serif font-bold text-[#0a0a0a] dark:text-[#ffffff] group-hover:text-[#8c6b23] dark:group-hover:text-[#d4af37] transition-colors leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-xs text-[#8c6b23] dark:text-[#d4af37] font-semibold mt-0.5">
                        {project.tagline}
                      </p>
                    </div>

                    <p className="text-xs text-[#333333] dark:text-[#cccccc] leading-relaxed font-normal">
                      {project.description}
                    </p>

                    {liveStats && (
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-mono text-[#5f5f5f] dark:text-[#a8a8a8] pt-0.5">
                        {liveStats.language && (
                          <span className="inline-flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#b89047] dark:bg-[#d4af37]" />
                            {liveStats.language}
                          </span>
                        )}
                        {liveStats.forks > 0 && (
                          <span className="inline-flex items-center gap-1">
                            <GitFork className="w-3 h-3" />
                            {liveStats.forks}
                          </span>
                        )}
                        {liveStats.pushedAt && (
                          <span>Updated {formatRelativeDate(liveStats.pushedAt)}</span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Benchmark highlight */}
                  {project.metrics && (
                    <div className="p-2.5 rounded-lg bg-white dark:bg-[#1c1c1c] border border-[#e8dfcf] dark:border-[#2a261c] text-xs font-mono flex flex-wrap items-center justify-between gap-2 text-[#333333] dark:text-[#e0e0e0] shadow-xs">
                      <span className="text-[10px] text-[#666666] dark:text-[#999999] uppercase tracking-wider font-semibold">
                        Benchmark
                      </span>
                      <span className="text-[#8c6b23] dark:text-[#d4af37] font-bold">
                        {project.metrics}
                      </span>
                    </div>
                  )}

                  {/* Tags & Action Buttons */}
                  <div className="space-y-2.5 pt-2 border-t border-[#e8dfcf] dark:border-[#2a261c]">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-[#1e1e1e] text-[#555555] dark:text-[#a8a8a8] border border-[#e8dfcf] dark:border-[#2a261c] font-medium"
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
                        className="text-[10px] uppercase tracking-[0.14em] font-bold text-[#0a0a0a] dark:text-[#f5f5f5] hover:text-[#8c6b23] dark:hover:text-[#d4af37] flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-white dark:bg-[#1c1c1c] hover:bg-[#faf7f0] dark:hover:bg-[#252525] border-2 border-[#c5a059]/60 dark:border-[#d4af37]/50 hover:border-[#b89047] dark:hover:border-[#d4af37] transition-all active:scale-95 cursor-pointer shadow-xs"
                      >
                        <Layers className="w-3.5 h-3.5 text-[#b89047] dark:text-[#d4af37]" />
                        <span>Inspect Architecture</span>
                      </button>

                      <div className="flex items-center gap-1.5">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="p-1.5 rounded-lg bg-white dark:bg-[#1e1e1e] hover:bg-[#faf7f0] dark:hover:bg-[#252525] text-[#444444] dark:text-[#aaaaaa] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] border border-[#e8dfcf] dark:border-[#2a261c] transition-colors shadow-xs"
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
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#c5a059] dark:bg-[#d4af37] hover:bg-[#b89047] dark:hover:bg-[#e5c158] text-[#0a0a0a] text-[10px] font-bold uppercase tracking-wider border border-[#b89047] dark:border-[#d4af37] transition-colors shadow-xs"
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
        )}
      </div>
    </DivisionWrapper>
  );
};
