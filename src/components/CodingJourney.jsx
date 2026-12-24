import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const isPlaceholder = (value) =>
  !value || /\b(add|optional|replace)\b/i.test(value.trim());

export default function CodingJourney() {
  const { codingJourney } = portfolioData;

  const activeProfiles = codingJourney.profiles.filter(
    (profile) => !isPlaceholder(profile.handle) && Boolean(profile.url)
  );

  return (
    <section
      id="coding"
      className="border-b border-slate-200/80 bg-white py-16 dark:border-[#293444]/80 dark:bg-[#0B0E17] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Coding Profiles"
            title="Problem solving & DSA."
            description="Practice across data structures, algorithms, contests, and open-source repositories."
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
          {activeProfiles.map((profile, idx) => {
            const hasMetric =
              profile.metric && !isPlaceholder(profile.metric) && profile.metric !== '—';
            const cleanDetail = !isPlaceholder(profile.detail) ? profile.detail : '';

            return (
              <Reveal key={profile.platform} delay={idx * 0.04}>
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-all hover:-translate-y-0.5 hover:border-slate-300 dark:border-[#293444] dark:bg-[#131B26] dark:hover:border-[#2DD4BF]/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-base font-bold text-slate-900 dark:text-[#F1F5F9]">
                      {profile.platform}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2DD4BF]" />
                  </div>

                  <div className="my-4">
                    <p className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F1F5F9]">
                      {hasMetric ? profile.metric : profile.handle}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-700 dark:text-[#2DD4BF]">
                      {profile.label}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-slate-200/70 pt-3 dark:border-[#293444]">
                    <p className="text-xs text-slate-500 dark:text-[#9CA3AF]">
                      {cleanDetail || 'View profile'}
                    </p>
                    <span className="font-mono text-[11px] text-slate-400 dark:text-[#9CA3AF]/80">
                      {profile.handle}
                    </span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-[#293444] dark:bg-[#131B26]">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-slate-900 dark:text-[#F1F5F9]">
                Practice Highlights
              </h3>
              <ul className="mt-4 space-y-3">
                {codingJourney.highlights.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.05} className="lg:col-span-7">
            <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-[#293444] dark:bg-[#131B26]">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-slate-900 dark:text-[#F1F5F9]">
                DSA Topics Covered
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {codingJourney.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-[#293444] dark:bg-[#182230] dark:text-[#F1F5F9]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
