import { CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function About() {
  const { about } = portfolioData;

  return (
    <section
      id="about"
      className="border-b border-slate-200/80 bg-white py-16 dark:border-[#293444]/80 dark:bg-[#0B0E17] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="About Me"
            title="Grounded in fundamentals, focused on practical software."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Narrative */}
          <Reveal className="space-y-5 lg:col-span-7">
            {about.paragraphs.map((text, idx) => (
              <p
                key={idx}
                className="text-base leading-7 text-slate-600 dark:text-[#9CA3AF]"
              >
                {text}
              </p>
            ))}

            <div className="grid gap-4 pt-3 sm:grid-cols-3">
              {about.values.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-[#293444] dark:bg-[#131B26]"
                >
                  <CheckCircle2 className="mb-2.5 h-4 w-4 text-[#2DD4BF]" />
                  <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Key facts card */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-subtle dark:border-[#293444] dark:bg-[#131B26] sm:p-7">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#2DD4BF]">
                Snapshot
              </h3>
              <dl className="mt-5 divide-y divide-slate-200/80 dark:divide-[#293444]">
                {about.quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-start justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <dt className="text-sm text-slate-500 dark:text-[#9CA3AF]">
                      {fact.label}
                    </dt>
                    <dd className="text-right text-sm font-medium text-slate-900 dark:text-[#F1F5F9]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
