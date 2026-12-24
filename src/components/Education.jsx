import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section
      id="education"
      className="border-b border-zinc-200/80 bg-zinc-50/50 py-16 dark:border-zinc-800/80 dark:bg-[#0C0C0F] sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="05"
            eyebrow="Education"
            title="Academic timeline."
          />
        </Reveal>

        <div className="relative space-y-5 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-zinc-300/80 dark:before:bg-zinc-800">
          {portfolioData.education.map((edu, idx) => (
            <Reveal key={edu.degree} delay={idx * 0.05}>
              <div className="relative flex gap-5 sm:gap-7">
                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
                  <GraduationCap className="h-4 w-4" />
                </div>

                <div className="flex-1 rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/75">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-base font-bold text-zinc-900 dark:text-white sm:text-lg">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        {edu.institution}
                        <span className="font-normal text-zinc-500 dark:text-zinc-400">
                          {' '}
                          · {edu.location}
                        </span>
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-1 sm:items-end">
                      <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {edu.duration}
                      </span>
                      {edu.grade && (
                        <span className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-xs font-medium text-zinc-900 dark:bg-zinc-800 dark:text-zinc-200">
                          {edu.grade}
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="mt-3.5 space-y-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {edu.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
