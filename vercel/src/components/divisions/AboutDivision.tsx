import React from 'react';
import { motion } from 'motion/react';
import { DivisionWrapper } from './DivisionWrapper';
import { Sparkles, Brain, Cpu, Rocket, Terminal, ShieldCheck, ArrowUpRight, FolderGit2, Briefcase } from 'lucide-react';
import { useProfile } from '../../context/ProfileContext';
import { SectionId } from '../../types';

interface AboutDivisionProps {
  onNavigateToSection?: (id: SectionId) => void;
  onNavigateToProjects?: (category: string) => void;
}

export const AboutDivision: React.FC<AboutDivisionProps> = ({
  onNavigateToSection,
  onNavigateToProjects,
}) => {
  const { profile } = useProfile();

  const pillars = [
    {
      title: 'GPU Computing',
      desc: 'CUDA kernels for matrix multiplication, convolution and reduction, profiled and benchmarked.',
      icon: Cpu,
      tag: 'CUDA',
      projectCategory: 'GPU Computing',
    },
    {
      title: 'Low-Level Systems',
      desc: 'Linux kernel modules and device drivers in C, with DMA, interrupts and concurrency control.',
      icon: ShieldCheck,
      tag: 'Linux',
      projectCategory: 'Systems',
    },
    {
      title: 'Hardware Design',
      desc: 'RISC-V RTL in Verilog / SystemVerilog, including a custom vector processing unit in progress.',
      icon: Rocket,
      tag: 'RTL',
      projectCategory: 'Hardware Design',
    },
    {
      title: 'Applied & Edge AI',
      desc: 'RAG pipelines, edge vision on Jetson and apps built on Indian-language AI models.',
      icon: Brain,
      tag: 'AI',
      projectCategory: 'Applied AI',
    },
  ];

  return (
    <DivisionWrapper
      id="about"
      title="ABOUT"
      subtitle="Who I am and what I build"
      iconName="User"
      badgeText="EMBEDDED · GPU · AI"
    >
      <div className="space-y-4">
        {/* Main hero statement */}
        <div className="p-4 rounded-xl bg-[#faf8f2] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] shadow-xs relative overflow-hidden transition-colors">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2 text-[#8c6b23] dark:text-[#d4af37] text-[10px] font-bold uppercase tracking-[0.2em] font-mono">
              <Sparkles className="w-3.5 h-3.5 text-[#8c6b23] dark:text-[#d4af37]" />
              <span>{profile.title || 'ECE (AI & ML) Student'}</span>
            </div>

            {onNavigateToSection && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigateToProjects?.('all')}
                  className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-white dark:bg-[#1e1e1e] hover:bg-[#fcf8ef] dark:hover:bg-[#262115] text-[#8c6b23] dark:text-[#d4af37] border border-[#c5a059]/50 dark:border-[#d4af37]/50 transition-colors cursor-pointer shadow-xs"
                >
                  <FolderGit2 className="w-3 h-3" />
                  <span>Projects</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateToSection('experience')}
                  className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-white dark:bg-[#1e1e1e] hover:bg-[#faf7f0] dark:hover:bg-[#252525] text-[#444444] dark:text-[#cccccc] border border-[#e8dfcf] dark:border-[#2a261c] transition-colors cursor-pointer shadow-xs"
                >
                  <Briefcase className="w-3 h-3 text-[#b89047] dark:text-[#d4af37]" />
                  <span>Experience</span>
                </button>
              </div>
            )}
          </div>

          <p className="text-[#0a0a0a] dark:text-[#ffffff] text-sm md:text-[15px] leading-relaxed mb-1.5 font-medium">
            {profile.bio}
          </p>
          <p className="text-[#444444] dark:text-[#b0b0b0] text-xs md:text-[13px] leading-relaxed font-normal">
            {profile.summary}
          </p>
        </div>

        {/* 4 Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3">
          {profile.metrics.map((m, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -2 }}
              className="p-3 rounded-xl bg-white dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] hover:border-[#c5a059] dark:hover:border-[#d4af37] shadow-xs hover:shadow-md transition-all text-center group"
            >
              <span className="text-2xl md:text-[26px] font-serif font-bold text-[#0a0a0a] dark:text-[#f5f5f5] group-hover:text-[#8c6b23] dark:group-hover:text-[#d4af37] tracking-tight transition-colors">
                {m.value}
              </span>
              <p className="text-[10px] font-bold text-[#8c6b23] dark:text-[#d4af37] mt-0.5 uppercase tracking-[0.16em]">
                {m.label}
              </p>
              <p className="text-[10px] text-[#555555] dark:text-[#999999] mt-0.5 line-clamp-1 font-medium">
                {m.detail}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Core Technical Pillars (interactive — click to jump to matching projects) */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#555555] dark:text-[#a0a0a0]">
              <Terminal className="w-3.5 h-3.5 text-[#8c6b23] dark:text-[#d4af37]" />
              <span>Core Technical Pillars</span>
            </div>
            <span className="text-[9px] font-mono text-[#5f5f5f] dark:text-[#9ca3af] hidden sm:inline">
              Select a pillar to view related projects
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <button
                  key={pillar.title}
                  type="button"
                  onClick={() => onNavigateToProjects?.(pillar.projectCategory)}
                  className="text-left p-3.5 rounded-xl bg-[#fdfbf7] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] hover:border-[#c5a059]/80 dark:hover:border-[#d4af37]/80 shadow-xs hover:shadow-md transition-all flex items-start gap-3 group cursor-pointer"
                >
                  <div className="p-2 rounded-lg bg-white dark:bg-[#1e1e1e] border border-[#c5a059]/50 dark:border-[#d4af37]/50 text-[#b89047] dark:text-[#d4af37] group-hover:text-[#8c6b23] dark:group-hover:text-[#e5c158] shadow-xs transition-all flex-shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs md:text-sm font-bold text-[#0a0a0a] dark:text-[#ffffff] group-hover:text-[#8c6b23] dark:group-hover:text-[#d4af37] transition-colors flex items-center gap-1">
                        <span>{pillar.title}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#b89047] dark:text-[#d4af37]" />
                      </h4>
                      <span className="text-[8px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-white dark:bg-[#1e1e1e] text-[#8c6b23] dark:text-[#d4af37] border border-[#c5a059]/40 dark:border-[#d4af37]/40 font-bold flex-shrink-0">
                        {pillar.tag}
                      </span>
                    </div>
                    <p className="text-xs text-[#444444] dark:text-[#a8a8a8] leading-relaxed font-normal">
                      {pillar.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </DivisionWrapper>
  );
};
