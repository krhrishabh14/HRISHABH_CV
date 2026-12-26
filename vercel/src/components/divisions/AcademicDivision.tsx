import React from 'react';
import { DivisionWrapper } from './DivisionWrapper';
import { ACADEMIC_DATA } from '../../data/portfolioData';
import { GraduationCap, Calendar, CheckCircle2 } from 'lucide-react';

export const AcademicDivision: React.FC = () => {
  return (
    <DivisionWrapper
      id="academic"
      title="ACADEMIC"
      subtitle="Education"
      iconName="GraduationCap"
      badgeText="ENGINEERING"
    >
      <div className="space-y-4">
        {ACADEMIC_DATA.map((item) => (
          <div
            key={item.id}
            className="p-4 md:p-5 rounded-xl bg-[#f5f1f8] dark:bg-[#352046] border border-[#dfd2e8] dark:border-white/20 hover:border-[#d174d2] dark:hover:border-[#d174d2] shadow-xs transition-all space-y-3.5"
          >
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="space-y-1 max-w-xl">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#e0563f] dark:text-[#d174d2] flex-shrink-0" />
                  <h3 className="text-sm md:text-base font-serif font-bold text-[#412653] dark:text-[#ffffff] tracking-wide">
                    {item.degree}
                  </h3>
                </div>
                <p className="text-xs text-[#3f567f] dark:text-white/80 font-medium">
                  {item.institution}
                </p>
              </div>

              <div className="flex flex-col items-end gap-1 text-[10px]">
                <span className="font-mono text-[#412653] dark:text-[#d174d2] bg-white dark:bg-[#3f567f] border border-[#d174d2]/60 dark:border-[#d174d2]/50 px-2 py-0.5 rounded font-bold shadow-xs">
                  {item.grade}
                </span>
                <span className="text-[#56476d] dark:text-white/75 flex items-center gap-1 font-mono text-[10px]">
                  <Calendar className="w-3 h-3 text-[#e0563f] dark:text-[#d174d2]" />
                  {item.period}
                </span>
              </div>
            </div>

            <p className="text-xs text-[#3f567f] dark:text-white/85 leading-relaxed font-normal">
              {item.description}
            </p>

            {item.researchTopic && (
              <div className="p-3 rounded-lg bg-white dark:bg-[#352046] border border-[#d174d2]/40 dark:border-white/30 text-xs text-[#412653] dark:text-[#ffffff] shadow-xs">
                <span className="text-[#412653] dark:text-[#d174d2] font-bold uppercase text-[9px] tracking-[0.2em] block mb-0.5">
                  Research Thesis & Focus:
                </span>
                <p className="text-[#342446] dark:text-white/90 font-normal">{item.researchTopic}</p>
              </div>
            )}

            {/* Highlights */}
            {item.highlights && item.highlights.length > 0 && (
              <div className="space-y-1.5 pt-1">
                <span className="text-[9px] font-bold text-[#56476d] dark:text-white/75 uppercase tracking-[0.2em] block">
                  Key Academic Honors:
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {item.highlights.map((hl, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#3f567f] dark:text-white/85 font-normal">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#e0563f] dark:text-[#d174d2] mt-0.5 flex-shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Courses Chips */}
            {item.keyCourses && item.keyCourses.length > 0 && (
              <div className="pt-2 border-t border-[#dfd2e8] dark:border-white/20">
                <span className="text-[9px] font-bold text-[#56476d] dark:text-white/75 uppercase tracking-[0.2em] block mb-1.5">
                  Advanced Coursework:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {item.keyCourses.map((c, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-[#3f567f] text-[#3f567f] dark:text-white/85 border border-[#dfd2e8] dark:border-white/25 font-medium"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </DivisionWrapper>
  );
};
