import { useEffect } from 'react';
import { ArrowDownRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectIcon } from './ProjectsSection';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onJumpToTrack: (trackId: string) => void;
}

export function ProjectModal({ project, onClose, onJumpToTrack }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-700 bg-[#111722] p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#171F2B]">
              <ProjectIcon icon={project.icon} />
            </div>
            <div>
              {project.badge && (
                <p
                  className={`font-mono text-xs ${
                    project.badge.variant === 'active'
                      ? 'text-teal-400'
                      : 'text-slate-400'
                  }`}
                >
                  {project.badge.text}
                </p>
              )}
              <h3
                id="project-modal-title"
                className="mt-1 font-display text-xl font-bold text-slate-50 sm:text-2xl"
              >
                {project.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition-colors hover:border-slate-700 hover:text-slate-100"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          <div>
            <p className="font-mono text-xs tracking-wider text-slate-400 uppercase">
              Project Overview
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
              {project.description}
            </p>
          </div>

          {project.relatedExperienceOrg && (
            <div>
              <p className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                Organization Context
              </p>
              <p className="mt-1.5 text-sm text-sky-400">
                {project.relatedExperienceOrg}
              </p>
            </div>
          )}

          <div>
            <p className="font-mono text-xs tracking-wider text-slate-400 uppercase">
              Technical Stack
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-slate-800 bg-[#171F2B] px-3 py-1.5 font-mono text-xs text-slate-200"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-slate-800 pt-5">
          {project.relatedTrackId && (
            <button
              type="button"
              onClick={() => onJumpToTrack(project.relatedTrackId!)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-teal-400 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-teal-300"
            >
              <span>View Work Experience Details</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
