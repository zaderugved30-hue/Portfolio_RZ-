import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowDown,
  BadgeCheck,
  Download,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { handleGlassCardMouseMove } from '../utils/cardGlow';
import {
  HeroCornerWeb,
  HeroSpiderWeb,
  NameAccentSpider,
} from './HeroSpiderWeb';

interface HeroProps {
  portraitUrl: string;
}

export function Hero({ portraitUrl }: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const [hoverPulseKey, setHoverPulseKey] = useState(0);
  const [emailCopied, setEmailCopied] = useState(false);
  const emailTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (emailTimerRef.current !== null) {
        window.clearTimeout(emailTimerRef.current);
      }
    };
  }, []);

  const handleHeroEmailClick = () => {
    const emailAddress = PROFILE.email;
    const fallbackCopy = () => {
      const textarea = document.createElement('textarea');
      textarea.value = emailAddress;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } catch {
        // Ignore restricted copy errors
      }
      document.body.removeChild(textarea);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(emailAddress).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }

    if (emailTimerRef.current !== null) {
      window.clearTimeout(emailTimerRef.current);
    }
    setEmailCopied(true);
    emailTimerRef.current = window.setTimeout(() => {
      setEmailCopied(false);
      emailTimerRef.current = null;
    }, 2500);

    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Smooth cursor-driven 3D magnetic tilt (capped at 8 degrees)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springConfig = { stiffness: 180, damping: 20, mass: 0.4 };
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-8, 8]), springConfig);
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [8, -8]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(Math.max(-0.5, Math.min(0.5, px)));
    rawY.set(Math.max(-0.5, Math.min(0.5, py)));
  };

  const handlePortraitEnter = () => {
    setHoverPulseKey((prev) => prev + 1);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      id="home"
      className="relative w-full overflow-x-clip"
    >
      {/* Crisp corner spider webs in BOTH top-left and top-right corners (22%-28% opacity) */}
      <HeroCornerWeb side="left" />
      <HeroCornerWeb side="right" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-gutter-md lg:px-gutter-lg pt-12 pb-10 lg:pt-16 lg:pb-14">
        {/* Subtle neo-noir ambient spotlights */}
        <div
          aria-hidden="true"
          className="ambient-spotlight-cyan absolute -top-20 -left-28 w-[640px] h-[480px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="ambient-spotlight-emerald absolute top-4 -right-16 w-[520px] h-[440px] pointer-events-none"
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-gutter-xl items-center">
          {/* Left Column (7 cols): Pixel-Perfect Left Axis Alignment */}
          <div className="lg:col-span-7 flex flex-col items-start text-left gap-gutter-lg">
            {/* Locked Role Pill: Data Analyst • Open to Full-Time Roles */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              role="status"
              className="inline-flex items-center gap-gutter-sm px-3.5 py-1.5 rounded-full bg-surface-container/90 backdrop-blur-md border border-secondary/40 shadow-[0_0_24px_-12px_rgba(16,185,129,0.55)]"
            >
              <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary" />
              </span>
              <span className="font-label text-label-md text-on-surface">
                <span className="text-secondary font-semibold">Data Analyst</span>
                <span className="mx-1.5 text-on-surface-variant" aria-hidden="true">
                  •
                </span>
                <span>Open to Full-Time Roles</span>
              </span>
            </motion.div>

            {/* Pixel-Perfect Left-Aligned Stacked Headline (zero indent on line 2) */}
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="hero-noir-name name-shimmer-wrap w-full text-left font-display text-6xl sm:text-7xl lg:text-[82px] font-extrabold leading-[0.98] tracking-tight m-0 p-0 cursor-default select-none transition-[text-shadow] duration-200"
            >
              <span className="block relative w-fit m-0 p-0">
                <span className="name-shimmer block">Rugved</span>
                <NameAccentSpider />
              </span>
              <span className="name-shimmer block m-0 p-0">Zade</span>
            </motion.h1>

            {/* Primary Action Row */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs"
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg shadow-[0_0_26px_-8px_rgba(34,211,238,0.65)] hover:bg-on-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
              >
                <span>Explore Projects</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="./Rugved_Zade_Resume.pdf"
                download="Rugved_Zade_Resume.pdf"
                className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-md bg-surface-container/90 border border-on-surface-variant/25 text-on-surface font-label text-label-lg hover:border-primary hover:text-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Compact Glass Quick-Connect Bar */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              onMouseMove={handleGlassCardMouseMove}
              className="glass-card rounded-lg px-4 py-3 flex flex-wrap items-center gap-x-5 gap-y-2.5 backdrop-blur-md w-full sm:w-auto"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-mono-sm text-on-surface-variant whitespace-nowrap">
                <MapPin className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>

              <span className="hidden sm:block w-px h-4 bg-on-surface-variant/20" aria-hidden="true" />

              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-1.5 font-mono text-mono-sm text-on-surface hover:text-primary transition-colors duration-state-change tabular-nums whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </a>

              <span className="hidden sm:block w-px h-4 bg-on-surface-variant/20" aria-hidden="true" />

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="w-8 h-8 rounded bg-surface-container-high border border-on-surface-variant/20 text-on-surface-variant hover:text-primary hover:border-primary flex items-center justify-center transition-colors duration-state-change"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="w-8 h-8 rounded bg-surface-container-high border border-on-surface-variant/20 text-on-surface-variant hover:text-primary hover:border-primary flex items-center justify-center transition-colors duration-state-change"
                >
                  <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <div className="relative">
                  <button
                    type="button"
                    onClick={handleHeroEmailClick}
                    title={`Email ${PROFILE.email}`}
                    aria-label="Email Rugved Zade"
                    className="w-8 h-8 rounded bg-surface-container-high border border-on-surface-variant/20 text-on-surface-variant hover:text-primary hover:border-primary flex items-center justify-center transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  {emailCopied && (
                    <span
                      role="status"
                      className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-emerald-500/15 border border-emerald-400/50 text-emerald-300 font-mono text-[10.5px] whitespace-nowrap shadow-[0_8px_20px_-8px_rgba(16,185,129,0.55)] pointer-events-none"
                    >
                      Email copied!
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column (5 cols): Neo-Noir Portrait Frame + Active Web-Shooting Spider */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <div
              onMouseEnter={handlePortraitEnter}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ perspective: 900 }}
              className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 flex items-center justify-center"
            >
              {/* Animated Spider Shooting Luminous Web Beam onto Rim */}
              <HeroSpiderWeb hoverPulseKey={hoverPulseKey} />

              <motion.div
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                className="relative w-full h-full flex items-center justify-center"
              >
                {/* Soft breathing cyan/emerald radial aura */}
                <div
                  className="aura-breath absolute inset-3 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(34,211,238,0.24),rgba(225,29,72,0.1)_55%,transparent_75%)] blur-2xl pointer-events-none"
                  aria-hidden="true"
                />

                {/* Neon-cyan/crimson ring ripple synchronized with web-shot impact */}
                <div
                  aria-hidden="true"
                  className="portrait-ring-ripple absolute inset-6 rounded-full border border-primary/70 shadow-[0_0_24px_rgba(34,211,238,0.45),inset_0_0_16px_rgba(225,29,72,0.25)] pointer-events-none"
                />

                {/* Outer orbital ring with delicate concentric spider-web geometry (18% opacity) */}
                <svg
                  className="orbit-cw absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 400 400"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* Concentric geometric web pattern */}
                  <g stroke="#CBD5E1" strokeOpacity="0.18" strokeWidth="0.85">
                    <circle cx="200" cy="200" r="190" strokeDasharray="4 6" />
                    <circle cx="200" cy="200" r="176" />
                    <polygon
                      points="200,10 334,66 390,200 334,334 200,390 66,334 10,200 66,66"
                      strokeOpacity="0.18"
                    />
                    <line x1="200" y1="10" x2="200" y2="38" />
                    <line x1="334" y1="66" x2="314" y2="86" />
                    <line x1="390" y1="200" x2="362" y2="200" />
                    <line x1="334" y1="334" x2="314" y2="314" />
                    <line x1="200" y1="390" x2="200" y2="362" />
                    <line x1="66" y1="334" x2="86" y2="314" />
                    <line x1="10" y1="200" x2="38" y2="200" />
                    <line x1="66" y1="66" x2="86" y2="86" />
                  </g>
                  <path
                    d="M 200 10 A 190 190 0 0 1 382 145"
                    stroke="#22D3EE"
                    strokeOpacity="0.82"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <circle cx="382" cy="145" r="3.2" fill="#22D3EE" />
                </svg>

                {/* Inner orbital HUD ring (counter-clockwise slow) */}
                <svg
                  className="orbit-ccw absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 400 400"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="200"
                    cy="200"
                    r="164"
                    stroke="#94A3B8"
                    strokeOpacity="0.14"
                    strokeWidth="1"
                  />
                  <path
                    d="M 38 245 A 164 164 0 0 0 215 363"
                    stroke="#E11D48"
                    strokeOpacity="0.72"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 255 44 A 164 164 0 0 1 360 170"
                    stroke="#10B981"
                    strokeOpacity="0.72"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Frosted cyan-emerald outer rim wrapping dark neo-noir portrait */}
                <div className="relative p-[3px] rounded-full bg-gradient-to-br from-primary/65 via-surface-container-high to-secondary/55 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9),0_0_40px_-14px_rgba(34,211,238,0.45)]">
                  <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden bg-surface-container">
                    {!imageError ? (
                      <img
                        src={portraitUrl}
                        alt={`${PROFILE.name} — Data Analyst`}
                        onError={() => setImageError(true)}
                        className="w-full h-full object-cover object-top scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-high via-surface-container to-primary-container/50 text-on-surface">
                        <span className="font-display text-5xl font-bold tracking-tight text-primary">
                          {PROFILE.monogram}
                        </span>
                        <span className="font-mono text-mono-sm text-on-surface-variant mt-2">
                          {PROFILE.name}
                        </span>
                      </div>
                    )}

                    {/* Subtle inner dark studio vignette ring */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full pointer-events-none"
                      style={{
                        boxShadow: 'inset 0 0 28px rgba(7, 11, 20, 0.65)',
                      }}
                    />
                  </div>
                </div>

                {/* Floating Glass Badge 1: Top-Left */}
                <div className="float-badge-top absolute top-1 -left-1 sm:top-3 sm:-left-8 px-3 py-1.5 rounded-md bg-surface-container/85 backdrop-blur-md border border-primary/35 border-t-primary/60 flex items-center gap-2 shadow-[0_14px_28px_-12px_rgba(0,0,0,0.85)]">
                  <Terminal className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[11px] sm:text-mono-sm text-on-surface whitespace-nowrap">
                    {PROFILE.portraitBadgeTop}
                  </span>
                </div>

                {/* Floating Glass Badge 2: Bottom-Left */}
                <div className="float-badge-bottom absolute bottom-4 left-0 sm:bottom-6 sm:-left-2 px-3.5 py-1.5 rounded-md bg-surface-container/85 backdrop-blur-md border border-secondary/40 border-t-secondary/65 flex items-center gap-2 shadow-[0_14px_28px_-12px_rgba(0,0,0,0.85)]">
                  <BadgeCheck className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                  <span className="font-mono text-mono-sm text-secondary whitespace-nowrap">
                    {PROFILE.portraitBadgeBottom}
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
