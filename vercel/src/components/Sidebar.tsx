import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  Copy,
  Check,
  MapPin,
  Clock,
  MessageSquareCode,
  FileText,
} from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { DefaultAvatarSvg } from './DefaultAvatarSvg';
import { DynamicIcon } from './DynamicIcon';

interface SidebarProps {
  onOpenResume: () => void;
  onNavigateToConnect: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenResume, onNavigateToConnect }) => {
  const { profile, avatarSrc } = useProfile();
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState<string>('');
  const [imageLoadFailed, setImageLoadFailed] = useState<boolean>(false);

  useEffect(() => {
    setImageLoadFailed(false);
  }, [avatarSrc]);

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setCurrentTime(new Intl.DateTimeFormat([], options).format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField(null);
      }, 2000);
    } catch {
      // Clipboard API may be unavailable in insecure contexts
    }
  };

  return (
    <aside
      id="portfolio-sidebar"
      aria-label="Profile and contact sidebar"
      className="w-full lg:w-[285px] xl:w-[310px] lg:min-h-full flex-shrink-0 flex flex-col gap-3 bg-white dark:bg-[#0e0e0e] border border-[#c5a059]/30 dark:border-[#d4af37]/30 rounded-2xl p-4 sm:p-5 shadow-xl shadow-[#c5a059]/5 dark:shadow-[#000000]/60 relative overflow-hidden transition-colors duration-300"
    >
      {/* Subtle top champagne gold accent line */}
      <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#c5a059] dark:via-[#d4af37] to-transparent opacity-90" />

      {/* 1. Circular Profile Picture */}
      <div className="flex flex-col items-center pt-1">
        <div className="relative">
          <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-[#c5a059]/35 via-transparent to-[#d4af37]/35 blur-md opacity-80" />

          <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#fdfbf7] dark:bg-[#151515] border-2 border-[#c5a059] dark:border-[#d4af37] p-1 flex flex-col items-center justify-center text-center shadow-xl overflow-hidden">
            {!imageLoadFailed && avatarSrc ? (
              <img
                src={avatarSrc}
                alt={profile.name}
                width={128}
                height={128}
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full"
                onError={() => setImageLoadFailed(true)}
              />
            ) : (
              <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center bg-[#f7f5ee] dark:bg-[#1a1a1a]">
                <DefaultAvatarSvg className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          {/* Open-to-opportunities beacon */}
          <div
            title={profile.status}
            className="absolute bottom-1 right-0 flex items-center gap-1.5 bg-white dark:bg-[#151515] border border-[#c5a059] dark:border-[#d4af37] px-2 py-0.5 rounded-full text-[9px] text-[#8c6b23] dark:text-[#e5c158] font-bold shadow-md z-20"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#10b981]" />
            </span>
            <span className="text-[8px] uppercase tracking-[0.18em] font-bold text-[#8c6b23] dark:text-[#e5c158]">
              Active
            </span>
          </div>
        </div>
      </div>

      {/* 2. Name Pill */}
      <div
        id="sidebar-name-pill"
        className="w-full bg-[#fdfbf7] dark:bg-[#141414] border-2 border-[#c5a059]/70 dark:border-[#d4af37]/70 rounded-xl py-2.5 px-4 text-center shadow-[0_2px_10px_rgba(197,160,89,0.12)] dark:shadow-[0_2px_12px_rgba(212,175,55,0.18)]"
      >
        <h1 className="text-lg font-serif font-bold tracking-wider text-[#0a0a0a] dark:text-[#ffffff] uppercase">
          {profile.name}
        </h1>
      </div>

      {/* 3. Title / Role Pill */}
      <div
        id="sidebar-title-pill"
        className="w-full bg-[#f8f6f0] dark:bg-[#181818] border border-[#e8dfcf] dark:border-[#2a261c] rounded-xl py-2 px-3 text-center"
      >
        <p className="text-[10px] font-bold tracking-[0.16em] text-[#8c6b23] dark:text-[#d4af37] uppercase leading-relaxed">
          {profile.title}
        </p>
      </div>

      {/* 4. Contact Information Card */}
      <div
        id="sidebar-contact-card"
        className="w-full bg-[#faf8f2] dark:bg-[#141414] border border-[#e8dfcf] dark:border-[#2a261c] rounded-xl p-3 text-xs text-[#0a0a0a] dark:text-[#f5f5f5] space-y-2.5 shadow-xs"
      >
        {/* Phone row */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2 min-w-0">
            <Phone className="w-3.5 h-3.5 text-[#b89047] dark:text-[#d4af37] mt-0.5 flex-shrink-0" />
            <div className="min-w-0">
              <span className="block text-[9px] font-bold text-[#666666] dark:text-[#999999] uppercase tracking-[0.18em]">
                Phone
              </span>
              <a
                href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                className="font-mono text-[#0a0a0a] dark:text-[#f5f5f5] hover:text-[#8c6b23] dark:hover:text-[#d4af37] transition-colors font-bold break-all text-[11px]"
              >
                {profile.phone}
              </a>
            </div>
          </div>
          <button
            id="copy-phone-btn"
            type="button"
            onClick={() => handleCopy(profile.phone, 'phone')}
            title={copiedField === 'phone' ? 'Copied!' : 'Copy phone number'}
            aria-label={copiedField === 'phone' ? 'Phone number copied' : 'Copy phone number'}
            className="p-1.5 rounded-lg bg-white dark:bg-[#1e1e1e] hover:bg-[#f5eedf] dark:hover:bg-[#282828] text-[#555555] dark:text-[#aaaaaa] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] border border-[#e8dfcf] dark:border-[#332e22] transition-all flex-shrink-0 cursor-pointer shadow-xs"
          >
            {copiedField === 'phone' ? (
              <Check className="w-3.5 h-3.5 text-[#10b981]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        <div className="h-px bg-[#e8dfcf] dark:bg-[#2a261c]" />

        {/* Email row */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2 min-w-0">
            <Mail className="w-3.5 h-3.5 text-[#b89047] dark:text-[#d4af37] mt-0.5 flex-shrink-0" />
            <div className="min-w-0">
              <span className="block text-[9px] font-bold text-[#666666] dark:text-[#999999] uppercase tracking-[0.18em]">
                Email
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="font-mono text-[#0a0a0a] dark:text-[#f5f5f5] hover:text-[#8c6b23] dark:hover:text-[#d4af37] transition-colors font-bold break-all text-[11px]"
              >
                {profile.email}
              </a>
            </div>
          </div>
          <button
            id="copy-email-btn"
            type="button"
            onClick={() => handleCopy(profile.email, 'email')}
            title={copiedField === 'email' ? 'Copied!' : 'Copy email address'}
            aria-label={copiedField === 'email' ? 'Email address copied' : 'Copy email address'}
            className="p-1.5 rounded-lg bg-white dark:bg-[#1e1e1e] hover:bg-[#f5eedf] dark:hover:bg-[#282828] text-[#555555] dark:text-[#aaaaaa] hover:text-[#0a0a0a] dark:hover:text-[#ffffff] border border-[#e8dfcf] dark:border-[#332e22] transition-all flex-shrink-0 cursor-pointer shadow-xs"
          >
            {copiedField === 'email' ? (
              <Check className="w-3.5 h-3.5 text-[#10b981]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        <div className="h-px bg-[#e8dfcf] dark:bg-[#2a261c]" />

        {/* Location & IST Time */}
        <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] text-[#555555] dark:text-[#a0a0a0] pt-0.5">
          <div className="flex items-center gap-1 min-w-0">
            <MapPin className="w-3 h-3 text-[#b89047] dark:text-[#d4af37] flex-shrink-0" />
            <span className="text-[#333333] dark:text-[#d4d4d4] font-medium truncate">
              {profile.location || 'India'}
            </span>
          </div>
          <div className="flex items-center gap-1 font-mono text-[#333333] dark:text-[#d4d4d4] flex-shrink-0">
            <Clock className="w-3 h-3 text-[#b89047] dark:text-[#d4af37]" />
            <span className="font-semibold">{currentTime || 'IST'}</span>
          </div>
        </div>
      </div>

      {/* 5. Quick Actions */}
      <div className="flex flex-col gap-2 pt-0.5">
        <button
          id="sidebar-resume-btn"
          type="button"
          onClick={onOpenResume}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#c5a059] dark:bg-[#d4af37] hover:bg-[#b89047] dark:hover:bg-[#e5c158] text-[#0a0a0a] font-bold text-[10px] uppercase tracking-[0.18em] shadow-md shadow-[#c5a059]/20 dark:shadow-[#d4af37]/20 transition-all active:scale-95 cursor-pointer border border-[#b89047] dark:border-[#d4af37]"
        >
          <FileText className="w-3.5 h-3.5 text-[#0a0a0a]" />
          <span>View / Download CV</span>
        </button>

        <button
          id="sidebar-talk-btn"
          type="button"
          onClick={onNavigateToConnect}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white dark:bg-[#161616] hover:bg-[#fbf9f4] dark:hover:bg-[#202020] border-2 border-[#c5a059]/60 dark:border-[#d4af37]/50 hover:border-[#b89047] dark:hover:border-[#d4af37] text-[#0a0a0a] dark:text-[#ffffff] font-bold text-[10px] uppercase tracking-[0.18em] transition-all active:scale-95 cursor-pointer shadow-xs"
        >
          <MessageSquareCode className="w-3.5 h-3.5 text-[#b89047] dark:text-[#d4af37]" />
          <span>Start Collaboration</span>
        </button>
      </div>

      {/* 6. Social Links Row (driven by profile.socials) */}
      <div className="mt-auto pt-2.5 border-t border-[#e8dfcf] dark:border-[#2a261c] flex items-center justify-around">
        {profile.socials.map((social) => (
          <a
            key={social.platform}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            title={`${social.platform} (${social.username})`}
            aria-label={social.platform}
            className="flex flex-col items-center gap-1 px-2.5 py-1.5 rounded-xl hover:bg-[#f5eedf] dark:hover:bg-[#222222] text-[#555555] dark:text-[#a0a0a0] hover:text-[#8c6b23] dark:hover:text-[#d4af37] transition-colors group"
          >
            <DynamicIcon
              name={social.icon}
              className="w-4 h-4 text-[#333333] dark:text-[#cccccc] group-hover:text-[#8c6b23] dark:group-hover:text-[#d4af37] transition-colors"
            />
            <span className="text-[8px] font-mono uppercase tracking-wider font-semibold">
              {social.platform}
            </span>
          </a>
        ))}
      </div>
    </aside>
  );
};
