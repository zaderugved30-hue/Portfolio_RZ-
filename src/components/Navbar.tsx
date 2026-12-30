import { useState, useEffect } from 'react';
import {
  Award,
  Download,
  FileText,
  FolderKanban,
  GraduationCap,
  Home,
  Layers,
  Mail,
  Menu,
  User,
  X,
  type LucideIcon,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home', icon: Home },
  { id: 'summary', label: 'Summary', href: '#summary', icon: User },
  { id: 'skills', label: 'Skills', href: '#skills', icon: Layers },
  { id: 'projects', label: 'Projects', href: '#projects', icon: FolderKanban },
  { id: 'education', label: 'Education', href: '#education', icon: GraduationCap },
  { id: 'resume', label: 'Resume', href: '#resume', icon: FileText },
  { id: 'certificates', label: 'Certificates', href: '#certificates', icon: Award },
  { id: 'contact', label: 'Contact', href: '#contact', icon: Mail },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const handleScroll = () => {
      if (window.scrollY < 240) {
        setActiveSection('home');
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 240) {
          setActiveSection('home');
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -56% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleLinkClick = (id: string) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#070B14]/88 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-[1380px] mx-auto px-4 lg:px-6 h-16 flex items-center justify-between gap-3 xl:gap-6">
        {/* Left: Geometric RZ Brand Lockup + Uppercase Name + Monospace Subtitle */}
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded shrink-0"
        >
          <span className="relative w-9 h-9 rounded-lg p-[1px] bg-gradient-to-br from-cyan-400/80 via-slate-700/60 to-emerald-400/80 shadow-[0_0_18px_-6px_rgba(34,211,238,0.55)] shrink-0">
            <span className="w-full h-full rounded-[7px] bg-[#0B1120] flex items-center justify-center font-headline text-xs font-extrabold tracking-tight text-white group-hover:text-cyan-300 transition-colors">
              {PROFILE.monogram}
            </span>
            <span
              aria-hidden="true"
              className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-[#070B14] shadow-[0_0_8px_rgba(52,211,153,0.9)]"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-headline text-[13px] font-bold tracking-[0.08em] uppercase text-white whitespace-nowrap">
              {PROFILE.name}
            </span>
            <span className="font-mono text-[9px] tracking-[0.14em] text-slate-400 uppercase mt-1 whitespace-nowrap">
              DATA • ANALYTICS • BI • ML
            </span>
          </span>
        </a>

        {/* Center: Desktop Nav Links — all 8 single-line with crisp Lucide icons */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-3 xl:gap-5"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleLinkClick(item.id)}
                className={`inline-flex items-center gap-1.5 text-[11px] xl:text-xs font-medium tracking-wider uppercase whitespace-nowrap shrink-0 py-1.5 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded ${
                  isActive
                    ? 'text-cyan-400'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 shrink-0 ${
                    isActive ? 'text-emerald-400' : 'text-slate-500'
                  }`}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right: Direct One-Click Resume Download + GitHub Icon + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="./Rugved_Zade_Resume.pdf"
            download="Rugved_Zade_Resume.pdf"
            className="inline-flex items-center justify-center gap-1.5 h-9 px-3 xl:px-4 rounded-lg bg-primary text-on-primary font-label text-xs xl:text-[13px] font-semibold shadow-[0_0_20px_-8px_rgba(34,211,238,0.65)] hover:bg-on-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              <span className="hidden xl:inline">Download </span>Resume
            </span>
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-surface-container border border-slate-700/80 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/60 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg bg-surface-container border border-slate-700/80 text-slate-300 hover:text-white transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav with all 8 icons */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-slate-800/80 bg-[#0B1120]/96 backdrop-blur-md px-4 py-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleLinkClick(item.id)}
                className={`inline-flex items-center gap-3 text-xs font-medium tracking-wider uppercase py-2.5 px-3 rounded-lg transition-colors duration-state-change ${
                  isActive
                    ? 'text-cyan-400 bg-cyan-400/10 border border-cyan-400/20'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-emerald-400' : 'text-slate-400'
                  }`}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
