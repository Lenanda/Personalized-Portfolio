import { EDUCATION } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section id="education" className="border-b border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wide text-teal-400">
              05. Education
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Education
            </h2>
          </div>
          <a
            href="#certifications"
            className="w-fit font-mono text-xs font-medium text-teal-400 transition-colors hover:text-teal-300"
          >
            Jump to Certifications &amp; Achievements ↓
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {EDUCATION.map((edu) => (
            <article
              key={edu.id}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111722] p-6"
            >
              <div>
                <div className="flex flex-col gap-1 border-b border-slate-800/70 pb-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-50">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-sky-400">
                      {edu.institution}
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-xs tabular-nums text-teal-400">
                    {edu.period}
                  </p>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {edu.description}
                </p>
              </div>

              {edu.coursework && (
                <div className="mt-6 border-t border-slate-800/70 pt-4">
                  <p className="font-mono text-xs tracking-wider text-indigo-300 uppercase">
                    Relevant Coursework
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {edu.coursework.map((course) => (
                      <li
                        key={course}
                        className="rounded-md border border-slate-800 bg-[#171F2B] px-2.5 py-1 font-mono text-xs text-slate-300"
                      >
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
