import { ArrowUpRight, CheckCircle2, Code2 } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const isPlaceholder = (value) =>
  !value || /\b(add|optional|replace)\b/i.test(value.trim());

function PlatformLogo({ platform }) {
  switch (platform) {
    case 'LeetCode':
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FFA116]/30 bg-[#FFA116]/10">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path
              fill="#FFA116"
              d="M13.48 2.13a1.1 1.1 0 0 1 1.55.1l.08.1-1.95 2.04-5.73 6.02a2.24 2.24 0 0 0 0 3.09l5.73 6.01a1.1 1.1 0 0 1-1.5 1.6l-.09-.08-5.73-6.01a4.44 4.44 0 0 1 0-6.12l5.73-6.01 1.91-1.74Zm-1.93 9.77h9.2a1.1 1.1 0 0 1 .12 2.19l-.12.01h-9.2a1.1 1.1 0 0 1-.12-2.19l.12-.01Z"
            />
            <path
              fill="#B3B1B0"
              d="M14.7 6.53a1.1 1.1 0 0 1 1.54-.04l.09.09 4.1 4.3a1.1 1.1 0 0 1-1.5 1.6l-.09-.08-4.1-4.3a1.1 1.1 0 0 1-.04-1.57Z"
              opacity="0.85"
            />
          </svg>
        </span>
      );

    case 'GitHub':
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-300/80 bg-white dark:border-[#293444] dark:bg-[#182230]">
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 fill-slate-900 dark:fill-white"
            aria-hidden="true"
          >
            <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.95c.85 0 1.7.12 2.5.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
          </svg>
        </span>
      );

    case 'GeeksforGeeks':
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#2F8D46]/30 bg-[#2F8D46]/10">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path
              fill="#2F8D46"
              d="M12.7 11.1c.2-.6.6-1.1 1.1-1.5a3.5 3.5 0 0 1 5.6 2.8c0 2-1.6 3.6-3.6 3.6-1.5 0-2.7-.9-3.3-2.2h-1c-.6 1.3-1.8 2.2-3.3 2.2a3.6 3.6 0 1 1 2.5-6.2c.5.4.9.9 1.1 1.3h.9ZM8.2 14.3a1.9 1.9 0 1 0 0-3.8 1.9 1.9 0 0 0 0 3.8Zm7.6 0a1.9 1.9 0 1 0 0-3.8 1.9 1.9 0 0 0 0 3.8Z"
            />
          </svg>
        </span>
      );

    case 'HackerRank':
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00EA64]/30 bg-[#00EA64]/10">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path
              fill="#00EA64"
              d="M12 2 3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2Zm3.6 14.4h-1.8v-3.5h-3.6v3.5H8.4V7.6h1.8v3.5h3.6V7.6h1.8v8.8Z"
            />
          </svg>
        </span>
      );

    default:
      return (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FB923C]/30 bg-[#FB923C]/10 text-[#FB923C]">
          <Code2 className="h-5 w-5" />
        </span>
      );
  }
}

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
                  className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-all hover:-translate-y-0.5 hover:border-slate-300 dark:border-[#293444] dark:bg-[#131B26] dark:hover:border-[#FB923C]/50"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <PlatformLogo platform={profile.platform} />
                      <span className="font-display text-base font-bold text-slate-900 dark:text-[#F1F5F9]">
                        {profile.platform}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FB923C]" />
                  </div>

                  <div className="my-4">
                    <p className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F1F5F9]">
                      {hasMetric ? profile.metric : profile.handle}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-700 dark:text-[#FB923C]">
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
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FB923C]" />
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
