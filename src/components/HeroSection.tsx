import { useState } from 'react';
import { ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export function HeroSection() {
  const [panelTab, setPanelTab] = useState<'work' | 'stack'>('work');
  const { nameParts, availability, title, tagline, heroSummary, socials, currentWorkSnapshot, highlights } =
    PORTFOLIO_PROFILE;

  return (
    <section
      id="home"
      className="relative border-b border-slate-800/80 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 2-Column Balanced Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Primary Identity & Actions */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs font-medium tracking-wide text-teal-400">
                <span>{availability}</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-slate-400">Jakarta Selatan, Indonesia</span>
              </p>

              <h1 className="mt-4 text-balance font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
                {nameParts.first}{' '}
                <span className="text-teal-400">{nameParts.highlight}</span>{' '}
                {nameParts.last}
              </h1>

              <p className="mt-4 font-display text-lg font-semibold text-slate-200 sm:text-xl">
                {title}
              </p>

              <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-sky-400 sm:text-sm">
                {tagline.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-slate-600">·</span>
                    )}
                    <span>{item}</span>
                  </span>
                ))}
              </p>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300">
                {heroSummary}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={PORTFOLIO_PROFILE.cvPath}
                download={PORTFOLIO_PROFILE.cvFileName}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-teal-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-teal-300"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>

              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900/60 px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors duration-150 hover:border-teal-400/60 hover:text-teal-300"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile (opens in new tab)"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors duration-150 hover:border-teal-400/60 hover:text-teal-300"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile (opens in new tab)"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors duration-150 hover:border-teal-400/60 hover:text-teal-300"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={socials.email}
                  aria-label="Send email to Allenanda Sheva Athallah"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors duration-150 hover:border-teal-400/60 hover:text-teal-300"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Engineering Snapshot Panel */}
          <div className="flex flex-col lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-xl border border-slate-800 bg-[#111722] p-5 sm:p-6">
              <div>
                <div className="flex flex-col gap-3 border-b border-slate-800 pb-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-mono text-xs text-teal-400">
                      Current Engagement
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-100">
                      Telkomsigma · PIS Collaboration
                    </p>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Engineering snapshot view"
                    className="flex w-fit shrink-0 items-center gap-1 rounded-lg bg-[#0A0E14] p-1"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={panelTab === 'work'}
                      onClick={() => setPanelTab('work')}
                      className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                        panelTab === 'work'
                          ? 'bg-slate-800 text-teal-300'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      Assignment
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={panelTab === 'stack'}
                      onClick={() => setPanelTab('stack')}
                      className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                        panelTab === 'stack'
                          ? 'bg-slate-800 text-teal-300'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      Core Spec
                    </button>
                  </div>
                </div>

                {panelTab === 'work' ? (
                  <dl className="mt-5 space-y-3.5 font-mono text-xs sm:text-sm">
                    <div className="flex items-start justify-between gap-4 border-b border-slate-800/60 pb-3">
                      <dt className="shrink-0 text-slate-400">Project</dt>
                      <dd className="text-right font-medium text-slate-100">
                        {currentWorkSnapshot.project}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 border-b border-slate-800/60 pb-3">
                      <dt className="shrink-0 text-slate-400">Role</dt>
                      <dd className="text-right font-medium text-teal-300">
                        {currentWorkSnapshot.role}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 border-b border-slate-800/60 pb-3">
                      <dt className="shrink-0 text-slate-400">Architecture</dt>
                      <dd className="text-right text-slate-200">
                        {currentWorkSnapshot.arch}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 border-b border-slate-800/60 pb-3">
                      <dt className="shrink-0 text-slate-400">Security</dt>
                      <dd className="text-right text-sky-300">
                        {currentWorkSnapshot.security}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <dt className="shrink-0 text-slate-400">Stack</dt>
                      <dd className="text-right text-slate-200">
                        {currentWorkSnapshot.stack.join(' · ')}
                      </dd>
                    </div>
                  </dl>
                ) : (
                  <div className="mt-5 space-y-4">
                    <div>
                      <p className="font-mono text-xs text-slate-400">Primary Engineering Stack</p>
                      <p className="mt-1 text-sm text-slate-200">
                        .NET 8 / 10 &amp; C#, Blazor / MudBlazor, Clean Architecture, EF Core, FastAPI, Python
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-xs text-slate-400">Data &amp; Cloud Infrastructure</p>
                      <p className="mt-1 text-sm text-slate-200">
                        SQL Server, PostgreSQL, Microsoft Azure, Azure Key Vault, Docker, OpenID Connect
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-xs text-slate-400">AI &amp; Computer Vision</p>
                      <p className="mt-1 text-sm text-slate-200">
                        YOLO, DeepFace, OpenCV, Supervised Learning, Speech &amp; Audio Processing
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-4 text-xs">
                <span className="font-mono text-slate-400">
                  BINUS Enrichment Program · 2026
                </span>
                <a
                  href="#experience"
                  className="font-medium text-teal-400 transition-colors hover:text-teal-300"
                >
                  View Experience →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Highlights Strip Below Hero Split */}
        <div className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-800/80 pt-8 lg:grid-cols-4 lg:gap-6">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-800/80 bg-[#111722]/70 p-4 sm:p-5"
            >
              <p className="font-mono text-2xl font-semibold tabular-nums text-teal-400 sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-100">{item.label}</p>
              <p className="mt-0.5 text-xs text-slate-400">{item.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
