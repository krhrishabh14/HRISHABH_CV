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
              className="p-4 rounded-xl bg-[#faf8f2] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] hover:border-[#c5a059] dark:hover:border-[#d4af37] shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-3 group relative overflow-hidden"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-lg bg-white dark:bg-[#1e1e1e] border border-[#c5a059]/50 dark:border-[#d4af37]/50 flex items-center justify-center text-[#b89047] dark:text-[#d4af37] group-hover:scale-105 shadow-xs transition-transform">
                    <DynamicIcon name={link.icon} className="w-4 h-4 text-[#b89047] dark:text-[#d4af37]" />
                  </div>
                  {link.badge && (
                    <span className="text-[9px] font-mono tracking-wider uppercase px-2 py-0.5 rounded bg-white dark:bg-[#1e1e1e] text-[#8c6b23] dark:text-[#d4af37] border border-[#c5a059]/40 dark:border-[#d4af37]/40 font-bold shadow-xs">
                      {link.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h4 className="text-sm font-serif font-bold text-[#0a0a0a] dark:text-[#ffffff] group-hover:text-[#8c6b23] dark:group-hover:text-[#d4af37] transition-colors flex items-center gap-1.5">
                    {link.title}
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 text-[#b89047] dark:text-[#d4af37] transition-opacity" />
                  </h4>
                  <span className="text-[9px] font-mono text-[#666666] dark:text-[#999999] uppercase tracking-wider font-semibold">
                    {link.category}
                  </span>
                </div>

                <p className="text-xs text-[#444444] dark:text-[#cccccc] leading-relaxed font-normal">
                  {link.description}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#e8dfcf] dark:border-[#2a261c] text-xs">
                <span className="font-mono text-[10px] text-[#555555] dark:text-[#aaaaaa] truncate">
                  {displayUrl}
                </span>
                <button
                  type="button"
                  onClick={(e) => handleCopy(link.url, link.id, e)}
                  title={copiedId === link.id ? 'Copied!' : 'Copy'}
                  aria-label={`Copy ${link.title}`}
                  className="p-1.5 rounded-lg bg-white dark:bg-[#1e1e1e] hover:bg-[#faf7f0] dark:hover:bg-[#282828] text-[#555555] dark:text-[#aaaaaa] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] border border-[#e8dfcf] dark:border-[#332e22] transition-colors shadow-xs flex-shrink-0 cursor-pointer"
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
