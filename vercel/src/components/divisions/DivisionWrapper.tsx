import React, { useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionId } from '../../types';
import { DynamicIcon } from '../DynamicIcon';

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

  const handleScroll = () => {
    const el = scrollRef.current;
    if (el) {
      setShowTopBtn(el.scrollTop > 220);
    }
  };

  const scrollBodyToTop = () => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id={`section-${id}`}
      data-section={id}
      role="tabpanel"
      aria-labelledby={`nav-btn-${id}`}
      className={`w-full lg:h-full flex flex-col bg-white dark:bg-[#3f567f] border border-[#d174d2]/30 dark:border-white/25 rounded-2xl shadow-xl shadow-[#d174d2]/5 dark:shadow-[#000000]/60 relative overflow-hidden transition-colors duration-300 ${className}`}
    >
      {/* Subtle top ambient orchid / coral glow */}
      <div className="absolute top-0 right-0 w-72 h-28 bg-gradient-to-l from-[#e0563f]/[0.08] via-[#d174d2]/[0.08] to-transparent blur-3xl pointer-events-none" />

      {/* Fixed Section Header */}
      <header className="flex-shrink-0 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 sm:py-3.5 border-b border-[#dfd2e8] dark:border-white/20 bg-white/95 dark:bg-[#3f567f]/95 backdrop-blur-md relative z-20 transition-colors duration-300">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#f5eef9] dark:bg-[#412653] border border-[#d174d2]/60 dark:border-[#d174d2]/50 flex items-center justify-center text-[#412653] dark:text-[#d174d2] shadow-xs flex-shrink-0">
            <DynamicIcon name={iconName} className="w-4 h-4 text-[#412653] dark:text-[#d174d2]" />
          </div>
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg md:text-xl font-serif font-bold tracking-tight text-[#412653] dark:text-[#ffffff] uppercase truncate">
              {title}
            </h2>
            {subtitle && (
              <p className="text-[11px] sm:text-xs text-[#3f567f] dark:text-white/80 font-medium tracking-wide truncate">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {badgeText && (
          <span className="text-[8px] sm:text-[9px] font-mono tracking-[0.18em] uppercase px-2.5 py-1 rounded-full bg-[#f5eef9] dark:bg-[#412653] text-[#412653] dark:text-[#d174d2] border border-[#d174d2]/50 dark:border-[#d174d2]/50 shadow-xs flex-shrink-0 font-bold">
            {badgeText}
          </span>
        )}
      </header>

      {/* Scrollable Body Content */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 min-h-0 lg:overflow-y-auto p-4 sm:p-5 md:p-6 relative z-10 custom-scrollbar space-y-4 text-[#412653] dark:text-[#ffffff]"
      >
        {children}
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
            className="hidden lg:flex absolute bottom-4 right-5 z-30 p-2 rounded-full bg-white/95 dark:bg-[#372047]/95 hover:bg-[#f0eaf5] dark:hover:bg-[#232323] text-[#e0563f] dark:text-[#d174d2] shadow-lg border border-[#d174d2]/50 dark:border-[#d174d2]/50 backdrop-blur-sm transition-all active:scale-90 items-center justify-center cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </section>
  );
};
