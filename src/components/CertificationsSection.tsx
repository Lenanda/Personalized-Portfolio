import { useMemo, useState } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import {
  CERTIFICATIONS,
  PORTFOLIO_PROFILE,
  type CertificationCategory,
} from '../data/portfolioData';
import { filterCertifications } from '../utils/portfolioFilters';

const CERT_TABS: { id: CertificationCategory; label: string }[] = [
  { id: 'all', label: 'All Credentials' },
  { id: 'cloud-ai', label: 'Cloud & Gen AI' },
  { id: 'programming-data', label: 'ML, Python & Data' },
  { id: 'achievements', label: 'Competitions & Certificates' },
];

export function CertificationsSection() {
  const [selectedCategory, setSelectedCategory] = useState<CertificationCategory>('all');

  const visibleCertifications = useMemo(
    () => filterCertifications(CERTIFICATIONS, selectedCategory),
    [selectedCategory],
  );

  return (
    <section id="certifications" className="border-b border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wide text-teal-400">
            06. Credentials
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            Certifications &amp; Achievements
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Verified credentials, training badges, dan achievements.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter certifications by category"
            className="flex flex-wrap gap-1.5 rounded-lg border border-slate-800 bg-[#111722] p-1"
          >
            {CERT_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`min-h-[36px] whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-teal-400 font-semibold text-slate-950'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs tabular-nums text-slate-400">
            Showing {visibleCertifications.length} of {CERTIFICATIONS.length} credentials
          </p>
        </div>

        {/* Credentials Grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCertifications.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111722] p-5 transition-colors hover:border-slate-700"
            >
              <div>
                <p className="font-mono text-xs font-medium tracking-wider text-teal-400 uppercase">
                  {cert.issuer}
                </p>
                <h3 className="mt-2 text-base font-semibold leading-snug text-slate-100">
                  {cert.name}
                </h3>
                <p className="mt-2 font-mono text-xs leading-relaxed tabular-nums text-slate-400">
                  {cert.note}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-800/70 pt-3.5">
                {cert.href ? (
                  <a
                    href={cert.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs font-medium text-sky-400 transition-colors hover:text-sky-300 hover:underline"
                  >
                    <span>{cert.actionLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : cert.downloadFile ? (
                  <a
                    href={cert.downloadFile}
                    download={PORTFOLIO_PROFILE.toeflFileName}
                    className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs font-medium text-teal-400 transition-colors hover:text-teal-300 hover:underline"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{cert.actionLabel}</span>
                  </a>
                ) : (
                  <span className="inline-flex min-h-[36px] items-center font-mono text-xs text-slate-500">
                    {cert.actionLabel}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
