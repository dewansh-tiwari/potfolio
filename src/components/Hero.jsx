import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const TYPE_SPEED_MS = 85;

export default function Hero({ startIntro = true }) {
  const { personal } = portfolioData;
  const prefersReduced = useReducedMotion();
  const fullName = personal.fullName;

  const [typedLength, setTypedLength] = useState(prefersReduced ? fullName.length : 0);
  const [nameDone, setNameDone] = useState(Boolean(prefersReduced));

  useEffect(() => {
    if (prefersReduced) {
      setTypedLength(fullName.length);
      setNameDone(true);
      return;
    }

    if (!startIntro) return;

    if (typedLength < fullName.length) {
      const timer = window.setTimeout(() => {
        setTypedLength((prev) => prev + 1);
      }, TYPE_SPEED_MS);
      return () => window.clearTimeout(timer);
    }

    const revealTimer = window.setTimeout(() => {
      setNameDone(true);
    }, 180);
    return () => window.clearTimeout(revealTimer);
  }, [typedLength, fullName.length, prefersReduced, startIntro]);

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
        className="pointer-events-none absolute -left-32 -top-28 h-96 w-96 rounded-full bg-[#FB923C]/12 blur-3xl dark:bg-[#FB923C]/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-12 h-96 w-96 rounded-full bg-[#F97316]/12 blur-3xl dark:bg-[#F97316]/15"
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

            {/* Main heading with orange gradient typed name */}
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-950 dark:text-[#F1F5F9] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#EA580C] bg-clip-text text-transparent">
                {fullName.slice(0, typedLength)}
              </span>
              {!nameDone && (
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-[0.88em] w-[3px] translate-y-[0.08em] animate-pulse rounded-full bg-[#FB923C]"
                />
              )}
            </h1>

            {/* Subtitle */}
            <p className="mt-3 font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-[#FB923C] sm:text-sm">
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
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:opacity-95"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#resume"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-5 py-2.5 text-sm font-medium text-slate-900 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-slate-400 dark:border-[#293444] dark:bg-[#131B26]/90 dark:text-[#F1F5F9] dark:hover:border-[#FB923C]/60"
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
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-950 dark:border-[#293444] dark:bg-[#131B26]/70 dark:text-[#9CA3AF] dark:hover:border-[#FB923C]/50 dark:hover:text-[#F1F5F9]"
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Column (~40%): Profile Frame reveals right after name finishes typing */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.94 }}
            animate={
              nameDone
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 24, scale: 0.94 }
            }
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[390px]">
              {/* Subtle ambient halo behind portrait */}
              <div
                className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#FB923C]/20 via-[#F97316]/15 to-[#EA580C]/20 blur-xl"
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
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
