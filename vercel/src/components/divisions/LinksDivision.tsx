import React, { useState } from 'react';
import { DivisionWrapper } from './DivisionWrapper';
import { LINKS_DATA } from '../../data/portfolioData';
import { DynamicIcon } from '../DynamicIcon';
import { ExternalLink, Copy, Check } from 'lucide-react';

export const LinksDivision: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (url: string, id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const value = url.startsWith('mailto:') ? url.replace(/^mailto:/, '') : url;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <DivisionWrapper
      id="links"
      title="LINKS"
      subtitle="Profiles and contact"
      iconName="ExternalLink"
      badgeText="CONNECT & REPOSITORIES"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {LINKS_DATA.map((link) => {
          const isExternal = link.url.startsWith('http');
          const displayUrl = link.url
            .replace(/^https?:\/\//, '')
            .replace(/^mailto:/, '');

          return (
            <a
              key={link.id}
              href={link.url}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              className="p-4 rounded-xl bg-[#f5f1f8] dark:bg-[#352046] border border-[#dfd2e8] dark:border-white/20 hover:border-[#d174d2] dark:hover:border-[#d174d2] shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-3 group relative overflow-hidden"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-lg bg-white dark:bg-[#3f567f] border border-[#d174d2]/50 dark:border-[#d174d2]/50 flex items-center justify-center text-[#e0563f] dark:text-[#d174d2] group-hover:scale-105 shadow-xs transition-transform">
                    <DynamicIcon name={link.icon} className="w-4 h-4 text-[#e0563f] dark:text-[#d174d2]" />
                  </div>
                  {link.badge && (
                    <span className="text-[9px] font-mono tracking-wider uppercase px-2 py-0.5 rounded bg-white dark:bg-[#3f567f] text-[#412653] dark:text-[#d174d2] border border-[#d174d2]/40 dark:border-white/30 font-bold shadow-xs">
                      {link.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h4 className="text-sm font-serif font-bold text-[#412653] dark:text-[#ffffff] group-hover:text-[#412653] dark:group-hover:text-[#d174d2] transition-colors flex items-center gap-1.5">
                    {link.title}
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 text-[#e0563f] dark:text-[#d174d2] transition-opacity" />
                  </h4>
                  <span className="text-[9px] font-mono text-[#56476d] dark:text-white/75 uppercase tracking-wider font-semibold">
                    {link.category}
                  </span>
                </div>

                <p className="text-xs text-[#3f567f] dark:text-white/85 leading-relaxed font-normal">
                  {link.description}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#dfd2e8] dark:border-white/20 text-xs">
                <span className="font-mono text-[10px] text-[#3f567f] dark:text-white/80 truncate">
                  {displayUrl}
                </span>
                <button
                  type="button"
                  onClick={(e) => handleCopy(link.url, link.id, e)}
                  title={copiedId === link.id ? 'Copied!' : 'Copy'}
                  aria-label={`Copy ${link.title}`}
                  className="p-1.5 rounded-lg bg-white dark:bg-[#3f567f] hover:bg-[#f2ebf7] dark:hover:bg-[#3b294f] text-[#3f567f] dark:text-white/80 hover:text-[#412653] dark:hover:text-[#ffffff] border border-[#dfd2e8] dark:border-white/25 transition-colors shadow-xs flex-shrink-0 cursor-pointer"
                >
                  {copiedId === link.id ? (
                    <Check className="w-3.5 h-3.5 text-[#10b981]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </a>
          );
        })}
      </div>
    </DivisionWrapper>
  );
};
