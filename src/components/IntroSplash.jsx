import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

const TOTAL_DURATION_MS = 2100;
const STATUS_STEPS = [
  { at: 0, text: 'Preparing portfolio' },
  { at: 40, text: 'Loading skills & projects' },
  { at: 80, text: 'Almost ready' },
];

export default function IntroSplash({ onComplete }) {
  const { personal } = portfolioData;
  const prefersReduced = useReducedMotion();

  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      onComplete?.();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const start = performance.now();
    let rafId = null;
    let exitTimer = null;

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / TOTAL_DURATION_MS, 1);
      // Smooth easeOutCubic curve for a natural loading feel
      const eased = 1 - Math.pow(1 - ratio, 3);
      const nextValue = Math.round(eased * 100);
      setProgress(nextValue);

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = prevOverflow;
          onComplete?.();
        }, 280);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (exitTimer) window.clearTimeout(exitTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [prefersReduced, onComplete]);

  const handleSkip = () => {
    setVisible(false);
    document.body.style.overflow = '';
    onComplete?.();
  };

  if (prefersReduced) return null;

  const statusText =
    [...STATUS_STEPS].reverse().find((s) => progress >= s.at)?.text ||
    STATUS_STEPS[0].text;

  // SVG circular progress ring geometry
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress / 100);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label={`Loading ${personal.fullName}'s portfolio`}
          initial={{ opacity: 1, y: 0 }}
          exit={{ y: '-100%', opacity: 0.98 }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-[#0E0C0B] px-6 py-7 text-[#FAF4EE] sm:px-10 sm:py-9"
        >
          {/* Subtle architectural dot grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]"
            style={{
              backgroundImage:
                'radial-gradient(rgba(251, 146, 60, 0.22) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
            aria-hidden="true"
          />

          {/* Soft warm ambient glow */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EA580C]/12 blur-[120px]"
            aria-hidden="true"
          />

          {/* Top bar */}
          <div className="relative flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B8A99A]">
              Portfolio · {personal.graduationYear}
            </span>
            <button
              type="button"
              onClick={handleSkip}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-[#D1C3B6] transition-colors hover:border-[#FB923C]/60 hover:text-white"
            >
              Skip
            </button>
          </div>

          {/* Centerpiece: Monogram Progress Ring + Editorial Name */}
          <div className="relative flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32"
            >
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 h-full w-full -rotate-90"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="loaderArc" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FB923C" />
                    <stop offset="100%" stopColor="#EA580C" />
                  </linearGradient>
                </defs>
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="2.5"
                />
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke="url(#loaderArc)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                />
              </svg>

              <span className="font-display text-2xl font-extrabold tracking-tight text-[#FAF4EE] sm:text-3xl">
                {personal.initials}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-display text-3xl font-extrabold tracking-tight text-[#FAF4EE] sm:text-5xl"
            >
              {personal.firstName}{' '}
              <span className="font-serif font-medium italic text-[#FB923C]">
                {personal.lastName}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="mt-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#B8A99A] sm:text-xs"
            >
              B.Tech {personal.shortBranch} · Software Developer
            </motion.p>
          </div>

          {/* Bottom bar: Hairline Progress + Live Counter */}
          <div className="relative mx-auto w-full max-w-5xl">
            <div className="mb-3 flex items-end justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FB923C]" />
                <span className="font-mono text-xs text-[#B8A99A]">
                  {statusText}
                </span>
              </div>
              <span className="font-mono text-2xl font-medium tabular-nums text-[#FAF4EE] sm:text-3xl">
                {String(progress).padStart(2, '0')}
                <span className="text-sm text-[#FB923C]">%</span>
              </span>
            </div>

            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                style={{ width: `${progress}%` }}
                className="h-full rounded-full bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#EA580C] transition-[width] duration-75"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
