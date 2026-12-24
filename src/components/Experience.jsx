import { Briefcase, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-zinc-200/80 bg-white py-16 dark:border-zinc-800/80 dark:bg-[#09090B] sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Experience"
            title="Internships & applied engineering."
            description="Roles where I shipped code with teams, measured performance, and learned production habits."
          />
        </Reveal>

        <div className="relative space-y-6 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-zinc-200 dark:before:bg-zinc-800 sm:before:left-6">
          {portfolioData.experience.map((item, idx) => (
            <Reveal key={`${item.company}-${item.role}`} delay={idx * 0.06}>
              <div className="relative flex gap-5 sm:gap-7">
                {/* Organization monogram marker */}
                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-zinc-200 bg-zinc-900 font-display text-xs font-bold text-white shadow-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 sm:h-12 sm:w-12 sm:text-sm">
                  {item.monogram}
                </div>

                <div className="flex-1 rounded-lg border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-700">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-white">
                        {item.role}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                        <span className="inline-flex items-center gap-1.5 font-medium text-zinc-800 dark:text-zinc-200">
                          <Briefcase className="h-3.5 w-3.5 text-zinc-900 dark:text-zinc-200" />
                          {item.company}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
                          <MapPin className="h-3.5 w-3.5" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-start gap-1 sm:items-end">
                      <span className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        {item.duration}
                      </span>
                      <span className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                        {item.type}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {item.responsibilities.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-900 dark:bg-zinc-200" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {item.outcome && (
                    <p className="mt-4 rounded-md border border-zinc-200/80 bg-zinc-50 px-3.5 py-2 text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                      <span className="font-semibold text-zinc-900 dark:text-white">Outcome: </span>
                      {item.outcome}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-700/80 dark:bg-zinc-800/70 dark:text-zinc-300"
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
