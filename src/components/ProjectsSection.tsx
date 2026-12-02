import { useMemo, useState } from 'react';
import {
  Anchor,
  ArrowUpRight,
  AudioLines,
  BellRing,
  BrainCircuit,
  Database,
  FlaskConical,
  Mic,
  ScanFace,
} from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectIconKey,
  type ProjectItem,
} from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioFilters';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const PROJECT_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'enterprise', label: 'Enterprise & Backend' },
  { id: 'ai-ml', label: 'AI & Machine Learning' },
  { id: 'qa-web', label: 'QA & Web' },
];

export function ProjectIcon({ icon }: { icon: ProjectIconKey }) {
  const iconClass = 'h-5 w-5 text-teal-400';
  switch (icon) {
    case 'database':
      return <Database className={iconClass} aria-hidden="true" />;
    case 'anchor':
      return <Anchor className={iconClass} aria-hidden="true" />;
    case 'scan-face':
      return <ScanFace className={iconClass} aria-hidden="true" />;
    case 'flask':
      return <FlaskConical className={iconClass} aria-hidden="true" />;
    case 'brain':
      return <BrainCircuit className={iconClass} aria-hidden="true" />;
    case 'bell':
      return <BellRing className={iconClass} aria-hidden="true" />;
    case 'mic':
      return <Mic className={iconClass} aria-hidden="true" />;
    case 'volume':
      return <AudioLines className={iconClass} aria-hidden="true" />;
  }
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');

  const visibleProjects = useMemo(
    () => filterProjects(PROJECTS, selectedCategory),
    [selectedCategory],
  );

  return (
    <section id="projects" className="border-b border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wide text-teal-400">
            04. Projects
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Enterprise systems and applied ML — production work dan personal research.
          </p>
        </div>

        {/* Interactive Category Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1.5 rounded-lg border border-slate-800 bg-[#111722] p-1"
          >
            {PROJECT_TABS.map((tab) => {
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
            Showing {visibleProjects.length} of {PROJECTS.length} projects
          </p>
        </div>

        {/* Balanced 2-Column Responsive Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <article
              key={project.id}
              className={`flex flex-col justify-between rounded-xl border p-6 transition-colors duration-150 ${
                project.featured
                  ? 'border-teal-500/30 bg-[#111722] hover:border-teal-400/60'
                  : 'border-slate-800 bg-[#111722] hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#171F2B]">
                      <ProjectIcon icon={project.icon} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-xs tabular-nums text-slate-400">
                        Project {String(index + 1).padStart(2, '0')}
                        {project.badge && (
                          <>
                            <span aria-hidden="true" className="text-slate-600">
                              {' · '}
                            </span>
                            <span
                              className={
                                project.badge.variant === 'active'
                                  ? 'text-teal-400'
                                  : 'text-slate-300'
                              }
                            >
                              {project.badge.text}
                            </span>
                          </>
                        )}
                      </p>
                    </div>
                  </div>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-slate-50">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-800/70 pt-4">
                <ul className="flex flex-wrap gap-1.5" aria-label={`Technologies used in ${project.title}`}>
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-slate-800 bg-[#171F2B] px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-teal-400 transition-colors hover:bg-slate-800/70 hover:text-teal-300"
                  >
                    <span>Inspect Project Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
