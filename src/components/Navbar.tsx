import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export type NavSectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'education'
  | 'certifications';

interface NavbarProps {
  activeSection: NavSectionId;
}

const DESKTOP_LINKS: { id: NavSectionId; label: string; matchIds: NavSectionId[] }[] = [
  { id: 'about', label: 'About', matchIds: ['about'] },
  { id: 'skills', label: 'Skills', matchIds: ['skills'] },
  { id: 'experience', label: 'Experience', matchIds: ['experience'] },
  { id: 'projects', label: 'Projects', matchIds: ['projects'] },
  { id: 'education', label: 'Credentials', matchIds: ['education', 'certifications'] },
];

const MOBILE_LINKS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Technical Skills' },
  { id: 'experience', label: 'Work Experience' },
  { id: 'projects', label: 'Featured Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications & Achievements' },
];

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0A0E14]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="whitespace-nowrap shrink-0 font-mono text-sm font-semibold tracking-tight text-teal-400 transition-colors hover:text-teal-300"
        >
          {PORTFOLIO_PROFILE.brand}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {DESKTOP_LINKS.map((link) => {
            const isActive = link.matchIds.includes(activeSection);
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 border-b-2 py-1 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'border-teal-400 text-slate-100'
                    : 'border-transparent text-slate-400 hover:border-slate-700 hover:text-slate-100'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PORTFOLIO_PROFILE.cvPath}
            download={PORTFOLIO_PROFILE.cvFileName}
            className="hidden sm:inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-lg bg-teal-400 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors duration-150 hover:bg-teal-300"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-slate-700 hover:text-slate-100 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="border-t border-slate-800/80 bg-[#0A0E14] px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {MOBILE_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-slate-900 text-teal-400'
                        : 'text-slate-300 hover:bg-slate-900/60 hover:text-slate-100'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="font-mono text-xs text-teal-400">Active</span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 border-t border-slate-800/80 pt-4 sm:hidden">
            <a
              href={PORTFOLIO_PROFILE.cvPath}
              download={PORTFOLIO_PROFILE.cvFileName}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-teal-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-teal-300"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
