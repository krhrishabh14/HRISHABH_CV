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
                    ? 'bg-[#f5eef9] dark:bg-[#412653] text-[#412653] dark:text-[#ffffff] shadow-xs border-2 border-[#e0563f] dark:border-[#d174d2]'
                    : 'bg-white dark:bg-[#3f567f] text-[#3f567f] dark:text-white/80 hover:text-[#412653] dark:hover:text-[#ffffff] border border-[#dfd2e8] dark:border-white/20 hover:bg-[#f2ebf7] dark:hover:bg-[#2b1e39]'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[9px] font-mono px-1.5 rounded-full ${
                    isActive
                      ? 'bg-[#d174d2]/20 dark:bg-[#d174d2]/25 text-[#412653] dark:text-[#d174d2]'
                      : 'bg-[#f4efe4] dark:bg-[#1f1f1f] text-[#56476d] dark:text-white/75'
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
              className="p-4 rounded-xl bg-[#f5f1f8] dark:bg-[#352046] border border-[#dfd2e8] dark:border-white/20 hover:border-[#d174d2] dark:hover:border-[#d174d2] shadow-xs transition-all space-y-2 group"
            >
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-xs md:text-sm font-bold text-[#412653] dark:text-[#ffffff] group-hover:text-[#412653] dark:group-hover:text-[#d174d2] leading-snug transition-colors">
                  {skill.name}
                </h4>
                <span className="text-[8px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-white dark:bg-[#3f567f] text-[#412653] dark:text-[#d174d2] border border-[#d174d2]/40 dark:border-white/30 font-bold flex-shrink-0">
                  {categoryLabels[skill.category] || skill.category}
                </span>
              </div>
              <p className="text-xs text-[#3f567f] dark:text-white/85 leading-relaxed font-normal">
                {skill.highlight}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </DivisionWrapper>
  );
};
