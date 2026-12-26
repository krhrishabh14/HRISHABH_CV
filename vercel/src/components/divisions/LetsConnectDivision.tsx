import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { DivisionWrapper } from './DivisionWrapper';
import { useProfile } from '../../context/ProfileContext';
import {
  Mail,
  Phone,
  Send,
  Copy,
  Check,
  Sparkles,
  MessageSquare,
  Download,
  Database,
  Star,
  UserCheck,
  MessageCircle,
  AlertCircle,
  RotateCcw,
  ExternalLink,
  Loader2,
} from 'lucide-react';
import {
  sendInquiryToFirestore,
  subscribeToEndorsements,
  addVisitorEndorsement,
  VisitorEndorsement,
} from '../../lib/firebase';

const LIMITS = {
  name: 80,
  email: 120,
  role: 100,
  message: 1500,
  note: 800,
} as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const LetsConnectDivision: React.FC = () => {
  const { profile } = useProfile();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Internship / Job Opportunity',
    message: '',
    website: '', // honeypot field for automated bots
  });
  const [formError, setFormError] = useState<string>('');
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'saved' | 'error'>('idle');
  const [isSaving, setIsSaving] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [lastMailtoHref, setLastMailtoHref] = useState<string>('');

  // Endorsements & Guestbook state
  const [endorsements, setEndorsements] = useState<VisitorEndorsement[]>([]);
  const [endorsementsState, setEndorsementsState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [showEndorsementModal, setShowEndorsementModal] = useState(false);
  const [endorsementForm, setEndorsementForm] = useState({
    name: '',
    role: '',
    note: '',
    rating: 5,
    website: '', // honeypot field
  });
  const [endorsementError, setEndorsementError] = useState<string>('');
  const [endorsementSubmitting, setEndorsementSubmitting] = useState(false);
  const [endorsementStatus, setEndorsementStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const copyTimerRef = useRef<number | null>(null);
  const closeModalTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToEndorsements(
      (items) => {
        setEndorsements(items);
        setEndorsementsState('ready');
      },
      () => {
        setEndorsementsState('error');
      }
    );

    return () => {
      unsubscribe();
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      if (closeModalTimerRef.current) window.clearTimeout(closeModalTimerRef.current);
    };
  }, []);

  const topics = [
    'Internship / Job Opportunity',
    'Project Collaboration',
    'Embedded, GPU or RTL Discussion',
    'General',
  ];

  const handleCopy = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const buildMailtoHref = (data: { name: string; email: string; topic: string; message: string }) => {
    const subject = encodeURIComponent(`[${data.topic}] Connection from ${data.name}`);
    const body = encodeURIComponent(
      `Hi ${profile.name},\n\nName: ${data.name}\nEmail: ${data.email}\nTopic: ${data.topic}\n\nMessage:\n${data.message}\n\nBest regards,\n${data.name}`
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    // Silently ignore obvious bots that fill the hidden honeypot input
    if (formData.website.trim()) {
      setSubmitStatus('saved');
      return;
    }

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || name.length > LIMITS.name) {
      setFormError(`Please enter your name (1–${LIMITS.name} characters).`);
      return;
    }
    if (!EMAIL_REGEX.test(email) || email.length > LIMITS.email) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!message || message.length > LIMITS.message) {
      setFormError(`Please enter a message (1–${LIMITS.message} characters).`);
      return;
    }

    const mailto = buildMailtoHref({ name, email, topic: formData.topic, message });
    setLastMailtoHref(mailto);
    setIsSaving(true);
    setSubmitStatus('idle');

    try {
      await sendInquiryToFirestore({
        name,
        email,
        topic: formData.topic,
        message,
      });
      setSubmitStatus('saved');
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#d174d2', '#e0563f', '#3f567f', '#412653'],
      });
    } catch (err) {
      console.warn('Firestore inquiry save failed:', err);
      setSubmitStatus('error');
    } finally {
      setIsSaving(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      topic: 'Internship / Job Opportunity',
      message: '',
      website: '',
    });
    setFormError('');
    setSubmitStatus('idle');
    setLastMailtoHref('');
  };

  const handleEndorsementSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEndorsementError('');

    if (endorsementForm.website.trim()) {
      setEndorsementStatus('success');
      return;
    }

    const name = endorsementForm.name.trim();
    const role = endorsementForm.role.trim();
    const note = endorsementForm.note.trim();
    const rating = Math.min(5, Math.max(1, Math.round(endorsementForm.rating)));

    if (!name || name.length > LIMITS.name) {
      setEndorsementError(`Please enter your name (1–${LIMITS.name} characters).`);
      return;
    }
    if (role.length > LIMITS.role) {
      setEndorsementError(`Role must be ${LIMITS.role} characters or fewer.`);
      return;
    }
    if (!note || note.length > LIMITS.note) {
      setEndorsementError(`Please enter a note (1–${LIMITS.note} characters).`);
      return;
    }

    setEndorsementSubmitting(true);
    setEndorsementStatus('idle');

    try {
      await addVisitorEndorsement({
        name,
        role: role || 'Tech Collaborator',
        relationship: 'Colleague / Collaborator',
        note,
        rating,
      });

      setEndorsementStatus('success');
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.5 },
        colors: ['#d174d2', '#e0563f', '#3f567f', '#412653'],
      });

      if (closeModalTimerRef.current) window.clearTimeout(closeModalTimerRef.current);
      closeModalTimerRef.current = window.setTimeout(() => {
        setEndorsementStatus('idle');
        setShowEndorsementModal(false);
        setEndorsementForm({
          name: '',
          role: '',
          note: '',
          rating: 5,
          website: '',
        });
      }, 1400);
    } catch (err) {
      console.warn('Failed to submit endorsement:', err);
      setEndorsementStatus('error');
    } finally {
      setEndorsementSubmitting(false);
    }
  };

  const downloadVCard = () => {
    const vcard = `BEGIN:VCARD
VERSION:3.0
N:Kumar;Hrishabh;;;
FN:${profile.name}
TITLE:${profile.title}
TEL;TYPE=CELL:${profile.phone}
EMAIL:${profile.email}
ADR;TYPE=WORK:;;${profile.location};;;India
NOTE:ECE (AI & ML) student working on embedded systems, GPU computing and applied AI.
END:VCARD`;

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${profile.name.replace(/\s+/g, '_')}_Contact.vcf`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <DivisionWrapper
      id="lets-connect"
      title="LET'S CONNECT"
      subtitle="Internships, collaborations and technical discussion"
      iconName="Mail"
      badgeText="DIRECT INBOX"
    >
      <div className="space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          {/* Left column: Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-3.5">
            <div className="p-4 md:p-5 rounded-xl bg-[#f5f1f8] dark:bg-[#352046] border border-[#dfd2e8] dark:border-white/20 space-y-3 shadow-xs">
              <h4 className="text-[10px] font-bold text-[#3f567f] dark:text-white/80 uppercase tracking-[0.22em] flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#412653] dark:text-[#d174d2]" />
                <span>Direct Channels</span>
              </h4>

              {/* Phone Card */}
              <div className="p-3 rounded-lg bg-white dark:bg-[#3f567f] border border-[#dfd2e8] dark:border-white/20 flex items-center justify-between gap-3 shadow-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-[#f5f1f8] dark:bg-[#4a6390] border border-[#d174d2]/50 dark:border-[#d174d2]/50 text-[#412653] dark:text-[#d174d2] flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[9px] text-[#3f567f] dark:text-[#9ca3af] uppercase tracking-wider font-semibold block">
                      Phone (Direct / WhatsApp)
                    </span>
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                      className="text-xs font-mono font-bold text-[#412653] dark:text-[#ffffff] hover:text-[#412653] dark:hover:text-[#d174d2] transition-colors truncate block"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.phone, 'phone')}
                  className="p-1.5 rounded-lg bg-[#f5f1f8] dark:bg-[#4a6390] hover:bg-[#ecdff3] dark:hover:bg-[#3f567f] text-[#3f567f] dark:text-white/80 hover:text-[#412653] dark:hover:text-[#ffffff] border border-[#dfd2e8] dark:border-white/25 transition-colors cursor-pointer shadow-xs"
                  title={copiedField === 'phone' ? 'Copied!' : 'Copy phone'}
                  aria-label="Copy phone number"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-3.5 h-3.5 text-[#10b981]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Email Card */}
              <div className="p-3 rounded-lg bg-white dark:bg-[#3f567f] border border-[#dfd2e8] dark:border-white/20 flex items-center justify-between gap-3 shadow-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-[#f5f1f8] dark:bg-[#4a6390] border border-[#d174d2]/50 dark:border-[#d174d2]/50 text-[#412653] dark:text-[#d174d2] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[9px] text-[#3f567f] dark:text-[#9ca3af] uppercase tracking-wider font-semibold block">
                      Email Address
                    </span>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-xs font-mono font-bold text-[#412653] dark:text-[#ffffff] hover:text-[#412653] dark:hover:text-[#d174d2] transition-colors truncate block"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.email, 'email')}
                  className="p-1.5 rounded-lg bg-[#f5f1f8] dark:bg-[#4a6390] hover:bg-[#ecdff3] dark:hover:bg-[#3f567f] text-[#3f567f] dark:text-white/80 hover:text-[#412653] dark:hover:text-[#ffffff] border border-[#dfd2e8] dark:border-white/25 transition-colors cursor-pointer shadow-xs"
                  title={copiedField === 'email' ? 'Copied!' : 'Copy email'}
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-3.5 h-3.5 text-[#10b981]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Download vCard */}
              <button
                type="button"
                onClick={downloadVCard}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-white dark:bg-[#3f567f] hover:bg-[#fcf9f4] dark:hover:bg-[#3b294f] border-2 border-[#d174d2]/60 dark:border-[#d174d2]/50 hover:border-[#412653] dark:hover:border-[#d174d2] text-[#412653] dark:text-[#ffffff] font-bold transition-all active:scale-95 cursor-pointer uppercase tracking-[0.15em] text-[10px] shadow-xs"
              >
                <Download className="w-3.5 h-3.5 text-[#412653] dark:text-[#d174d2]" />
                <span>Save Contact Card (.vcf)</span>
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-[#f5f1f8] dark:bg-[#352046] border border-[#dfd2e8] dark:border-white/20 text-xs text-[#3f567f] dark:text-white/80 space-y-1.5 font-normal shadow-xs">
              <p className="text-[11px] text-[#3f567f] dark:text-white/80">
                Open to internships and project collaboration.
              </p>
              <div className="flex items-center gap-1.5 text-[10px] text-[#412653] dark:text-[#d174d2] font-mono font-bold">
                <Database className="w-3 h-3 text-[#412653] dark:text-[#d174d2]" />
                <span>Backed by Firebase Firestore</span>
              </div>
            </div>
          </div>

          {/* Right column: Interactive Message Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-4 md:p-5 rounded-xl bg-[#f5f1f8] dark:bg-[#352046] border border-[#dfd2e8] dark:border-white/20 space-y-3.5 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-[10px] font-bold text-[#3f567f] dark:text-white/80 uppercase tracking-[0.22em] flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5 text-[#412653] dark:text-[#d174d2]" />
                  <span>Send a Message</span>
                </h4>
                <span className="text-[10px] font-mono text-[#412653] dark:text-[#d174d2] flex items-center gap-1.5 font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>Open for Inquiries</span>
                </span>
              </div>

              {/* Hidden honeypot field */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                className="hidden"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label
                    htmlFor="contact-name"
                    className="text-[9px] font-bold text-[#3f567f] dark:text-white/80 uppercase tracking-[0.18em] block"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={LIMITS.name}
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white dark:bg-[#352046] border border-[#dfd2e8] dark:border-white/20 focus:border-[#412653] dark:focus:border-[#d174d2] focus:outline-none rounded-xl px-3 py-2 text-xs text-[#412653] dark:text-[#ffffff] placeholder-[#3f567f] dark:placeholder-[#9ca3af] transition-colors shadow-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="contact-email"
                    className="text-[9px] font-bold text-[#3f567f] dark:text-white/80 uppercase tracking-[0.18em] block"
                  >
                    Your Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={LIMITS.email}
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white dark:bg-[#352046] border border-[#dfd2e8] dark:border-white/20 focus:border-[#412653] dark:focus:border-[#d174d2] focus:outline-none rounded-xl px-3 py-2 text-xs text-[#412653] dark:text-[#ffffff] placeholder-[#3f567f] dark:placeholder-[#9ca3af] transition-colors shadow-xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="contact-topic"
                  className="text-[9px] font-bold text-[#3f567f] dark:text-white/80 uppercase tracking-[0.18em] block"
                >
                  Subject / Topic
                </label>
                <select
                  id="contact-topic"
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className="w-full bg-white dark:bg-[#352046] border border-[#dfd2e8] dark:border-white/20 focus:border-[#412653] dark:focus:border-[#d174d2] focus:outline-none rounded-xl px-3 py-2 text-xs text-[#412653] dark:text-[#ffffff] transition-colors shadow-xs"
                >
                  {topics.map((t) => (
                    <option key={t} value={t} className="bg-white dark:bg-[#352046] text-[#412653] dark:text-[#ffffff]">
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="contact-message"
                    className="text-[9px] font-bold text-[#3f567f] dark:text-white/80 uppercase tracking-[0.18em] block"
                  >
                    Message *
                  </label>
                  <span className="text-[9px] font-mono text-[#3f567f] dark:text-[#9ca3af]">
                    {formData.message.length}/{LIMITS.message}
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  required
                  rows={3}
                  maxLength={LIMITS.message}
                  placeholder="Describe your project, question, or collaboration opportunity..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-white dark:bg-[#352046] border border-[#dfd2e8] dark:border-white/20 focus:border-[#412653] dark:focus:border-[#d174d2] focus:outline-none rounded-xl px-3 py-2 text-xs text-[#412653] dark:text-[#ffffff] placeholder-[#3f567f] dark:placeholder-[#9ca3af] transition-colors resize-none shadow-xs"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs text-red-700 dark:text-red-400 font-medium flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{formError}</span>
                </p>
              )}

              <div className="flex flex-wrap gap-2">
                <button
                  type="submit"
                  disabled={isSaving || submitStatus === 'saved'}
                  className="flex-1 min-w-[180px] flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#e0563f] hover:bg-[#c94731] disabled:opacity-60 text-[#ffffff] font-bold text-xs uppercase tracking-[0.16em] shadow-md shadow-[#e0563f]/25 transition-all active:scale-95 cursor-pointer border border-[#e0563f]"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSaving ? 'Sending...' : submitStatus === 'saved' ? 'Sent' : 'Send Message'}</span>
                </button>
                {submitStatus !== 'idle' && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white dark:bg-[#352046] hover:bg-[#ecdff3] dark:hover:bg-[#39284b] text-[#3f567f] dark:text-white/85 border border-[#dfd2e8] dark:border-white/20 text-[10px] font-bold uppercase tracking-wider cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>New</span>
                  </button>
                )}
              </div>

              {submitStatus === 'saved' && (
                <div className="p-3 rounded-lg bg-white dark:bg-[#352046] border-2 border-emerald-400/60 dark:border-emerald-600/60 text-xs text-[#412653] dark:text-[#ffffff] space-y-2 shadow-xs">
                  <div className="flex items-center gap-2 font-bold">
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Message saved privately in Firestore.</span>
                  </div>
                  <p className="text-[11px] text-[#3f567f] dark:text-white/80">
                    Thanks for reaching out! You can also send a copy directly through your email app:
                  </p>
                  {lastMailtoHref && (
                    <a
                      href={lastMailtoHref}
                      className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[#412653] dark:text-[#d174d2] hover:underline"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Open in Email Client</span>
                    </a>
                  )}
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-3 rounded-lg bg-amber-50/90 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-700/60 text-xs text-amber-950 dark:text-amber-100 space-y-2 shadow-xs">
                  <div className="flex items-center gap-2 font-bold">
                    <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <span>Could not reach Firestore right now.</span>
                  </div>
                  <p className="text-[11px] text-amber-900/90 dark:text-amber-200/90">
                    Your message was not saved online, so please send it directly via email:
                  </p>
                  <a
                    href={lastMailtoHref || `mailto:${profile.email}`}
                    className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[#412653] dark:text-[#d174d2] underline"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>Send via Email App ({profile.email})</span>
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Visitor Endorsements & Collaborator Guestbook section backed by Firestore */}
        <div className="p-4 md:p-5 rounded-xl bg-[#f5f1f8] dark:bg-[#352046] border border-[#dfd2e8] dark:border-white/20 space-y-4 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#dfd2e8] dark:border-white/20 pb-3">
            <div>
              <h4 className="text-xs font-serif font-bold text-[#412653] dark:text-[#ffffff] tracking-wide flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-[#412653] dark:text-[#d174d2]" />
                <span>Collaborator Endorsements &amp; Guestbook</span>
              </h4>
              <p className="text-[11px] text-[#3f567f] dark:text-white/80">
                Live notes synced with Firestore.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setEndorsementStatus('idle');
                setEndorsementError('');
                setShowEndorsementModal((v) => !v);
              }}
              className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#3f567f] hover:bg-[#f2ebf7] dark:hover:bg-[#3b294f] border-2 border-[#d174d2]/60 dark:border-[#d174d2]/50 hover:border-[#412653] dark:hover:border-[#d174d2] text-[#412653] dark:text-[#ffffff] hover:text-[#412653] dark:hover:text-[#d174d2] text-[11px] font-bold transition-all cursor-pointer shadow-xs"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#412653] dark:text-[#d174d2]" />
              <span>{showEndorsementModal ? 'Close Form' : 'Leave a Note'}</span>
            </button>
          </div>

          {showEndorsementModal && (
            <div className="p-4 rounded-xl bg-white dark:bg-[#372047] border-2 border-[#d174d2]/70 dark:border-[#d174d2]/70 space-y-3 shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#412653] dark:text-[#ffffff] uppercase tracking-wider">
                  Write a recommendation or visitor note
                </span>
                <button
                  type="button"
                  onClick={() => setShowEndorsementModal(false)}
                  className="text-xs text-[#3f567f] dark:text-white/80 hover:text-black dark:hover:text-white font-bold cursor-pointer"
                >
                  Cancel
                </button>
              </div>
              <form onSubmit={handleEndorsementSubmit} noValidate className="space-y-3">
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={endorsementForm.website}
                  onChange={(e) => setEndorsementForm({ ...endorsementForm, website: e.target.value })}
                  className="hidden"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    maxLength={LIMITS.name}
                    placeholder="Your Name *"
                    value={endorsementForm.name}
                    onChange={(e) => setEndorsementForm({ ...endorsementForm, name: e.target.value })}
                    className="w-full bg-[#f5f1f8] dark:bg-[#352046] border border-[#dfd2e8] dark:border-white/25 focus:border-[#412653] dark:focus:border-[#d174d2] focus:outline-none rounded-lg px-3 py-1.5 text-xs text-[#412653] dark:text-[#ffffff] placeholder-[#3f567f] dark:placeholder-[#9ca3af]"
                  />
                  <input
                    type="text"
                    maxLength={LIMITS.role}
                    placeholder="Role / Organization (optional)"
                    value={endorsementForm.role}
                    onChange={(e) => setEndorsementForm({ ...endorsementForm, role: e.target.value })}
                    className="w-full bg-[#f5f1f8] dark:bg-[#352046] border border-[#dfd2e8] dark:border-white/25 focus:border-[#412653] dark:focus:border-[#d174d2] focus:outline-none rounded-lg px-3 py-1.5 text-xs text-[#412653] dark:text-[#ffffff] placeholder-[#3f567f] dark:placeholder-[#9ca3af]"
                  />
                </div>
                <div className="space-y-1">
                  <textarea
                    required
                    rows={2}
                    maxLength={LIMITS.note}
                    placeholder="Share your thoughts, endorsement, or collaboration note..."
                    value={endorsementForm.note}
                    onChange={(e) => setEndorsementForm({ ...endorsementForm, note: e.target.value })}
                    className="w-full bg-[#f5f1f8] dark:bg-[#352046] border border-[#dfd2e8] dark:border-white/25 focus:border-[#412653] dark:focus:border-[#d174d2] focus:outline-none rounded-lg px-3 py-1.5 text-xs text-[#412653] dark:text-[#ffffff] placeholder-[#3f567f] dark:placeholder-[#9ca3af] resize-none"
                  />
                  <div className="text-right text-[9px] font-mono text-[#3f567f] dark:text-[#9ca3af]">
                    {endorsementForm.note.length}/{LIMITS.note}
                  </div>
                </div>
                {endorsementError && (
                  <p role="alert" className="text-xs text-red-700 dark:text-red-400 font-medium">
                    {endorsementError}
                  </p>
                )}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1" role="group" aria-label="Rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setEndorsementForm({ ...endorsementForm, rating: star })}
                        aria-label={`Rate ${star} out of 5`}
                        className="cursor-pointer text-[#412653] dark:text-[#d174d2]"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            star <= endorsementForm.rating ? 'fill-[#412653] dark:fill-[#d174d2]' : 'opacity-30'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <button
                    type="submit"
                    disabled={endorsementSubmitting || endorsementStatus === 'success'}
                    className="px-4 py-1.5 rounded-lg bg-[#e0563f] hover:bg-[#c94731] disabled:opacity-50 text-[#ffffff] font-bold text-xs uppercase tracking-wider border border-[#e0563f] shadow-xs cursor-pointer"
                  >
                    {endorsementSubmitting ? 'Publishing...' : 'Publish Note'}
                  </button>
                </div>
                {endorsementStatus === 'success' && (
                  <p className="text-xs text-emerald-700 dark:text-emerald-400 font-bold text-center">
                    Endorsement published to Firestore.
                  </p>
                )}
                {endorsementStatus === 'error' && (
                  <p className="text-xs text-amber-800 dark:text-amber-300 font-semibold text-center">
                    Could not publish right now — please try again later.
                  </p>
                )}
              </form>
            </div>
          )}

          {/* Endorsements List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {endorsementsState === 'loading' ? (
              <div className="md:col-span-2 py-6 px-4 text-center text-xs text-[#3f567f] dark:text-white/80 border border-dashed border-[#dfd2e8] dark:border-white/20 rounded-xl bg-white dark:bg-[#372047] flex items-center justify-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-[#412653] dark:text-[#d174d2]" />
                <span>Loading guestbook notes...</span>
              </div>
            ) : endorsementsState === 'error' && endorsements.length === 0 ? (
              <div className="md:col-span-2 py-6 px-4 text-center text-xs text-[#3f567f] dark:text-white/80 border border-dashed border-[#dfd2e8] dark:border-white/20 rounded-xl bg-white dark:bg-[#372047]">
                Guestbook is temporarily unavailable offline. Check back later or send a direct message above.
              </div>
            ) : endorsements.length === 0 ? (
              <div className="md:col-span-2 py-6 px-4 text-center text-xs text-[#3f567f] dark:text-white/80 border border-dashed border-[#dfd2e8] dark:border-white/20 rounded-xl bg-white dark:bg-[#372047]">
                Be the first collaborator or visitor to leave a note on the guestbook.
              </div>
            ) : (
              endorsements.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-white dark:bg-[#372047] border border-[#dfd2e8] dark:border-white/20 shadow-xs space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h5 className="text-xs font-bold text-[#412653] dark:text-[#ffffff]">{item.name}</h5>
                      <p className="text-[10px] text-[#3f567f] dark:text-white/80 font-medium">{item.role}</p>
                    </div>
                    <div className="flex items-center gap-0.5 text-[#412653] dark:text-[#d174d2]">
                      {Array.from({ length: Math.min(5, Math.max(1, item.rating || 5)) }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#412653] dark:fill-[#d174d2]" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-[#3f567f] dark:text-white/85 italic leading-relaxed">
                    "{item.note}"
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </DivisionWrapper>
  );
};
