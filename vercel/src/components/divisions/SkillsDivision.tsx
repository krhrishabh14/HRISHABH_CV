import React, { useState } from 'react';
import { motion } from 'motion/react';
import { DivisionWrapper } from './DivisionWrapper';
import { SKILLS_DATA } from '../../data/portfolioData';

export const SkillsDivision: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Domains', count: SKILLS_DATA.length },
    {
      id: 'ai-ml',
      label: 'AI & Neural Systems',
      count: SKILLS_DATA.filter((s) => s.category === 'ai-ml').length,
    },
    {
      id: 'engineering',
      label: 'Systems & Hardware',
      count: SKILLS_DATA.filter((s) => s.category === 'engineering').length,
    },
    {
      id: 'architecture',
      label: 'Web & APIs',
      count: SKILLS_DATA.filter((s) => s.category === 'architecture').length,
    },
  ];

  const categoryLabels: Record<string, string> = {
    'ai-ml': 'AI & ML',
    engineering: 'Systems',
    architecture: 'Web & APIs',
    leadership: 'Leadership',
  };

  const filteredSkills =
    selectedCategory === 'all'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((s) => s.category === selectedCategory);

  return (
    <DivisionWrapper
      id="skills"
      title="SKILLS"
      subtitle="GPU computing, systems, hardware design and applied AI"
      iconName="Cpu"
      badgeText="FOCUS AREAS"
    >
      <div className="space-y-4">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`text-[10px] uppercase tracking-[0.14em] px-3 py-1.5 rounded-xl font-bold transition-all select-none cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#fcf8ef] dark:bg-[#1c180f] text-[#0a0a0a] dark:text-[#ffffff] shadow-xs border-2 border-[#b89047] dark:border-[#d4af37]'
                    : 'bg-white dark:bg-[#121212] text-[#555555] dark:text-[#a8a8a8] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] border border-[#e8dfcf] dark:border-[#2a261c] hover:bg-[#faf7f0] dark:hover:bg-[#1c1c1c]'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[9px] font-mono px-1.5 rounded-full ${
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

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03 }}
              className="p-4 rounded-xl bg-[#faf8f2] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] hover:border-[#c5a059] dark:hover:border-[#d4af37] shadow-xs transition-all space-y-2 group"
            >
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-xs md:text-sm font-bold text-[#0a0a0a] dark:text-[#f5f5f5] group-hover:text-[#8c6b23] dark:group-hover:text-[#d4af37] leading-snug transition-colors">
                  {skill.name}
                </h4>
                <span className="text-[8px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-white dark:bg-[#1e1e1e] text-[#8c6b23] dark:text-[#d4af37] border border-[#c5a059]/40 dark:border-[#d4af37]/40 font-bold flex-shrink-0">
                  {categoryLabels[skill.category] || skill.category}
                </span>
              </div>
              <p className="text-xs text-[#444444] dark:text-[#cccccc] leading-relaxed font-normal">
                {skill.highlight}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </DivisionWrapper>
  );
};
