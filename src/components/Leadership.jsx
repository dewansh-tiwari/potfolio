import { Users } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Leadership() {
  return (
    <section
      id="leadership"
      className="border-b border-slate-200/80 bg-white py-16 dark:border-[#293444]/80 dark:bg-[#0B0E17] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="08"
            eyebrow="Leadership & Extracurricular"
            title="Clubs, mentoring & community."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {portfolioData.leadership.map((item, idx) => (
            <Reveal key={item.role} delay={idx * 0.04}>
              <div className="flex h-full gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-[#293444] dark:bg-[#131B26]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-slate-900 ring-1 ring-slate-200 dark:bg-[#182230] dark:text-[#8B5CF6] dark:ring-[#293444]">
                  <Users className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-[#F1F5F9]">
                      {item.role}
                    </h3>
                    <span className="font-mono text-[11px] text-slate-400 dark:text-[#9CA3AF]">
                      {item.duration}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-[#2DD4BF]">
                    {item.organization}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
                    {item.summary}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
