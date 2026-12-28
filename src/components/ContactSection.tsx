import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Linkedin,
  Mail,
  Pencil,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { handleGlassCardMouseMove } from '../utils/cardGlow';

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

  return (
    <>
      <section
        id="contact"
        className="relative max-w-[1200px] mx-auto px-gutter-md lg:px-gutter-lg py-16 md:py-20"
      >
        {/* Ambient diffused radial spotlight */}
        <div
          aria-hidden="true"
          className="ambient-spotlight-cyan absolute -top-6 inset-x-0 h-80 pointer-events-none"
        />

        <div className="relative flex flex-col gap-gutter-sm mb-gutter-xl">
          <span className="inline-flex items-center self-start px-3 py-1 rounded-full bg-primary-container/50 border border-primary/30 font-mono text-[11px] tracking-wider text-primary">
            DIRECT CONTACT
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            Let’s Connect
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-2xl">
            Available immediately for Data Analyst, BI Analyst, and SQL Reporting opportunities. Based in {PROFILE.location}.
          </p>
        </div>

        {/* 4-Column Desktop / 2x2 Tablet / 1-Col Mobile Interactive Glass Contact Grid */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          {/* 1. Phone / Mobile */}
          <div
            onMouseMove={handleGlassCardMouseMove}
            className="glass-card rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md"
          >
            <div className="flex flex-col gap-3">
              <div className="w-10 h-10 rounded-md bg-secondary-container/55 border border-secondary/35 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-secondary" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1 min-w-0">
                <span className="font-mono text-[11px] text-on-surface-variant">
                  Phone / Mobile
                </span>
                <a
                  href={PROFILE.phoneHref}
                  className="font-mono text-mono-md text-on-surface hover:text-secondary transition-colors tabular-nums break-words"
                >
                  {PROFILE.phone}
                </a>
              </div>
            </div>
            <div className="pt-gutter-sm border-t border-on-surface-variant/15 flex items-center justify-between gap-2">
              <a
                href={PROFILE.phoneHref}
                className="font-label text-label-md text-secondary hover:underline whitespace-nowrap"
              >
                Call Now
              </a>
              <button
                type="button"
                onClick={handlePhoneCopy}
                className="inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-variant hover:text-primary transition-colors cursor-pointer whitespace-nowrap"
              >
                {copiedPhone ? (
                  <Check className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{copiedPhone ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {/* 2. Email */}
          <div
            onMouseMove={handleGlassCardMouseMove}
            className="glass-card rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md"
          >
            <div className="flex flex-col gap-3">
              <div className="w-10 h-10 rounded-md bg-primary-container/55 border border-primary/35 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-primary" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1 min-w-0">
                <span className="font-mono text-[11px] text-on-surface-variant">
                  Email
                </span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-mono-sm text-on-surface hover:text-primary transition-colors break-all"
                >
                  {PROFILE.email}
                </a>
              </div>
            </div>
            <div className="pt-gutter-sm border-t border-on-surface-variant/15 flex items-center justify-between gap-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-label text-label-md text-primary hover:underline whitespace-nowrap"
              >
                Send Mail
              </a>
              <button
                type="button"
                onClick={handleEmailCopy}
                className="inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-variant hover:text-primary transition-colors cursor-pointer whitespace-nowrap"
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{copiedEmail ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {/* 3. GitHub */}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseMove={handleGlassCardMouseMove}
            className="glass-card rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <div className="flex flex-col gap-3">
              <div className="w-10 h-10 rounded-md bg-surface-container-high border border-on-surface-variant/25 flex items-center justify-center shrink-0 text-on-surface group-hover:border-primary/45 group-hover:text-primary transition-colors">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </div>
              <div className="flex flex-col gap-1 min-w-0">
                <span className="font-mono text-[11px] text-on-surface-variant">
                  GitHub
                </span>
                <span className="font-mono text-mono-sm text-on-surface group-hover:text-primary transition-colors break-all">
                  {PROFILE.githubDisplay}
                </span>
              </div>
            </div>
            <div className="pt-gutter-sm border-t border-on-surface-variant/15 flex items-center justify-between gap-2">
              <span className="font-label text-label-md text-on-surface-variant group-hover:text-primary transition-colors">
                View Repositories
              </span>
              <ExternalLink
                className="w-3.5 h-3.5 text-on-surface-variant group-hover:text-primary transition-colors shrink-0"
                aria-hidden="true"
              />
            </div>
          </a>

          {/* 4. LinkedIn */}
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseMove={handleGlassCardMouseMove}
            className="glass-card rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <div className="flex flex-col gap-3">
              <div className="w-10 h-10 rounded-md bg-primary-container/55 border border-primary/30 flex items-center justify-center shrink-0 text-primary">
                <Linkedin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1 min-w-0">
                <span className="font-mono text-[11px] text-on-surface-variant">
                  LinkedIn
                </span>
                <span className="font-mono text-mono-sm text-on-surface group-hover:text-primary transition-colors break-all">
                  {PROFILE.linkedinDisplay}
                </span>
              </div>
            </div>
            <div className="pt-gutter-sm border-t border-on-surface-variant/15 flex items-center justify-between gap-2">
              <span className="font-label text-label-md text-on-surface-variant group-hover:text-primary transition-colors">
                Connect Profile
              </span>
              <ExternalLink
                className="w-3.5 h-3.5 text-on-surface-variant group-hover:text-primary transition-colors shrink-0"
                aria-hidden="true"
              />
            </div>
          </a>
        </div>

        {/* Clean Bottom CTA Strip */}
        <div className="mt-gutter-lg px-5 py-4 rounded-lg bg-surface-container/75 border border-primary/25 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-center sm:text-left">
          <div className="inline-flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary" />
            </span>
            <span className="font-label text-label-lg text-on-surface">
              Open to Full-Time Data Analyst Roles • Call or Email Directly
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={PROFILE.phoneHref}
              className="font-mono text-mono-sm text-secondary hover:underline whitespace-nowrap tabular-nums"
            >
              {PROFILE.phone}
            </a>
            <span className="text-on-surface-variant/50" aria-hidden="true">
              |
            </span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-mono text-mono-sm text-primary hover:underline whitespace-nowrap"
            >
              {PROFILE.email}
            </a>
          </div>
        </div>
      </section>

      <footer className="relative border-t border-on-surface-variant/15 py-gutter-lg">
        <div className="max-w-[1200px] mx-auto px-gutter-md lg:px-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-on-surface-variant">
          <span className="font-body text-body-sm">
            © 2026 {PROFILE.name}. Built for executive clarity.
          </span>

          <button
            type="button"
            role="switch"
            aria-checked={isEditMode}
            onClick={onToggleEditMode}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[11px] transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap ${
              isEditMode
                ? 'bg-primary-container/60 border-primary/50 text-primary'
                : 'bg-surface-container/60 border-on-surface-variant/15 text-on-surface-variant/75 hover:text-on-surface'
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
