import { useState } from 'react';
import { Check, Copy, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export function ContactFooter() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const copyText = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <footer className="bg-[#080B10] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-800 bg-[#111722] p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-medium tracking-wide text-teal-400">
                Get in Touch
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-slate-50 sm:text-3xl">
                {PORTFOLIO_PROFILE.fullName}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Open to backend engineering, AI/ML engineering, and full-stack opportunities.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => copyText('allenanda.sheva@gmail.com', 'email')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-teal-400/60 hover:text-teal-300"
              >
                {copiedField === 'email' ? (
                  <Check className="h-4 w-4 text-teal-400" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {copiedField === 'email' ? 'Email Copied' : 'Copy Email'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => copyText('+62 822-9966-1392', 'phone')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-teal-400/60 hover:text-teal-300"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-4 w-4 text-teal-400" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {copiedField === 'phone' ? 'Phone Copied' : 'Copy Phone'}
                </span>
              </button>

              <a
                href={PORTFOLIO_PROFILE.cvPath}
                download={PORTFOLIO_PROFILE.cvFileName}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-teal-400 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-teal-300"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 sm:flex-row">
          <p className="font-mono text-xs text-slate-400">
            Designed &amp; built by{' '}
            <span className="text-teal-400">{PORTFOLIO_PROFILE.fullName}</span> · 2026
          </p>

          <div className="flex items-center gap-5 text-xs font-medium text-slate-400">
            <a
              href={PORTFOLIO_PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-teal-300"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={PORTFOLIO_PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-teal-300"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PORTFOLIO_PROFILE.socials.email}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-teal-300"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
