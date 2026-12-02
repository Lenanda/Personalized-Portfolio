import { useMemo } from 'react';
import { EXPERIENCES } from '../data/portfolioData';
import { filterExperienceTracks } from '../utils/portfolioFilters';

const TRACK_TABS = [
  { id: 'all', label: 'All Tracks' },
  { id: 'dsm', label: 'DSM' },
  { id: 'mapping-api', label: 'Mapping API' },
  { id: 'smartbunker', label: 'SmartBunker' },
  { id: 'face-recognition', label: 'Face Recognition' },
];

interface ExperienceSectionProps {
  selectedTrack: string;
  onSelectTrack: (trackId: string) => void;
}

export function ExperienceSection({
  selectedTrack,
  onSelectTrack,
}: ExperienceSectionProps) {
  const telkomsigma = EXPERIENCES[0];
  const visibleTracks = useMemo(
    () => filterExperienceTracks(telkomsigma.tracks ?? [], selectedTrack),
    [telkomsigma.tracks, selectedTrack],
  );

  return (
    <section id="experience" className="border-b border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wide text-teal-400">
            03. Experience
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            Work Experience
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Production engineering across enterprise backend systems, AI features, and software maintenance.
          </p>
        </div>

        <div className="mt-10 space-y-6">
          {/* Telkomsigma Engagement */}
          <article className="rounded-xl border border-slate-800 bg-[#111722] p-6 sm:p-8">
            <div className="flex flex-col gap-2 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-xl font-bold text-slate-50">
                    {telkomsigma.role}
                  </h3>
                  <span className="font-mono text-xs font-medium text-teal-400">
                    Current Role
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-sky-400">
                  {telkomsigma.organization}
                </p>
                {telkomsigma.subtitle && (
                  <p className="mt-1 text-xs text-slate-400">{telkomsigma.subtitle}</p>
                )}
              </div>

              <p className="shrink-0 font-mono text-xs tabular-nums text-teal-400 sm:text-right">
                {telkomsigma.period}
              </p>
            </div>

            {/* Track Filter Tabs */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Filter Telkomsigma engineering tracks"
                className="flex flex-wrap gap-1.5 rounded-lg border border-slate-800 bg-[#0A0E14] p-1"
              >
                {TRACK_TABS.map((tab) => {
                  const active = selectedTrack === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => onSelectTrack(tab.id)}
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

              <span className="font-mono text-xs tabular-nums text-slate-400">
                {visibleTracks.length} {visibleTracks.length === 1 ? 'track' : 'tracks'}
              </span>
            </div>

            {/* Tracks List */}
            <div className="mt-6 divide-y divide-slate-800/70">
              {visibleTracks.map((track) => (
                <div key={track.id} id={`track-${track.id}`} className="py-6 first:pt-2 last:pb-0">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h4 className="font-display text-base font-bold text-slate-100">
                        {track.title}
                      </h4>
                      <p className="font-mono text-xs text-indigo-300">{track.role}</p>
                    </div>
                    <p className="shrink-0 font-mono text-xs tabular-nums text-slate-400">
                      {track.period}
                    </p>
                  </div>

                  {track.summary && (
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {track.summary}
                    </p>
                  )}

                  <ul className="mt-3 space-y-2">
                    {track.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                      >
                        <span aria-hidden="true" className="mt-0.5 font-mono text-teal-400">
                          ›
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>

          {/* Remaining Experiences (Jupiter IT & HIMTI) */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {EXPERIENCES.slice(1).map((exp) => (
              <article
                key={exp.id}
                className="rounded-xl border border-slate-800 bg-[#111722] p-6"
              >
                <div className="flex flex-col gap-1 border-b border-slate-800/70 pb-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-100">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-sky-400">
                      {exp.organization}
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-xs tabular-nums text-slate-400">
                    {exp.period}
                  </p>
                </div>

                {exp.bullets && (
                  <ul className="mt-4 space-y-2">
                    {exp.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                      >
                        <span aria-hidden="true" className="mt-0.5 font-mono text-teal-400">
                          ›
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
