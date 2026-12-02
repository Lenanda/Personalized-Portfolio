import { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import {
  CAREER_OBJECTIVE,
  KEY_TRAITS,
  PERSONAL_INFO,
  SPECIALIZATIONS,
} from '../data/portfolioData';

export function AboutSection() {
  const [copiedValue, setCopiedValue] = useState<string | null>(null);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedValue(text);
      setTimeout(() => setCopiedValue(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section id="about" className="border-b border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wide text-teal-400">
            01. About
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            About Me
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Personal background, contact information, and what I bring to a team.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Personal Information */}
          <div className="rounded-xl border border-slate-800 bg-[#111722] p-6 lg:col-span-6">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-teal-400 uppercase">
              Personal Information
            </h3>
            <dl className="mt-5 divide-y divide-slate-800/70">
              {PERSONAL_INFO.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <dt className="font-mono text-xs text-slate-400">{item.label}</dt>
                  <dd className="flex items-center gap-2 text-sm text-slate-100 sm:text-right">
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center gap-1.5 break-all text-sky-400 transition-colors hover:text-sky-300 hover:underline"
                      >
                        <span>{item.value}</span>
                        {item.external && (
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        )}
                      </a>
                    ) : (
                      <span className="break-words">{item.value}</span>
                    )}

                    {item.copyable && (
                      <button
                        type="button"
                        onClick={() => handleCopy(item.value)}
                        aria-label={`Copy ${item.label}: ${item.value}`}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-slate-800 bg-slate-900/70 text-slate-400 transition-colors hover:border-teal-400/50 hover:text-teal-300"
                      >
                        {copiedValue === item.value ? (
                          <Check className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Specialization */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111722] p-6 lg:col-span-6">
            <div>
              <h3 className="font-mono text-xs font-semibold tracking-wider text-teal-400 uppercase">
                Specialization
              </h3>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SPECIALIZATIONS.map((spec, idx) => (
                  <div
                    key={spec}
                    className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#171F2B] px-4 py-3.5"
                  >
                    <span className="text-sm font-medium text-slate-100">{spec}</span>
                    <span className="font-mono text-xs tabular-nums text-teal-400">
                      0{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-slate-800/80 pt-5">
              <p className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                Key Traits
              </p>
              <ul className="mt-3 space-y-2">
                {KEY_TRAITS.map((trait) => (
                  <li
                    key={trait}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                  >
                    <span aria-hidden="true" className="mt-0.5 font-mono text-teal-400">
                      ›
                    </span>
                    <span>{trait}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Career Objective */}
          <div className="rounded-xl border border-slate-800 bg-[#111722] p-6 lg:col-span-12">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-teal-400 uppercase">
              Career Objective
            </h3>
            <p className="mt-3 max-w-4xl text-base leading-relaxed text-slate-300">
              {CAREER_OBJECTIVE}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
