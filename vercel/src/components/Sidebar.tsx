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
      className="w-full lg:w-[285px] xl:w-[310px] lg:min-h-full flex-shrink-0 flex flex-col gap-3 bg-white dark:bg-[#3f567f] border border-[#d174d2]/30 dark:border-white/25 rounded-2xl p-4 sm:p-5 shadow-xl shadow-[#d174d2]/5 dark:shadow-[#000000]/60 relative overflow-hidden transition-colors duration-300"
    >
      {/* Subtle top champagne gold accent line */}
      <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#3f567f] via-[#d174d2] to-[#e0563f] opacity-95" />

      {/* 1. Circular Profile Picture */}
      <div className="flex flex-col items-center pt-1">
        <div className="relative">
          <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-[#d174d2]/35 via-transparent to-[#d174d2]/35 blur-md opacity-80" />

          <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#ffffff] dark:bg-[#352046] border-2 border-[#d174d2] dark:border-[#d174d2] p-1 flex flex-col items-center justify-center text-center shadow-xl overflow-hidden">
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
              <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center bg-[#f0eaf5] dark:bg-[#372047]">
                <DefaultAvatarSvg className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          {/* Open-to-opportunities beacon */}
          <div
            title={profile.status}
            className="absolute bottom-1 right-0 flex items-center gap-1.5 bg-white dark:bg-[#352046] border border-[#d174d2] dark:border-[#d174d2] px-2 py-0.5 rounded-full text-[9px] text-[#412653] dark:text-[#e0563f] font-bold shadow-md z-20"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#10b981]" />
            </span>
            <span className="text-[8px] uppercase tracking-[0.18em] font-bold text-[#412653] dark:text-[#e0563f]">
              Active
            </span>
          </div>
        </div>
      </div>

      {/* 2. Name Pill */}
      <div
        id="sidebar-name-pill"
        className="w-full bg-[#ffffff] dark:bg-[#352046] border-2 border-[#d174d2]/70 dark:border-[#d174d2]/70 rounded-xl py-2.5 px-4 text-center shadow-[0_2px_10px_rgba(65,38,83,0.12)] dark:shadow-[0_2px_12px_rgba(209,116,210,0.22)]"
      >
        <h1 className="text-lg font-serif font-bold tracking-wider text-[#412653] dark:text-[#ffffff] uppercase">
          {profile.name}
        </h1>
      </div>

      {/* 3. Title / Role Pill */}
      <div
        id="sidebar-title-pill"
        className="w-full bg-[#f3eef7] dark:bg-[#372047] border border-[#dfd2e8] dark:border-white/20 rounded-xl py-2 px-3 text-center"
      >
        <p className="text-[10px] font-bold tracking-[0.16em] text-[#412653] dark:text-[#d174d2] uppercase leading-relaxed">
          {profile.title}
        </p>
      </div>

      {/* 4. Contact Information Card */}
      <div
        id="sidebar-contact-card"
        className="w-full bg-[#f5f1f8] dark:bg-[#352046] border border-[#dfd2e8] dark:border-white/20 rounded-xl p-3 text-xs text-[#412653] dark:text-[#ffffff] space-y-2.5 shadow-xs"
      >
        {/* Phone row */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2 min-w-0">
            <Phone className="w-3.5 h-3.5 text-[#e0563f] dark:text-[#d174d2] mt-0.5 flex-shrink-0" />
            <div className="min-w-0">
              <span className="block text-[9px] font-bold text-[#56476d] dark:text-white/75 uppercase tracking-[0.18em]">
                Phone
              </span>
              <a
                href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                className="font-mono text-[#412653] dark:text-[#ffffff] hover:text-[#412653] dark:hover:text-[#d174d2] transition-colors font-bold break-all text-[11px]"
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
            className="p-1.5 rounded-lg bg-white dark:bg-[#3f567f] hover:bg-[#ecdff3] dark:hover:bg-[#3b294f] text-[#3f567f] dark:text-white/80 hover:text-[#412653] dark:hover:text-[#ffffff] border border-[#dfd2e8] dark:border-white/25 transition-all flex-shrink-0 cursor-pointer shadow-xs"
          >
            {copiedField === 'phone' ? (
              <Check className="w-3.5 h-3.5 text-[#10b981]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        <div className="h-px bg-[#dfd2e8] dark:bg-[#3b294e]" />

        {/* Email row */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2 min-w-0">
            <Mail className="w-3.5 h-3.5 text-[#e0563f] dark:text-[#d174d2] mt-0.5 flex-shrink-0" />
            <div className="min-w-0">
              <span className="block text-[9px] font-bold text-[#56476d] dark:text-white/75 uppercase tracking-[0.18em]">
                Email
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="font-mono text-[#412653] dark:text-[#ffffff] hover:text-[#412653] dark:hover:text-[#d174d2] transition-colors font-bold break-all text-[11px]"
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
            className="p-1.5 rounded-lg bg-white dark:bg-[#3f567f] hover:bg-[#ecdff3] dark:hover:bg-[#3b294f] text-[#3f567f] dark:text-white/80 hover:text-[#412653] dark:hover:text-[#ffffff] border border-[#dfd2e8] dark:border-white/25 transition-all flex-shrink-0 cursor-pointer shadow-xs"
          >
            {copiedField === 'email' ? (
              <Check className="w-3.5 h-3.5 text-[#10b981]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        <div className="h-px bg-[#dfd2e8] dark:bg-[#3b294e]" />

        {/* Location & IST Time */}
        <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] text-[#3f567f] dark:text-white/80 pt-0.5">
          <div className="flex items-center gap-1 min-w-0">
            <MapPin className="w-3 h-3 text-[#e0563f] dark:text-[#d174d2] flex-shrink-0" />
            <span className="text-[#3f567f] dark:text-white/90 font-medium truncate">
              {profile.location || 'India'}
            </span>
          </div>
          <div className="flex items-center gap-1 font-mono text-[#3f567f] dark:text-white/90 flex-shrink-0">
            <Clock className="w-3 h-3 text-[#e0563f] dark:text-[#d174d2]" />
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
          className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#e0563f] hover:bg-[#c94731] text-[#ffffff] font-bold text-[10px] uppercase tracking-[0.18em] shadow-md shadow-[#e0563f]/25 transition-all active:scale-95 cursor-pointer border border-[#e0563f]"
        >
          <FileText className="w-3.5 h-3.5 text-[#ffffff]" />
          <span>View / Download CV</span>
        </button>

        <button
          id="sidebar-talk-btn"
          type="button"
          onClick={onNavigateToConnect}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white dark:bg-[#352046] hover:bg-[#f7f3fa] dark:hover:bg-[#322344] border-2 border-[#d174d2]/60 dark:border-[#d174d2]/50 hover:border-[#e0563f] dark:hover:border-[#d174d2] text-[#412653] dark:text-[#ffffff] font-bold text-[10px] uppercase tracking-[0.18em] transition-all active:scale-95 cursor-pointer shadow-xs"
        >
          <MessageSquareCode className="w-3.5 h-3.5 text-[#e0563f] dark:text-[#d174d2]" />
          <span>Start Collaboration</span>
        </button>
      </div>

      {/* 6. Social Links Row (driven by profile.socials) */}
      <div className="mt-auto pt-2.5 border-t border-[#dfd2e8] dark:border-white/20 flex items-center justify-around">
        {profile.socials.map((social) => (
          <a
            key={social.platform}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            title={`${social.platform} (${social.username})`}
            aria-label={social.platform}
            className="flex flex-col items-center gap-1 px-2.5 py-1.5 rounded-xl hover:bg-[#ecdff3] dark:hover:bg-[#342446] text-[#3f567f] dark:text-white/80 hover:text-[#412653] dark:hover:text-[#d174d2] transition-colors group"
          >
            <DynamicIcon
              name={social.icon}
              className="w-4 h-4 text-[#3f567f] dark:text-white/85 group-hover:text-[#412653] dark:group-hover:text-[#d174d2] transition-colors"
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
