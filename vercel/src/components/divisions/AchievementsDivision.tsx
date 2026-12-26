import React from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { DivisionWrapper } from './DivisionWrapper';
import { ACHIEVEMENTS_DATA } from '../../data/portfolioData';
import { Trophy, Calendar, Sparkles } from 'lucide-react';

export const AchievementsDivision: React.FC = () => {
  const triggerConfetti = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 45,
      spread: 65,
      origin: { x, y },
      colors: ['#d174d2', '#e0563f', '#3f567f', '#412653'],
    });
  };

  return (
    <DivisionWrapper
      id="achievements"
      title="ACHIEVEMENTS"
      subtitle="Hackathons and milestones"
      iconName="Trophy"
      badgeText="HACKATHONS"
    >
      <div className="space-y-3.5">
        {ACHIEVEMENTS_DATA.map((item) => (
          <motion.div
            key={item.id}
            onClick={triggerConfetti}
            whileHover={{ scale: 1.01 }}
            title="Click to celebrate!"
            className="p-4 md:p-5 rounded-xl bg-[#f5f1f8] dark:bg-[#352046] border border-[#dfd2e8] dark:border-white/20 hover:border-[#d174d2] dark:hover:border-[#d174d2] shadow-xs hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer group relative overflow-hidden"
          >
            {/* Subtle glow on hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#d174d2]/0 via-[#d174d2]/10 dark:via-[#d174d2]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#3f567f] border border-[#d174d2]/60 dark:border-[#d174d2]/50 flex items-center justify-center text-[#e0563f] dark:text-[#d174d2] flex-shrink-0 group-hover:scale-105 shadow-xs transition-transform">
                <Trophy className="w-5 h-5 text-[#e0563f] dark:text-[#d174d2]" />
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-sm md:text-base font-serif font-bold text-[#412653] dark:text-[#ffffff] group-hover:text-[#412653] dark:group-hover:text-[#d174d2] transition-colors">
                    {item.title}
                  </h4>
                  <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white dark:bg-[#3f567f] text-[#412653] dark:text-[#d174d2] border border-[#d174d2]/40 dark:border-white/30 font-bold shadow-xs">
                    {item.badge}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs text-[#3f567f] dark:text-white/80">
                  <span className="font-semibold text-[#3f567f] dark:text-white/85">{item.organization}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1 font-mono text-[10px]">
                    <Calendar className="w-3 h-3 text-[#e0563f] dark:text-[#d174d2]" />
                    {item.date}
                  </span>
                </div>

                <p className="text-xs text-[#3f567f] dark:text-white/85 leading-relaxed pt-0.5 font-normal">
                  {item.description}
                </p>
              </div>
            </div>

            <div className="flex md:flex-col items-center md:items-end justify-between md:justify-center gap-1.5 border-t md:border-t-0 md:border-l border-[#dfd2e8] dark:border-white/20 pt-2 md:pt-0 md:pl-4 flex-shrink-0">
              {item.metric && (
                <>
                  <span className="text-[9px] text-[#56476d] dark:text-white/75 uppercase tracking-[0.2em] font-bold">
                    Impact Rank
                  </span>
                  <span className="text-xs font-mono font-bold text-[#412653] dark:text-[#d174d2] bg-white dark:bg-[#3f567f] px-2 py-0.5 rounded border border-[#d174d2]/50 dark:border-[#d174d2]/50 shadow-xs">
                    {item.metric}
                  </span>
                </>
              )}
              <span className="inline-flex items-center gap-1 text-[9px] font-mono text-[#412653] dark:text-[#d174d2] opacity-80 group-hover:opacity-100">
                <Sparkles className="w-3 h-3" />
                <span>Tap to celebrate</span>
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </DivisionWrapper>
  );
};
