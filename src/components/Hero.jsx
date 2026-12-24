import { motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function Hero() {
  const { personal } = portfolioData;

  const socials = [
    { label: 'GitHub', href: personal.social.github, icon: Github },
    { label: 'LinkedIn', href: personal.social.linkedin, icon: Linkedin },
    { label: 'LeetCode', href: personal.social.leetcode, icon: Code2 },
    { label: 'Email', href: personal.email ? `mailto:${personal.email}` : '', icon: Mail },
  ].filter((item) => Boolean(item.href));

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-zinc-200/80 bg-white dark:border-zinc-800/80 dark:bg-[#09090B]"
    >
      {/* Subtle monochrome dot-matrix grid */}
      <div
        className="bg-arch-grid pointer-events-none absolute inset-0 opacity-80 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_72%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col-reverse items-start justify-between gap-10 md:flex-row md:items-center md:gap-12"
        >
          {/* Left: Clean editorial typography */}
          <div className="flex-1">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {personal.availability}
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              Hi, I&apos;m {personal.firstName}{' '}
              <span className="text-zinc-500 dark:text-zinc-400">{personal.lastName}</span>
            </h1>

            <p className="mt-3 font-mono text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400 sm:text-sm">
              {personal.title}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {personal.heroIntro}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500 dark:text-zinc-500">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {personal.location}
              </span>
              <span>·</span>
              <span className="font-mono">
                {personal.shortBranch} · {personal.college.split(',')[0]} &apos;{personal.graduationYear.slice(-2)}
              </span>
            </div>

            {/* Clean monochrome CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#resume"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-900 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-900"
              >
                <Download className="h-4 w-4" />
                Resume
              </a>
            </div>

            {/* Minimal social pill row */}
            <div className="mt-7 flex flex-wrap items-center gap-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-100"
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Crisp rounded-square developer portrait */}
          <div className="shrink-0">
            <div className="relative h-44 w-44 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 p-1 shadow-subtle dark:border-zinc-800 dark:bg-zinc-900 sm:h-52 sm:w-52 md:h-60 md:w-60">
              {personal.avatarUrl ? (
                <img
                  src={personal.avatarUrl}
                  alt={`Portrait of ${personal.fullName}`}
                  className="h-full w-full rounded-xl object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center rounded-xl bg-zinc-200 font-display text-4xl font-bold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                  {personal.initials}
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Minimal hairline stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-800 sm:grid-cols-4"
        >
          {[
            { label: 'Education', value: `B.Tech ${personal.shortBranch}` },
            { label: 'Graduation', value: `Class of ${personal.graduationYear}` },
            { label: 'Primary Lang', value: 'C++ & JavaScript' },
            { label: 'Focus', value: 'DSA · Web · AIML' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-zinc-50/80 px-4 py-3.5 dark:bg-[#0C0C0F]"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                {stat.label}
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {stat.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
