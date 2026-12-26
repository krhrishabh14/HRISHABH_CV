import React from 'react';
import { DivisionWrapper } from './DivisionWrapper';
import { LANGUAGES_DATA } from '../../data/portfolioData';
import { Code2, Globe } from 'lucide-react';

export const LanguagesDivision: React.FC = () => {
  const programmingLangs = LANGUAGES_DATA.filter((l) => l.type === 'programming');
  const spokenLangs = LANGUAGES_DATA.filter((l) => l.type === 'spoken');

  return (
    <DivisionWrapper
      id="languages"
      title="LANGUAGES"
      subtitle="Syntactic & linguistic fluency across computational and natural languages"
      iconName="Code2"
      badgeText="SYSTEMS & SPOKEN"
    >
      <div className="space-y-6">
        {/* Programming Languages */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#56476d] dark:text-white/80">
            <Code2 className="w-3.5 h-3.5 text-[#e0563f] dark:text-[#d174d2]" />
            <span>Core Computational Languages</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {programmingLangs.map((lang) => (
              <div
                key={lang.name}
                className="p-4 rounded-xl bg-[#f5f1f8] dark:bg-[#352046] border border-[#dfd2e8] dark:border-white/20 hover:border-[#d174d2] dark:hover:border-[#d174d2] shadow-xs transition-all space-y-2.5"
              >
                <div className="space-y-0.5">
                  <h4 className="text-sm font-bold text-[#412653] dark:text-[#ffffff] flex items-center gap-2">
                    {lang.name}
                  </h4>
                  <p className="text-[10px] text-[#412653] dark:text-[#d174d2] uppercase tracking-wider font-bold">
                    {lang.proficiency}
                  </p>
                </div>

                <p className="text-xs text-[#3f567f] dark:text-white/85 leading-relaxed font-normal">
                  {lang.context}
                </p>

                {lang.favoriteFrameworks && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {lang.favoriteFrameworks.map((fw, fwIdx) => (
                      <span
                        key={fwIdx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-[#3f567f] text-[#3f567f] dark:text-white/80 border border-[#dfd2e8] dark:border-white/20 font-medium"
                      >
                        {fw}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Spoken Languages */}
        <div className="space-y-3 pt-2 border-t border-[#dfd2e8] dark:border-white/20">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#56476d] dark:text-white/80">
            <Globe className="w-3.5 h-3.5 text-[#e0563f] dark:text-[#d174d2]" />
            <span>Spoken & Communication Languages</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {spokenLangs.map((lang) => (
              <div
                key={lang.name}
                className="p-4 rounded-xl bg-[#f5f1f8] dark:bg-[#352046] border border-[#dfd2e8] dark:border-white/20 hover:border-[#d174d2] dark:hover:border-[#d174d2] shadow-xs transition-all flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-white dark:bg-[#3f567f] border border-[#d174d2]/50 dark:border-[#d174d2]/50 flex items-center justify-center text-[#e0563f] dark:text-[#d174d2] shadow-xs flex-shrink-0">
                  <Globe className="w-4 h-4 text-[#e0563f] dark:text-[#d174d2]" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-[#412653] dark:text-[#ffffff]">{lang.name}</h4>
                    <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white dark:bg-[#3f567f] text-[#412653] dark:text-[#d174d2] border border-[#d174d2]/40 dark:border-white/30 font-bold shadow-xs">
                      {lang.proficiency}
                    </span>
                  </div>
                  <p className="text-xs text-[#3f567f] dark:text-white/80 font-normal">{lang.context}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DivisionWrapper>
  );
};
