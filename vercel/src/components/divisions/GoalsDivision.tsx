import React from 'react';
import { DivisionWrapper } from './DivisionWrapper';
import { GOALS_DATA } from '../../data/portfolioData';
import { CheckCircle2, Clock3, Sparkles } from 'lucide-react';

export const GoalsDivision: React.FC = () => {
  const statusStyles = {
    'In Progress': {
      cls: 'bg-[#fcf8ef] dark:bg-[#1c180f] text-[#8c6b23] dark:text-[#d4af37] border border-[#c5a059]/60 dark:border-[#d4af37]/50',
      Icon: Sparkles,
    },
    Planned: {
      cls: 'bg-white dark:bg-[#1e1e1e] text-[#666666] dark:text-[#a8a8a8] border border-[#e8dfcf] dark:border-[#2a261c]',
      Icon: Clock3,
    },
    Milestone: {
      cls: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-300/60 dark:border-emerald-700/60',
      Icon: CheckCircle2,
    },
  };

  return (
    <DivisionWrapper
      id="goals"
      title="GOALS"
      subtitle="Current focus and next steps"
      iconName="Target"
      badgeText="CURRENT FOCUS"
    >
      <div className="space-y-3.5">
        {GOALS_DATA.map((goal) => {
          const style = statusStyles[goal.status];
          const StatusIcon = style.Icon;

          return (
            <div
              key={goal.id}
              className="p-4 md:p-5 rounded-xl bg-[#faf8f2] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] hover:border-[#c5a059] dark:hover:border-[#d4af37] shadow-xs transition-all space-y-2.5 relative overflow-hidden group"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white dark:bg-[#1e1e1e] text-[#8c6b23] dark:text-[#d4af37] border border-[#c5a059]/40 dark:border-[#d4af37]/40 font-bold shadow-xs">
                      {goal.period}
                    </span>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white dark:bg-[#1e1e1e] text-[#555555] dark:text-[#a0a0a0] border border-[#e8dfcf] dark:border-[#2a261c] font-medium">
                      {goal.category}
                    </span>
                  </div>
                  <h4 className="text-sm md:text-base font-serif font-bold text-[#0a0a0a] dark:text-[#ffffff] group-hover:text-[#8c6b23] dark:group-hover:text-[#d4af37] transition-colors">
                    {goal.title}
                  </h4>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded font-bold shadow-xs ${style.cls}`}
                >
                  <StatusIcon className="w-3 h-3" />
                  <span>{goal.status}</span>
                </span>
              </div>

              <p className="text-xs text-[#444444] dark:text-[#cccccc] leading-relaxed font-normal">
                {goal.description}
              </p>
            </div>
          );
        })}
      </div>
    </DivisionWrapper>
  );
};
