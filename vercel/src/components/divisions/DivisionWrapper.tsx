import React, { useRef, useState } from 'react';
import { ArrowUp, Link2, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionId } from '../../types';
import { NAV_ITEMS } from '../../data/portfolioData';
import { DynamicIcon } from '../DynamicIcon';
import { useNavigation } from '../../context/NavigationContext';

interface DivisionWrapperProps {
  id: SectionId;
  title: string;
  subtitle?: string;
  iconName: string;
  badgeText?: string;
  children: React.ReactNode;
  className?: string;
}

export const DivisionWrapper: React.FC<DivisionWrapperProps> = ({
  id,
  title,
  subtitle,
  iconName,
  badgeText,
  children,
  className = '',
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const navigation = useNavigation();

  const currentIndex = NAV_ITEMS.findIndex((item) => item.id === id);
  const prevItem = currentIndex > 0 ? NAV_ITEMS[currentIndex - 1] : null;
  const nextItem =
    currentIndex >= 0 && currentIndex < NAV_ITEMS.length - 1
      ? NAV_ITEMS[currentIndex + 1]
      : null;

  const handleScroll = () => {
    const el = scrollRef.current;
    if (el) {
      setShowTopBtn(el.scrollTop > 220);
    }
  };

  const scrollBodyToTop = () => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShareSection = async () => {
    const url = `${window.location.origin}/#${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id={`section-${id}`}
      data-section={id}
      role="tabpanel"
      aria-labelledby={`nav-btn-${id}`}
      className={`w-full lg:h-full flex flex-col bg-white dark:bg-[#0e0e0e] border border-[#c5a059]/30 dark:border-[#d4af37]/30 rounded-2xl shadow-xl shadow-[#c5a059]/5 dark:shadow-[#000000]/60 relative overflow-hidden transition-colors duration-300 ${className}`}
    >
      {/* Subtle top ambient champagne gold glow */}
      <div className="absolute top-0 right-0 w-72 h-28 bg-[#c5a059]/[0.08] dark:bg-[#d4af37]/[0.08] blur-3xl pointer-events-none" />

      {/* Fixed Section Header */}
      <header className="flex-shrink-0 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 sm:py-3.5 border-b border-[#e8dfcf] dark:border-[#242018] bg-white/95 dark:bg-[#0e0e0e]/95 backdrop-blur-md relative z-20 transition-colors duration-300">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#fcf8ef] dark:bg-[#1c180f] border border-[#c5a059]/60 dark:border-[#d4af37]/50 flex items-center justify-center text-[#8c6b23] dark:text-[#d4af37] shadow-xs flex-shrink-0">
            <DynamicIcon name={iconName} className="w-4 h-4 text-[#8c6b23] dark:text-[#d4af37]" />
          </div>
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg md:text-xl font-serif font-bold tracking-tight text-[#0a0a0a] dark:text-[#ffffff] uppercase truncate">
              {title}
            </h2>
            {subtitle && (
              <p className="text-[11px] sm:text-xs text-[#555555] dark:text-[#a0a0a0] font-medium tracking-wide truncate">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={handleShareSection}
            title={copiedLink ? 'Link copied!' : `Copy direct link to ${title}`}
            aria-label={`Copy direct link to ${title}`}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#faf8f2] dark:bg-[#181510] hover:bg-[#f3ede0] dark:hover:bg-[#231e15] border border-[#e8dfcf] dark:border-[#2f291d] text-[9px] font-mono font-bold uppercase tracking-wider text-[#555555] dark:text-[#b5b5b5] hover:text-[#8c6b23] dark:hover:text-[#d4af37] transition-colors cursor-pointer"
          >
            {copiedLink ? (
              <>
                <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                <span className="text-emerald-700 dark:text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Link2 className="w-3 h-3" />
                <span className="hidden sm:inline">Link</span>
              </>
            )}
          </button>

          {badgeText && (
            <span className="text-[8px] sm:text-[9px] font-mono tracking-[0.18em] uppercase px-2.5 py-1 rounded-full bg-[#fcf8ef] dark:bg-[#1c180f] text-[#8c6b23] dark:text-[#d4af37] border border-[#c5a059]/50 dark:border-[#d4af37]/50 shadow-xs font-bold">
              {badgeText}
            </span>
          )}
        </div>
      </header>

      {/* Scrollable Body Content */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 min-h-0 lg:overflow-y-auto p-4 sm:p-5 md:p-6 relative z-10 custom-scrollbar space-y-4 text-[#0a0a0a] dark:text-[#f5f5f5]"
      >
        {children}

        {/* Sequential Previous / Next section flow */}
        {navigation && (prevItem || nextItem) && (
          <div className="pt-3 mt-2 border-t border-[#e8dfcf]/80 dark:border-[#242018] flex items-center justify-between gap-2">
            {prevItem ? (
              <button
                type="button"
                onClick={() => navigation.navigateTo(prevItem.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#faf8f2] dark:bg-[#141414] hover:bg-[#f3ede0] dark:hover:bg-[#1e1e1e] border border-[#e8dfcf] dark:border-[#2a261c] hover:border-[#c5a059]/60 dark:hover:border-[#d4af37]/50 text-[10px] font-mono font-bold uppercase tracking-wider text-[#555555] dark:text-[#b5b5b5] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5 text-[#8c6b23] dark:text-[#d4af37]" />
                <span>{prevItem.label}</span>
              </button>
            ) : (
              <span />
            )}

            {nextItem ? (
              <button
                type="button"
                onClick={() => navigation.navigateTo(nextItem.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#fcf8ef] dark:bg-[#1c180f] hover:bg-[#f3ede0] dark:hover:bg-[#262014] border border-[#c5a059]/50 dark:border-[#d4af37]/50 text-[10px] font-mono font-bold uppercase tracking-wider text-[#8c6b23] dark:text-[#d4af37] transition-colors cursor-pointer"
              >
                <span>Next: {nextItem.label}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <span />
            )}
          </div>
        )}
      </div>

      {/* In-panel Scroll-to-Top button on desktop when inner panel scrolls */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 8 }}
            onClick={scrollBodyToTop}
            aria-label="Scroll section back to top"
            className="hidden lg:flex absolute bottom-4 right-5 z-30 p-2 rounded-full bg-white/95 dark:bg-[#181818]/95 hover:bg-[#f7f5ee] dark:hover:bg-[#232323] text-[#8c6b23] dark:text-[#d4af37] shadow-lg border border-[#c5a059]/50 dark:border-[#d4af37]/50 backdrop-blur-sm transition-all active:scale-90 items-center justify-center cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </section>
  );
};
