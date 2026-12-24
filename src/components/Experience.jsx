import { Briefcase, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-slate-200/80 bg-slate-50 py-16 dark:border-[#293444]/80 dark:bg-[#0B0E17] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Experience"
            title="Internships & applied engineering."
            description="Roles where I shipped code with teams, measured performance, and learned production habits."
          />
        </Reveal>

        <div className="relative space-y-6 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-slate-200 dark:before:bg-[#293444] sm:before:left-6">
          {portfolioData.experience.map((item, idx) => (
            <Reveal key={`${item.company}-${item.role}`} delay={idx * 0.06}>
              <div className="relative flex gap-5 sm:gap-7">
                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-gradient-to-br from-[#2DD4BF] to-[#6366F1] font-display text-xs font-bold text-white shadow-sm dark:border-[#293444] sm:h-12 sm:w-12 sm:text-sm">
                  {item.monogram}
                </div>

                <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300 dark:border-[#293444] dark:bg-[#131B26] dark:hover:border-[#2DD4BF]/40">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-[#F1F5F9]">
                        {item.role}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-[#9CA3AF]">
                        <span className="inline-flex items-center gap-1.5 font-medium text-slate-800 dark:text-[#F1F5F9]">
                          <Briefcase className="h-3.5 w-3.5 text-[#2DD4BF]" />
                          {item.company}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-[#9CA3AF]">
                          <MapPin className="h-3.5 w-3.5" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-start gap-1 sm:items-end">
                      <span className="font-mono text-xs font-medium text-slate-500 dark:text-[#9CA3AF]">
                        {item.duration}
                      </span>
                      <span className="rounded-lg bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:bg-[#182230] dark:text-[#2DD4BF]">
                        {item.type}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
                    {item.responsibilities.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2DD4BF]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {item.outcome && (
                    <p className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2 text-xs text-slate-700 dark:border-[#293444] dark:bg-[#182230] dark:text-[#F1F5F9]">
                      <span className="font-semibold text-[#2DD4BF]">Outcome: </span>
                      {item.outcome}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200/80 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-[#293444] dark:bg-[#182230] dark:text-[#9CA3AF]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
