import { useState, FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Pencil,
  Phone,
  RotateCcw,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { handleGlassCardMouseMove } from '../utils/cardGlow';
import { CornerWebFiligree } from './HeroSpiderWeb';
import { SectionHeaderBar } from './SectionHeaderBar';

interface ContactSectionProps {
  onCopyPhone: () => void;
  onCopyEmail: () => void;
  isEditMode: boolean;
  onToggleEditMode: () => void;
}

export function ContactSection({
  onCopyPhone,
  onCopyEmail,
  isEditMode,
  onToggleEditMode,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handlePhoneCopy = () => {
    onCopyPhone();
    setCopiedPhone(true);
    window.setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleEmailCopy = () => {
    onCopyEmail();
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formName = name.trim();
    const formEmail = email.trim();
    const formMessage = message.trim();

    if (!formName || !formEmail || !formMessage) {
      setError('Please fill out your name, email, and message before sending.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setIsSending(true);

    try {
      const formData = new FormData();
      formData.append('access_key', '83118a4c-5f9e-4a93-89ff-7759b2db951e');
      formData.append('subject', `New Portfolio Message from ${formName}`);
      formData.append('from_name', 'Rugved Zade Portfolio');
      formData.append('name', formName);
      formData.append('email', formEmail);
      formData.append('message', formMessage);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data: { success?: boolean; message?: string } = await response.json();

      if (data.success) {
        setName('');
        setEmail('');
        setMessage('');
        setSubmitted(true);
      } else {
        console.error('Web3Forms submission failed:', data);
        setError(
          data?.message ||
            'Sorry, your message could not be sent right now. Please email rugvedzade@gmail.com directly.'
        );
      }
    } catch (err) {
      console.error('Web3Forms network error:', err);
      setError(
        'Sorry, your message could not be sent right now. Please email rugvedzade@gmail.com directly.'
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setError(null);
    setSubmitted(false);
  };

  return (
    <>
      <section
        id="contact"
        className="relative max-w-[1200px] mx-auto px-gutter-md lg:px-gutter-lg py-16 md:py-20 scroll-mt-20"
      >
        {/* Ambient diffused radial spotlight */}
        <div
          aria-hidden="true"
          className="ambient-spotlight-cyan absolute -top-6 inset-x-0 h-80 pointer-events-none"
        />

        <div className="relative flex flex-col gap-10">
          <SectionHeaderBar label="07 / CONTACT" />

          {/* Centered Dark-Glass Send a Message Card */}
          <div
            onMouseMove={handleGlassCardMouseMove}
            className="group glass-card relative overflow-hidden w-full max-w-2xl mx-auto rounded-2xl p-7 sm:p-10 border-t-cyan-400/50 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9),0_0_40px_-20px_rgba(34,211,238,0.28)]"
          >
            {/* Subtle top cyan hairline glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-10 h-px bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent"
            />
            <CornerWebFiligree corner="tr" />

            <div className="relative z-10 flex flex-col gap-7">
              <div className="text-center flex flex-col gap-2">
                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  Send a Message
                </h2>
                <p className="text-slate-400 text-[15px]">
                  Have a project in mind? Let&apos;s collaborate!
                </p>
              </div>

              {submitted ? (
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/35 p-6 flex flex-col items-center text-center gap-3">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" aria-hidden="true" />
                  <p className="text-[15px] font-medium text-emerald-200">
                    Message sent! I&apos;ll get back to you soon.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-1 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#070B14]/80 border border-slate-700/80 text-xs font-medium text-slate-200 hover:border-cyan-400/60 hover:text-cyan-300 transition cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Send Another Message</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                  <div>
                    <label htmlFor="contact-name" className="sr-only">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="Your Name"
                      className="w-full bg-[#070B14]/80 border border-slate-700/80 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40 focus:outline-none rounded-xl px-4 py-3.5 text-slate-100 placeholder-slate-500 text-[15px] transition"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="sr-only">
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="Your Email"
                      className="w-full bg-[#070B14]/80 border border-slate-700/80 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40 focus:outline-none rounded-xl px-4 py-3.5 text-slate-100 placeholder-slate-500 text-[15px] transition"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="sr-only">
                      Your Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="Your Message"
                      className="w-full bg-[#070B14]/80 border border-slate-700/80 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40 focus:outline-none rounded-xl px-4 py-3.5 text-slate-100 placeholder-slate-500 text-[15px] resize-y min-h-[120px] transition"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded-lg px-3.5 py-2.5"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 bg-gradient-to-r from-cyan-400 to-emerald-400 text-[#05141A] font-semibold text-[15px] shadow-[0_0_28px_-6px_rgba(34,211,238,0.65)] hover:brightness-110 transition cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                  >
                    <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{isSending ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </form>
              )}

              {/* Divider: Or connect via: */}
              <div className="flex items-center gap-4 pt-1">
                <span className="h-px flex-1 bg-slate-800/90" aria-hidden="true" />
                <span className="font-mono text-[11px] tracking-wider uppercase text-slate-400 whitespace-nowrap">
                  Or connect via:
                </span>
                <span className="h-px flex-1 bg-slate-800/90" aria-hidden="true" />
              </div>

              {/* 4 Clean Interactive Glass Icon-Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Phone */}
                <div className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-[#070B14]/70 border border-slate-700/70 hover:border-emerald-400/50 transition">
                  <a
                    href={PROFILE.phoneHref}
                    className="inline-flex items-center gap-2.5 min-w-0 text-slate-200 hover:text-emerald-300 transition"
                  >
                    <Phone className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-xs tabular-nums truncate">
                      {PROFILE.phone}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handlePhoneCopy}
                    aria-label="Copy phone number"
                    className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800/80 transition cursor-pointer shrink-0"
                  >
                    {copiedPhone ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* Email */}
                <div className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-[#070B14]/70 border border-slate-700/70 hover:border-cyan-400/50 transition">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2.5 min-w-0 text-slate-200 hover:text-cyan-300 transition"
                  >
                    <Mail className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-xs truncate">
                      {PROFILE.email}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleEmailCopy}
                    aria-label="Copy email address"
                    className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800/80 transition cursor-pointer shrink-0"
                  >
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* GitHub */}
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-[#070B14]/70 border border-slate-700/70 hover:border-cyan-400/50 text-slate-200 hover:text-cyan-300 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Github className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
                  <span>GitHub</span>
                </a>

                {/* LinkedIn */}
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-[#070B14]/70 border border-slate-700/70 hover:border-cyan-400/50 text-slate-200 hover:text-cyan-300 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Linkedin className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative border-t border-slate-800/80 py-gutter-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md lg:px-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-slate-400">
          <span className="font-body text-body-sm">
            © 2026 {PROFILE.name}.
          </span>

          <button
            type="button"
            role="switch"
            aria-checked={isEditMode}
            onClick={onToggleEditMode}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[11px] transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap ${
              isEditMode
                ? 'bg-primary-container/60 border-primary/50 text-primary'
                : 'bg-surface-container/60 border-slate-700/70 text-slate-400 hover:text-white'
            }`}
          >
            <Pencil className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>Manage Certificates: {isEditMode ? 'On' : 'Off'}</span>
          </button>
        </div>
      </footer>
    </>
  );
}
