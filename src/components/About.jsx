import { CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function About() {
  const { about, personal } = portfolioData;

  return (
    <section
      id="about"
      className="border-b border-slate-200/80 bg-white py-16 dark:border-[#293444]/80 dark:bg-[#0B0E17] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title="Background & engineering approach."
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
                  <CheckCircle2 className="mb-2.5 h-4 w-4 text-[#FB923C]" />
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

          {/* Profile Photo (replaces Snapshot card) */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[380px]">
              <div
                className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#FB923C]/20 via-[#F97316]/15 to-[#EA580C]/20 blur-xl"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-elevated dark:border-[#293444] dark:bg-[#131B26]">
                <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-[#182230]">
                  {personal.avatarUrl ? (
                    <img
                      src={personal.avatarUrl}
                      alt={`Portrait of ${personal.fullName}`}
                      className="h-full w-full object-cover object-top"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-display text-4xl font-bold text-slate-700 dark:text-[#F1F5F9]">
                      {personal.initials}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
