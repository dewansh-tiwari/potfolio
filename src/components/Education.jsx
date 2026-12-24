import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const isPlaceholder = (value) =>
  !value || /\badd\b/i.test(value.trim());

export default function Education() {
  const validEducation = portfolioData.education.filter(
    (edu) => !isPlaceholder(edu.institution)
  );

  return (
    <section
      id="education"
      className="border-b border-slate-200/80 bg-white py-16 dark:border-[#293444]/80 dark:bg-[#0B0E17] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Education"
            title="Academic background."
          />
        </Reveal>

        <div className="relative space-y-5 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-slate-200 dark:before:bg-[#293444]">
          {validEducation.map((edu, idx) => {
            const showGrade = edu.grade && !isPlaceholder(edu.grade);
            const showDuration = edu.duration && !isPlaceholder(edu.duration);
            const cleanHighlights = (edu.highlights || []).filter(
              (h) => !isPlaceholder(h)
            );

            return (
              <Reveal key={edu.degree} delay={idx * 0.05}>
                <div className="relative flex gap-5 sm:gap-7">
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-900 dark:border-[#293444] dark:bg-[#131B26] dark:text-[#2DD4BF]">
                    <GraduationCap className="h-4 w-4" />
                  </div>

                  <div className="flex-1 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-[#293444] dark:bg-[#131B26]">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base font-bold text-slate-900 dark:text-[#F1F5F9] sm:text-lg">
                          {edu.degree}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-slate-700 dark:text-[#F1F5F9]/90">
                          {edu.institution}
                          {edu.location && (
                            <span className="font-normal text-slate-500 dark:text-[#9CA3AF]">
                              {' '}
                              · {edu.location}
                            </span>
                          )}
                        </p>
                      </div>

                      <div className="flex flex-col items-start gap-1 sm:items-end">
                        {showDuration && (
                          <span className="font-mono text-xs text-slate-500 dark:text-[#9CA3AF]">
                            {edu.duration}
                          </span>
                        )}
                        {showGrade && (
                          <span className="rounded-lg bg-white px-2.5 py-0.5 font-mono text-xs font-medium text-slate-900 ring-1 ring-slate-200 dark:bg-[#182230] dark:text-[#2DD4BF] dark:ring-[#293444]">
                            {edu.grade}
                          </span>
                        )}
                      </div>
                    </div>

                    {cleanHighlights.length > 0 && (
                      <ul className="mt-3.5 space-y-1.5 text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
                        {cleanHighlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
