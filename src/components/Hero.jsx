import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  Terminal,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function Hero() {
  const { personal, experience } = portfolioData;
  const prefersReduced = useReducedMotion();
  const primaryExperience = experience?.[0];

  const hasRealEmail =
    Boolean(personal.email) && !personal.email.includes('example.com');

  const socials = [
    { label: 'GitHub', href: personal.social.github, icon: Github },
    { label: 'LinkedIn', href: personal.social.linkedin, icon: Linkedin },
    { label: 'LeetCode', href: personal.social.leetcode, icon: Code2 },
    {
      label: 'Email',
      href: hasRealEmail ? `mailto:${personal.email}` : '#contact',
      icon: Mail,
    },
  ].filter((item) => Boolean(item.href));

  const floatTransition = (delay = 0) =>
    prefersReduced
      ? undefined
      : {
          duration: 5,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut',
          delay,
        };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-slate-50 dark:bg-[#0B0E17]"
    >
      {/* Subtle dotted-grid + soft ambient blue & teal background lighting */}
      <div
        className="bg-arch-grid pointer-events-none absolute inset-0 opacity-90 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 -top-28 h-96 w-96 rounded-full bg-[#2DD4BF]/12 blur-3xl dark:bg-[#2DD4BF]/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-12 h-96 w-96 rounded-full bg-[#6366F1]/12 blur-3xl dark:bg-[#6366F1]/15"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (~60%): Hero Typography & CTAs */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Availability indicator */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/85 px-3.5 py-1.5 text-xs font-medium text-slate-700 backdrop-blur-sm dark:border-[#293444] dark:bg-[#131B26]/90 dark:text-[#F1F5F9]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {personal.availability}
            </div>

            {/* Main heading with teal-to-purple gradient only on name */}
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-950 dark:text-[#F1F5F9] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-[#2DD4BF] via-[#6366F1] to-[#8B5CF6] bg-clip-text text-transparent">
                {personal.fullName}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-3 font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-[#2DD4BF] sm:text-sm">
              {personal.title}
            </p>

            {/* Description */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
              {personal.heroIntro}
            </p>

            {/* Inline information row */}
            <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-3.5 py-2 font-mono text-xs text-slate-700 dark:border-[#293444] dark:bg-[#131B26]/80 dark:text-[#9CA3AF]">
              <span>
                Graduation: <strong className="font-semibold text-slate-900 dark:text-[#F1F5F9]">{personal.graduationYear}</strong>
              </span>
              <span className="text-slate-300 dark:text-[#293444]">|</span>
              <span>B.Tech {personal.shortBranch}</span>
              <span className="text-slate-300 dark:text-[#293444]">|</span>
              <span>{personal.college}</span>
            </div>

            {/* Primary CTA buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2DD4BF] via-[#6366F1] to-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:opacity-95"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#resume"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-5 py-2.5 text-sm font-medium text-slate-900 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-slate-400 dark:border-[#293444] dark:bg-[#131B26]/90 dark:text-[#F1F5F9] dark:hover:border-[#2DD4BF]/60"
              >
                <Download className="h-4 w-4" />
                View Resume
              </a>
            </div>

            {/* Secondary social buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-950 dark:border-[#293444] dark:bg-[#131B26]/70 dark:text-[#9CA3AF] dark:hover:border-[#2DD4BF]/50 dark:hover:text-[#F1F5F9]"
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Column (~40%): Profile Frame + Floating Micro-Cards */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[390px]">
              {/* Subtle ambient halo behind portrait */}
              <div
                className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#2DD4BF]/20 via-[#6366F1]/15 to-[#8B5CF6]/20 blur-xl"
                aria-hidden="true"
              />

              {/* Portrait Container */}
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-elevated dark:border-[#293444] dark:bg-[#131B26]">
                <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-[#182230]">
                  {personal.avatarUrl ? (
                    <img
                      src={personal.avatarUrl}
                      alt={`Portrait of ${personal.fullName}`}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-display text-4xl font-bold text-slate-700 dark:text-[#F1F5F9]">
                      {personal.initials}
                    </div>
                  )}

                  {/* Bottom subtle gradient scrim + identity badge */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0E17]/80 via-[#0B0E17]/30 to-transparent" />
                  <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2 backdrop-blur-md dark:border-[#293444] dark:bg-[#0B0E17]/85">
                    <p className="font-display text-xs font-semibold text-white">
                      {personal.fullName}
                    </p>
                    <p className="font-mono text-[11px] text-[#2DD4BF]">
                      B.Tech {personal.shortBranch} · Class of {personal.graduationYear}
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Card 1: LeetCode (top-right, outside face area) */}
              {personal.social.leetcode && (
                <motion.a
                  href={personal.social.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
                  transition={floatTransition(0)}
                  className="mt-3 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white/95 px-3.5 py-2.5 shadow-glass backdrop-blur-md transition-colors hover:border-[#2DD4BF]/60 dark:border-[#293444] dark:bg-[#131B26]/95 sm:absolute sm:-right-6 sm:top-6 sm:mt-0 sm:max-w-[210px]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2DD4BF]/15 text-[#2DD4BF]">
                    <Code2 className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-display text-xs font-semibold text-slate-900 dark:text-[#F1F5F9]">
                      LeetCode
                    </p>
                    <p className="truncate text-[11px] text-slate-500 dark:text-[#9CA3AF]">
                      DSA &amp; Problem Solving
                    </p>
                  </div>
                </motion.a>
              )}

              {/* Floating Card 2: Experience / Achievement pill (mid-right) */}
              {primaryExperience && (
                <motion.a
                  href="#experience"
                  animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
                  transition={floatTransition(0.8)}
                  className="mt-2.5 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white/95 px-3.5 py-2.5 shadow-glass backdrop-blur-md transition-colors hover:border-[#8B5CF6]/60 dark:border-[#293444] dark:bg-[#131B26]/95 sm:absolute sm:-right-6 sm:bottom-20 sm:mt-0 sm:max-w-[225px]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#8B5CF6]/15 text-[#8B5CF6]">
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-display text-xs font-semibold text-slate-900 dark:text-[#F1F5F9]">
                      {primaryExperience.company}
                    </p>
                    <p className="truncate text-[11px] text-slate-500 dark:text-[#9CA3AF]">
                      {primaryExperience.role}
                    </p>
                  </div>
                </motion.a>
              )}

              {/* Floating Card 3: Mini Code Editor (bottom-left, outside face area) */}
              <motion.div
                animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
                transition={floatTransition(0.4)}
                className="mt-2.5 overflow-hidden rounded-xl border border-slate-200 bg-slate-950 p-3 text-[11px] shadow-glass dark:border-[#293444] dark:bg-[#0B0E17]/95 sm:absolute sm:-bottom-6 sm:-left-10 sm:mt-0 sm:w-[255px]"
              >
                <div className="mb-1.5 flex items-center justify-between border-b border-slate-800 pb-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                    <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
                    <Terminal className="h-3 w-3 text-[#2DD4BF]" />
                    dev.ts
                  </span>
                </div>
                <pre className="overflow-x-auto font-mono text-[10.5px] leading-relaxed text-slate-300">
                  <code>
                    <span className="text-[#8B5CF6]">const</span>{' '}
                    <span className="text-[#2DD4BF]">developer</span> = {'{\n'}
                    {'  '}name:{' '}
                    <span className="text-emerald-300">&quot;{personal.firstName}&quot;</span>,
                    {'\n'}
                    {'  '}core: [
                    <span className="text-emerald-300">&quot;C++&quot;</span>,{' '}
                    <span className="text-emerald-300">&quot;DSA&quot;</span>,{' '}
                    <span className="text-emerald-300">&quot;React&quot;</span>],
                    {'\n'}
                    {'  '}focus:{' '}
                    <span className="text-emerald-300">&quot;AIML &amp; Web&quot;</span>
                    {'\n}'};
                  </code>
                </pre>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
