import { Users } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Leadership() {
  return (
    <section
      id="leadership"
      className="border-b border-zinc-200/80 bg-white py-16 dark:border-zinc-800/80 dark:bg-[#09090B] sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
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
              <div className="flex h-full gap-4 rounded-lg border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-200">
                  <Users className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-zinc-900 dark:text-white">
                      {item.role}
                    </h3>
                    <span className="font-mono text-[11px] text-zinc-400">{item.duration}</span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-zinc-800 dark:text-zinc-200">
                    {item.organization}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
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
