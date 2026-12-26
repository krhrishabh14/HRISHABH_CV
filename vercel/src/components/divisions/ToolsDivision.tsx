import React, { useState } from 'react';
import { motion } from 'motion/react';
import { DivisionWrapper } from './DivisionWrapper';
import { TOOLS_DATA } from '../../data/portfolioData';
import { DynamicIcon } from '../DynamicIcon';

export const ToolsDivision: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Toolchains', count: TOOLS_DATA.length },
    {
      id: 'AI & ML Frameworks',
      label: 'AI & ML',
      count: TOOLS_DATA.filter((t) => t.category === 'AI & ML Frameworks').length,
    },
    {
      id: 'Cloud & Distributed',
      label: 'APIs',
      count: TOOLS_DATA.filter((t) => t.category === 'Cloud & Distributed').length,
    },
    {
      id: 'Development & DevSecOps',
      label: 'Development',
      count: TOOLS_DATA.filter((t) => t.category === 'Development & DevSecOps').length,
    },
    {
      id: 'Edge & Embedded',
      label: 'Edge & Hardware',
      count: TOOLS_DATA.filter((t) => t.category === 'Edge & Embedded').length,
    },
  ];

  const filteredTools =
    selectedCat === 'all'
      ? TOOLS_DATA
      : TOOLS_DATA.filter((t) => t.category === selectedCat);

  return (
    <DivisionWrapper
      id="tools"
      title="TOOLS"
      subtitle="Frameworks, toolchains and hardware platforms"
      iconName="Wrench"
      badgeText={`${filteredTools.length} TOOLS`}
    >
      <div className="space-y-4">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((c) => {
            const isActive = selectedCat === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCat(c.id)}
                className={`text-[10px] uppercase tracking-[0.14em] px-3 py-1.5 rounded-xl font-bold transition-all select-none cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#fcf8ef] dark:bg-[#1c180f] text-[#0a0a0a] dark:text-[#ffffff] shadow-xs border-2 border-[#b89047] dark:border-[#d4af37]'
                    : 'bg-white dark:bg-[#121212] text-[#555555] dark:text-[#a8a8a8] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] border border-[#e8dfcf] dark:border-[#2a261c] hover:bg-[#faf7f0] dark:hover:bg-[#1c1c1c]'
                }`}
              >
                <span>{c.label}</span>
                <span
                  className={`text-[9px] font-mono px-1.5 rounded-full ${
                    isActive
                      ? 'bg-[#b89047]/20 dark:bg-[#d4af37]/25 text-[#8c6b23] dark:text-[#e5c158]'
                      : 'bg-[#f4efe4] dark:bg-[#1f1f1f] text-[#666666] dark:text-[#999999]'
                  }`}
                >
                  {c.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filteredTools.map((tool, idx) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.025 }}
              whileHover={{ y: -2 }}
              className="p-3.5 rounded-xl bg-[#faf8f2] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] hover:border-[#c5a059] dark:hover:border-[#d4af37] shadow-xs hover:shadow-md transition-all flex items-start gap-3 group"
            >
              <div className="w-9 h-9 rounded-lg bg-white dark:bg-[#1e1e1e] border border-[#c5a059]/50 dark:border-[#d4af37]/50 flex items-center justify-center text-[#b89047] dark:text-[#d4af37] group-hover:text-[#8c6b23] dark:group-hover:text-[#e5c158] shadow-xs transition-all flex-shrink-0 mt-0.5">
                <DynamicIcon name={tool.icon || 'Wrench'} className="w-4 h-4" />
              </div>

              <div className="space-y-1 min-w-0 flex-1">
                <h4 className="text-xs font-bold text-[#0a0a0a] dark:text-[#f5f5f5] group-hover:text-[#8c6b23] dark:group-hover:text-[#d4af37] truncate transition-colors">
                  {tool.name}
                </h4>
                <p className="text-[11px] text-[#555555] dark:text-[#aaaaaa] line-clamp-2 leading-relaxed font-normal">
                  {tool.useCase}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </DivisionWrapper>
  );
};
