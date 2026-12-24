import { CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function About() {
  const { about } = portfolioData;

  return (
    <section
      id="about"
      className="border-b border-zinc-200/80 bg-zinc-50/50 py-16 dark:border-zinc-800/80 dark:bg-[#0C0C0F] sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="About Me"
            title="Grounded in fundamentals, focused on practical software."
          />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Narrative */}
          <Reveal className="space-y-5 lg:col-span-7">
            {about.paragraphs.map((text, idx) => (
              <p
                key={idx}
                className="text-base leading-7 text-zinc-600 dark:text-zinc-300"
              >
                {text}
              </p>
            ))}

            <div className="grid gap-5 pt-4 sm:grid-cols-3">
              {about.values.map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/80"
                >
                  <CheckCircle2 className="mb-2.5 h-4 w-4 text-zinc-900 dark:text-zinc-200" />
                  <h3 className="font-display text-sm font-semibold text-zinc-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Key facts card */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-subtle dark:border-zinc-800 dark:bg-zinc-900/80 sm:p-7">
              <h3 className="font-mono text-xs font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                Snapshot
              </h3>
              <dl className="mt-5 divide-y divide-zinc-200/80 dark:divide-zinc-800">
                {about.quickFacts.map((fact) => (
                  <div key={fact.label} className="flex items-start justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
                    <dt className="text-sm text-zinc-500 dark:text-zinc-400">{fact.label}</dt>
                    <dd className="text-right text-sm font-medium text-zinc-900 dark:text-zinc-100">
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
