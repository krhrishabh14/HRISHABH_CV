import React from 'react';
import { DivisionWrapper } from './DivisionWrapper';
import { EXPERIENCE_DATA } from '../../data/portfolioData';
import { Calendar, MapPin, CheckCircle, TrendingUp } from 'lucide-react';

export const ExperienceDivision: React.FC = () => {
  return (
    <DivisionWrapper
      id="experience"
      title="EXPERIENCE"
      subtitle="Internship and industry work"
      iconName="Briefcase"
      badgeText="ELECTRONICS & DATA"
    >
      <div className="space-y-4">
        {EXPERIENCE_DATA.map((exp) => (
          <div
            key={exp.id}
            className="p-4 md:p-5 rounded-xl bg-[#f5f1f8] dark:bg-[#352046] border border-[#dfd2e8] dark:border-white/20 hover:border-[#d174d2] dark:hover:border-[#d174d2] shadow-xs transition-all space-y-3.5 relative overflow-hidden group"
          >
            {exp.isCurrent && (
              <div className="absolute top-0 right-0 px-3 py-0.5 bg-[#412653] dark:bg-[#3f567f] text-[#ffffff] text-[9px] font-bold uppercase tracking-[0.2em] rounded-bl-lg shadow-xs">
                Current Role
              </div>
            )}

            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-2 pr-12">
              <div>
                <h3 className="text-sm md:text-base font-serif font-bold text-[#412653] dark:text-[#ffffff] group-hover:text-[#412653] dark:group-hover:text-[#d174d2] transition-colors">
                  {exp.role}
                </h3>
                <div className="flex items-center gap-2 mt-0.5 text-xs text-[#412653] dark:text-[#d174d2] font-semibold">
                  <span>{exp.company}</span>
                  <span className="text-[#b5a8c4]">•</span>
                  <span className="text-[#3f567f] dark:text-white/80 font-normal">{exp.companyType}</span>
                </div>
              </div>

              <div className="flex flex-col items-end text-xs text-[#3f567f] dark:text-white/80">
                <span className="flex items-center gap-1 font-mono text-[#3f567f] dark:text-white/90 text-[10px] font-medium">
                  <Calendar className="w-3 h-3 text-[#e0563f] dark:text-[#d174d2]" />
                  {exp.period}
                </span>
                <span className="flex items-center gap-1 text-[10px] text-[#56476d] dark:text-white/75 mt-0.5">
                  <MapPin className="w-3 h-3 text-[#e0563f] dark:text-[#d174d2]" />
                  {exp.location}
                </span>
              </div>
            </div>

            <p className="text-xs text-[#3f567f] dark:text-white/85 leading-relaxed font-normal">
              {exp.summary}
            </p>

            {/* Key Achievements */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[9px] font-bold text-[#56476d] dark:text-white/75 uppercase tracking-[0.2em] block">
                Work:
              </span>
              <div className="space-y-1.5">
                {exp.achievements.map((ach, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-[#3f567f] dark:text-white/85 font-normal">
                    <CheckCircle className="w-3.5 h-3.5 text-[#e0563f] dark:text-[#d174d2] mt-0.5 flex-shrink-0" />
                    <span>{ach}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Metrics & Tech Stack */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#dfd2e8] dark:border-white/20">
              <div className="flex flex-wrap gap-1.5">
                {exp.technologies.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-[#3f567f] text-[#412653] dark:text-[#d174d2] border border-[#d174d2]/40 dark:border-white/30 font-semibold"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {exp.metrics && (
                <div className="flex items-center gap-3">
                  {exp.metrics.map((m, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-xs font-mono">
                      <TrendingUp className="w-3.5 h-3.5 text-[#e0563f] dark:text-[#d174d2]" />
                      <span className="text-[#56476d] dark:text-white/75 text-[10px] uppercase tracking-wider">{m.label}:</span>
                      <span className="text-[#412653] dark:text-[#ffffff] font-bold">{m.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </DivisionWrapper>
  );
};
