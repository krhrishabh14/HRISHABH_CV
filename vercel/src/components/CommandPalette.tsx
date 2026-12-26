import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  CornerDownLeft,
  X,
  FileText,
  Sun,
  Moon,
  Copy,
  Check,
  ExternalLink,
  FolderGit2,
  Compass,
  Zap,
} from 'lucide-react';
import { NAV_ITEMS, PROJECTS_DATA } from '../data/portfolioData';
import { Project, SectionId } from '../types';
import { useTheme } from '../context/ThemeContext';
import { useProfile } from '../context/ProfileContext';
import { DynamicIcon } from './DynamicIcon';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSection: (id: SectionId) => void;
  onSelectProject: (project: Project) => void;
  onOpenResume: () => void;
}

interface PaletteItem {
  id: string;
  group: 'Sections' | 'Projects' | 'Actions' | 'Links';
  title: string;
  subtitle: string;
  keywords: string;
  icon: React.ReactNode;
  onRun: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectSection,
  onSelectProject,
  onOpenResume,
}) => {
  const { isDark, toggleTheme } = useTheme();
  const { profile } = useProfile();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setCopiedMsg(null);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  const items = useMemo<PaletteItem[]>(() => {
    const copyValue = async (text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedMsg(`${label} copied`);
        window.setTimeout(() => {
          setCopiedMsg(null);
          onClose();
        }, 700);
      } catch {
        onClose();
      }
    };

    const sectionItems: PaletteItem[] = NAV_ITEMS.map((item) => ({
      id: `sec-${item.id}`,
      group: 'Sections',
      title: item.label,
      subtitle: item.shortDesc,
      keywords: `${item.id} ${item.label} ${item.shortDesc} navigate section`,
      icon: <DynamicIcon name={item.iconName} className="w-4 h-4" />,
      onRun: () => {
        onSelectSection(item.id);
        onClose();
      },
    }));

    const projectItems: PaletteItem[] = PROJECTS_DATA.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      title: p.title,
      subtitle: `${p.category} · ${p.status}`,
      keywords: `${p.title} ${p.tagline} ${p.category} ${p.tags.join(' ')} ${p.description} github`,
      icon: <FolderGit2 className="w-4 h-4" />,
      onRun: () => {
        onSelectSection('projects');
        onSelectProject(p);
        onClose();
      },
    }));

    const actionItems: PaletteItem[] = [
      {
        id: 'act-cv',
        group: 'Actions',
        title: 'View / Download CV',
        subtitle: 'Open printable resume modal',
        keywords: 'cv resume pdf print download',
        icon: <FileText className="w-4 h-4" />,
        onRun: () => {
          onOpenResume();
          onClose();
        },
      },
      {
        id: 'act-theme',
        group: 'Actions',
        title: `Switch to ${isDark ? 'Light' : 'Dark'} Theme`,
        subtitle: 'Toggle portfolio color appearance',
        keywords: 'theme dark light mode appearance',
        icon: isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />,
        onRun: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'act-email',
        group: 'Actions',
        title: 'Copy Email Address',
        subtitle: profile.email,
        keywords: 'copy email mail contact',
        icon: <Copy className="w-4 h-4" />,
        onRun: () => {
          void copyValue(profile.email, 'Email');
        },
      },
      {
        id: 'act-phone',
        group: 'Actions',
        title: 'Copy Phone Number',
        subtitle: profile.phone,
        keywords: 'copy phone call whatsapp contact',
        icon: <Copy className="w-4 h-4" />,
        onRun: () => {
          void copyValue(profile.phone, 'Phone');
        },
      },
    ];

    const linkItems: PaletteItem[] = profile.socials.map((s) => ({
      id: `link-${s.platform}`,
      group: 'Links',
      title: `Open ${s.platform}`,
      subtitle: s.username,
      keywords: `${s.platform} ${s.username} external profile link`,
      icon: <ExternalLink className="w-4 h-4" />,
      onRun: () => {
        window.open(s.url, '_blank', 'noopener,noreferrer');
        onClose();
      },
    }));

    return [...actionItems, ...sectionItems, ...projectItems, ...linkItems];
  }, [isDark, toggleTheme, profile, onSelectSection, onSelectProject, onOpenResume, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].onRun();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, filtered, selectedIndex, onClose]);

  // Keep active row scrolled into view when navigating with arrow keys
  useEffect(() => {
    const activeEl = listRef.current?.querySelector(`[data-palette-idx="${selectedIndex}"]`);
    if (activeEl instanceof HTMLElement) {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex]);

  const groupIcon = (group: PaletteItem['group']) => {
    switch (group) {
      case 'Sections':
        return <Compass className="w-3 h-3" />;
      case 'Projects':
        return <FolderGit2 className="w-3 h-3" />;
      case 'Actions':
        return <Zap className="w-3 h-3" />;
      default:
        return <ExternalLink className="w-3 h-3" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-start justify-center pt-[10vh] sm:pt-[14vh] px-4 bg-black/60 backdrop-blur-sm"
        >
          <motion.div
            key="cmd-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation command palette"
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#121212] border-2 border-[#c5a059]/50 dark:border-[#d4af37]/50 shadow-2xl overflow-hidden"
          >
            {/* Search input row */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[#e8dfcf] dark:border-[#2a261c] bg-[#faf8f2] dark:bg-[#181818]">
              <Search className="w-4 h-4 text-[#8c6b23] dark:text-[#d4af37] flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, project, or action..."
                className="flex-1 bg-transparent text-sm text-[#0a0a0a] dark:text-[#f5f5f5] placeholder-[#5f5f5f] dark:placeholder-[#9ca3af] focus:outline-none"
              />
              {copiedMsg ? (
                <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-400">
                  <Check className="w-3.5 h-3.5" />
                  {copiedMsg}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close quick search"
                  className="p-1 rounded-lg text-[#555555] dark:text-[#a0a0a0] hover:bg-[#f0ebe0] dark:hover:bg-[#252525] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Results list */}
            <div
              ref={listRef}
              className="max-h-[55vh] overflow-y-auto custom-scrollbar p-2 space-y-1"
            >
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs text-[#555555] dark:text-[#a0a0a0]">
                  No matches for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIndex;
                  const showGroupHeader = idx === 0 || filtered[idx - 1].group !== item.group;

                  return (
                    <React.Fragment key={item.id}>
                      {showGroupHeader && (
                        <div className="px-2.5 pt-2 pb-1 flex items-center gap-1.5 text-[9px] font-mono font-bold uppercase tracking-[0.2em] text-[#5f5f5f] dark:text-[#9ca3af]">
                          {groupIcon(item.group)}
                          <span>{item.group}</span>
                        </div>
                      )}
                      <button
                        type="button"
                        data-palette-idx={idx}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        onClick={item.onRun}
                        className={`w-full text-left flex items-center justify-between gap-3 px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#fcf8ef] dark:bg-[#1c180f] text-[#0a0a0a] dark:text-[#ffffff] border border-[#c5a059]/60 dark:border-[#d4af37]/60'
                            : 'border border-transparent text-[#333333] dark:text-[#d4d4d4] hover:bg-[#faf8f2] dark:hover:bg-[#1a1a1a]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 border ${
                              active
                                ? 'bg-white dark:bg-[#241f14] border-[#c5a059]/60 dark:border-[#d4af37]/60 text-[#8c6b23] dark:text-[#d4af37]'
                                : 'bg-[#faf8f2] dark:bg-[#1e1e1e] border-[#e8dfcf] dark:border-[#2a261c] text-[#555555] dark:text-[#a0a0a0]'
                            }`}
                          >
                            {item.icon}
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs font-semibold truncate">{item.title}</div>
                            <div className="text-[10px] text-[#5f5f5f] dark:text-[#a0a0a0] truncate">
                              {item.subtitle}
                            </div>
                          </div>
                        </div>
                        {active && (
                          <CornerDownLeft className="w-3.5 h-3.5 text-[#8c6b23] dark:text-[#d4af37] flex-shrink-0" />
                        )}
                      </button>
                    </React.Fragment>
                  );
                })
              )}
            </div>

            {/* Footer key hints */}
            <div className="px-4 py-2 border-t border-[#e8dfcf] dark:border-[#2a261c] bg-[#faf8f2] dark:bg-[#181818] flex items-center justify-between text-[10px] font-mono text-[#5f5f5f] dark:text-[#a0a0a0]">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Open</span>
                <span>Esc Close</span>
              </div>
              <span className="hidden sm:inline">{filtered.length} items</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
