import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillDomainId } from '../data/portfolioData';
import { countTotalSkills, filterSkillCategories } from '../utils/portfolioFilters';

const DOMAIN_TABS: { id: SkillDomainId; label: string }[] = [
  { id: 'all', label: 'All Domains' },
  { id: 'backend', label: 'Backend & Architecture' },
  { id: 'database-cloud', label: 'Database & Cloud' },
  { id: 'ai-ml', label: 'AI / Machine Learning' },
  { id: 'frontend-tools', label: 'Frontend, Languages & Tools' },
];

const TONE_CLASSES = {
  teal: 'border-teal-500/25 bg-teal-500/8 text-teal-300',
  sky: 'border-sky-500/25 bg-sky-500/8 text-sky-300',
  indigo: 'border-indigo-400/25 bg-indigo-400/8 text-indigo-300',
  slate: 'border-slate-700/80 bg-slate-800/60 text-slate-300',
} as const;

export function SkillsSection() {
  const [selectedDomain, setSelectedDomain] = useState<SkillDomainId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const visibleCategories = useMemo(
    () => filterSkillCategories(SKILL_CATEGORIES, selectedDomain, searchQuery),
    [selectedDomain, searchQuery],
  );

  const totalCount = useMemo(
    () => countTotalSkills(visibleCategories),
    [visibleCategories],
  );

  return (
    <section id="skills" className="border-b border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wide text-teal-400">
              02. Skills
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Technical Skills
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Built through production work, coursework, and personal projects.
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full lg:w-72">
            <label htmlFor="skills-search" className="sr-only">
              Filter technical skills
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="skills-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter skills (e.g. .NET, YOLO)"
              className="h-11 w-full rounded-lg border border-slate-800 bg-[#111722] pr-10 pl-10 text-sm text-slate-100 placeholder:text-slate-500 focus:border-teal-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear skill search"
                className="absolute top-1/2 right-2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 hover:text-slate-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Domain Filter Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter skills by domain"
            className="flex flex-wrap gap-1.5 rounded-lg border border-slate-800 bg-[#111722] p-1"
          >
            {DOMAIN_TABS.map((tab) => {
              const active = selectedDomain === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedDomain(tab.id)}
                  className={`min-h-[36px] whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-teal-400 text-slate-950 font-semibold'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs tabular-nums text-slate-400">
            Showing {totalCount} {totalCount === 1 ? 'skill' : 'skills'}
          </p>
        </div>

        {/* Skills Matrix */}
        {visibleCategories.length === 0 ? (
          <div className="mt-8 rounded-xl border border-slate-800 bg-[#111722] p-8 text-center">
            <p className="text-sm text-slate-300">
              No skills match &ldquo;{searchQuery}&rdquo; in this domain.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedDomain('all');
                setSearchQuery('');
              }}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-teal-400 hover:border-teal-400"
            >
              Reset skill filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleCategories.map((category) => (
              <div
                key={category.id}
                className="rounded-xl border border-slate-800 bg-[#111722] p-6"
              >
                <div className="flex items-center justify-between gap-4 border-b border-slate-800/70 pb-3.5">
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-200 uppercase">
                    {category.title}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-slate-400">
                    {category.skills.length}
                  </span>
                </div>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className={`rounded-md border px-3 py-1.5 font-mono text-xs ${TONE_CLASSES[category.tone]}`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
