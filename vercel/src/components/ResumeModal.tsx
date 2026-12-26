import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ACADEMIC_DATA,
  EXPERIENCE_DATA,
  SKILLS_DATA,
  PROJECTS_DATA,
  LANGUAGES_DATA,
  ACHIEVEMENTS_DATA,
} from '../data/portfolioData';
import { X, Printer, Mail, Phone, MapPin, Globe } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { DefaultAvatarSvg } from './DefaultAvatarSvg';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const { profile, avatarSrc } = useProfile();
  const [imageLoadFailed, setImageLoadFailed] = useState<boolean>(false);

  useEffect(() => {
    setImageLoadFailed(false);
  }, [avatarSrc]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  const programmingLanguages = LANGUAGES_DATA.filter((l) => l.type === 'programming');

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="resume-modal-root"
          key="resume-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-md overflow-y-auto print:p-0 print:bg-white"
        >
          <motion.div
            id="resume-modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-white dark:bg-[#121212] border-2 border-[#c5a059]/40 dark:border-[#d4af37]/40 rounded-2xl shadow-2xl overflow-hidden my-6 print:border-0 print:shadow-none print:bg-white print:text-black"
          >
            {/* Top Bar for Modal Controls (Hidden in Print) */}
            <div className="p-4 bg-[#faf8f2] dark:bg-[#181818] border-b border-[#e8dfcf] dark:border-[#2a261c] flex items-center justify-between gap-2 print:hidden">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-[#b89047] dark:bg-[#d4af37] flex-shrink-0" />
                <h3
                  id="resume-modal-title"
                  className="text-xs font-mono font-bold text-[#0a0a0a] dark:text-[#ffffff] uppercase tracking-[0.18em] truncate"
                >
                  Curriculum Vitae — {profile.name}
                </h3>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#c5a059] dark:bg-[#d4af37] hover:bg-[#b89047] dark:hover:bg-[#e5c158] text-[#0a0a0a] text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer uppercase tracking-wider border border-[#b89047] dark:border-[#d4af37]"
                >
                  <Printer className="w-3.5 h-3.5 text-[#0a0a0a]" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV preview"
                  className="p-1.5 rounded-xl bg-white dark:bg-[#222222] hover:bg-[#f5eedf] dark:hover:bg-[#2d2d2d] text-[#555555] dark:text-[#aaaaaa] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] border border-[#e8dfcf] dark:border-[#332e22] transition-colors cursor-pointer shadow-xs"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Canvas */}
            <div
              id="resume-print-canvas"
              className="p-6 md:p-8 space-y-5 max-h-[80vh] overflow-y-auto print:max-h-none print:overflow-visible text-[#0a0a0a] dark:text-[#f5f5f5] print:text-black print:p-0 custom-scrollbar"
            >
              {/* Resume Header */}
              <div className="border-b border-[#e8dfcf] dark:border-[#2a261c] print:border-zinc-300 pb-4 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#c5a059] dark:border-[#d4af37] print:border-zinc-800 shadow-md flex-shrink-0 bg-[#faf8f2] dark:bg-[#1a1a1a] flex items-center justify-center">
                      {!imageLoadFailed && avatarSrc ? (
                        <img
                          src={avatarSrc}
                          alt={profile.name}
                          width={64}
                          height={64}
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover rounded-full"
                          onError={() => setImageLoadFailed(true)}
                        />
                      ) : (
                        <DefaultAvatarSvg className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div>
                      <h1 className="text-xl md:text-2xl font-serif font-bold tracking-wider text-[#0a0a0a] dark:text-[#ffffff] print:text-black uppercase">
                        {profile.name}
                      </h1>
                      <p className="text-[11px] font-bold text-[#8c6b23] dark:text-[#d4af37] print:text-zinc-800 tracking-[0.14em] uppercase mt-0.5">
                        {profile.title}
                      </p>
                    </div>
                  </div>

                  <div className="text-[11px] font-mono text-[#444444] dark:text-[#aaaaaa] print:text-zinc-700 space-y-1 sm:text-right">
                    <div className="flex sm:justify-end items-center gap-1.5">
                      <Phone className="w-3 h-3 text-[#b89047] dark:text-[#d4af37] print:text-zinc-700" />
                      <span>{profile.phone}</span>
                    </div>
                    <div className="flex sm:justify-end items-center gap-1.5">
                      <Mail className="w-3 h-3 text-[#b89047] dark:text-[#d4af37] print:text-zinc-700" />
                      <span>{profile.email}</span>
                    </div>
                    <div className="flex sm:justify-end items-center gap-1.5">
                      <MapPin className="w-3 h-3 text-[#b89047] dark:text-[#d4af37] print:text-zinc-700" />
                      <span>{profile.location}</span>
                    </div>
                  </div>
                </div>

                {/* Social Links line */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] font-mono text-[#555555] dark:text-[#b0b0b0] print:text-zinc-700">
                  {profile.socials.map((s) => (
                    <a
                      key={s.platform}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#8c6b23] dark:hover:text-[#d4af37]"
                    >
                      <Globe className="w-3 h-3 text-[#b89047] dark:text-[#d4af37] print:text-zinc-700" />
                      <span>
                        {s.platform}: {s.url.replace(/^https?:\/\/(www\.)?/, '')}
                      </span>
                    </a>
                  ))}
                </div>

                <p className="text-xs text-[#444444] dark:text-[#cccccc] print:text-zinc-700 leading-relaxed pt-1 font-normal">
                  {profile.bio} {profile.summary}
                </p>
              </div>

              {/* Experience */}
              <div className="space-y-2.5">
                <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#8c6b23] dark:text-[#d4af37] print:text-zinc-900 border-b border-[#e8dfcf] dark:border-[#2a261c] print:border-zinc-300 pb-1">
                  Experience
                </h2>
                <div className="space-y-3.5">
                  {EXPERIENCE_DATA.map((exp) => (
                    <div key={exp.id} className="space-y-1">
                      <div className="flex flex-wrap justify-between items-baseline text-xs">
                        <div>
                          <span className="font-serif font-bold text-[#0a0a0a] dark:text-[#ffffff] print:text-black text-sm">
                            {exp.role}
                          </span>
                          <span className="text-[#666666] dark:text-[#aaaaaa] print:text-zinc-600 ml-1.5">
                            — {exp.company} ({exp.companyType})
                          </span>
                        </div>
                        <span className="font-mono text-[#666666] dark:text-[#aaaaaa] print:text-zinc-600 text-[10px]">
                          {exp.period} | {exp.location}
                        </span>
                      </div>
                      <ul className="list-disc list-inside text-xs text-[#444444] dark:text-[#cccccc] print:text-zinc-700 space-y-0.5 font-normal">
                        {exp.achievements.map((ach, idx) => (
                          <li key={idx} className="leading-relaxed">
                            {ach}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="space-y-2.5">
                <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#8c6b23] dark:text-[#d4af37] print:text-zinc-900 border-b border-[#e8dfcf] dark:border-[#2a261c] print:border-zinc-300 pb-1">
                  Education
                </h2>
                <div className="space-y-2.5">
                  {ACADEMIC_DATA.map((item) => (
                    <div key={item.id} className="text-xs">
                      <div className="flex flex-wrap justify-between items-baseline">
                        <span className="font-serif font-bold text-[#0a0a0a] dark:text-[#ffffff] print:text-black text-sm">
                          {item.degree}
                        </span>
                        <span className="font-mono text-[#666666] dark:text-[#aaaaaa] print:text-zinc-600 text-[10px]">
                          {item.period} · {item.grade}
                        </span>
                      </div>
                      <p className="text-[#666666] dark:text-[#aaaaaa] print:text-zinc-600 font-normal">
                        {item.institution}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div className="space-y-2">
                <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#8c6b23] dark:text-[#d4af37] print:text-zinc-900 border-b border-[#e8dfcf] dark:border-[#2a261c] print:border-zinc-300 pb-1">
                  Selected Projects
                </h2>
                <div className="space-y-2">
                  {PROJECTS_DATA.filter((p) => p.status !== 'In Progress').map((p) => (
                    <div key={p.id} className="text-xs text-[#444444] dark:text-[#cccccc] print:text-zinc-700 leading-relaxed">
                      <span className="font-bold text-[#0a0a0a] dark:text-[#ffffff] print:text-black">
                        {p.title}
                      </span>
                      {p.metrics ? (
                        <span className="font-mono text-[10px] text-[#8c6b23] dark:text-[#d4af37] print:text-zinc-700 ml-1.5">
                          ({p.metrics})
                        </span>
                      ) : null}
                      <span>: {p.description}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hackathons / Achievements */}
              {ACHIEVEMENTS_DATA.length > 0 && (
                <div className="space-y-2">
                  <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#8c6b23] dark:text-[#d4af37] print:text-zinc-900 border-b border-[#e8dfcf] dark:border-[#2a261c] print:border-zinc-300 pb-1">
                    Hackathons
                  </h2>
                  {ACHIEVEMENTS_DATA.map((a) => (
                    <div key={a.id} className="flex flex-wrap justify-between items-baseline text-xs text-[#444444] dark:text-[#cccccc] print:text-zinc-700">
                      <span>
                        <strong className="text-[#0a0a0a] dark:text-[#ffffff] print:text-black">{a.title}</strong> ({a.organization}) — {a.description}
                      </span>
                      <span className="font-mono text-[10px]">{a.date}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Key Skills & Languages */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#8c6b23] dark:text-[#d4af37] print:text-zinc-900 border-b border-[#e8dfcf] dark:border-[#2a261c] print:border-zinc-300 pb-1">
                    Technical Focus
                  </h2>
                  <ul className="space-y-1 text-xs text-[#333333] dark:text-[#cccccc] print:text-zinc-800 font-normal">
                    {SKILLS_DATA.map((s) => (
                      <li key={s.name}>• {s.name}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h2 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#8c6b23] dark:text-[#d4af37] print:text-zinc-900 border-b border-[#e8dfcf] dark:border-[#2a261c] print:border-zinc-300 pb-1">
                    Languages
                  </h2>
                  <ul className="space-y-1 text-xs text-[#333333] dark:text-[#cccccc] print:text-zinc-800 font-normal">
                    {programmingLanguages.map((l) => (
                      <li key={l.name}>
                        • <strong>{l.name}</strong> — {l.proficiency}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
