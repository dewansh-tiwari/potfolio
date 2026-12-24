import { ArrowUpRight, CheckCircle2, Info } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function CodingJourney() {
  const { codingJourney } = portfolioData;

  return (
    <section
      id="coding"
      className="border-b border-zinc-200/80 bg-white py-16 dark:border-zinc-800/80 dark:bg-[#09090B] sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="06"
            eyebrow="Problem Solving"
            title="Coding & DSA journey."
            description="Consistent practice across data structures, algorithms, contests, and open-source contributions."
          />
        </Reveal>

        {/* Platform cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {codingJourney.profiles.map((profile, idx) => (
            <Reveal key={profile.platform} delay={idx * 0.04}>
              <a
                href={profile.url}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col justify-between rounded-lg border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-200"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-semibold text-zinc-900 dark:text-white">
                    {profile.platform}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-900 dark:group-hover:text-zinc-200" />
                </div>

                <div className="my-4">
                  <p className="font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                    {profile.metric}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-zinc-800 dark:text-zinc-200">
                    {profile.label}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">{profile.detail}</p>
                  <p className="mt-1 font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                    {profile.handle}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        {/* Highlights & DSA topics */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="h-full rounded-lg border border-zinc-200 bg-zinc-50/70 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-zinc-900 dark:text-white">
                Practice Highlights
              </h3>
              <ul className="mt-4 space-y-3">
                {codingJourney.highlights.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-zinc-900 dark:text-zinc-200" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.05} className="lg:col-span-7">
            <div className="h-full rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-zinc-900 dark:text-white">
                DSA Topics Covered
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {codingJourney.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-md border border-zinc-200/90 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800/70 dark:text-zinc-300"
                  >
                    {topic}
                  </span>
                ))}
              </div>
              {codingJourney.note && (
                <p className="mt-5 flex items-start gap-2 border-t border-zinc-200/80 pt-3.5 text-[11px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-400" />
                  <span>{codingJourney.note}</span>
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
