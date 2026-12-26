import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

const TYPE_SPEED_MS = 95;
const PHOTO_HOLD_MS = 1350;

export default function IntroSplash({ onComplete }) {
  const { personal } = portfolioData;
  const fullName = personal.fullName;
  const prefersReduced = useReducedMotion();

  const [typedLength, setTypedLength] = useState(0);
  const [phase, setPhase] = useState('typing'); // 'typing' | 'photo' | 'done'

  useEffect(() => {
    if (prefersReduced) {
      setPhase('done');
      onComplete?.();
      return;
    }

    // Lock page scroll while intro is active
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [prefersReduced, onComplete]);

  // Step 1: Type out full name letter by letter
  useEffect(() => {
    if (prefersReduced || phase !== 'typing') return;

    if (typedLength < fullName.length) {
      const timer = window.setTimeout(() => {
        setTypedLength((prev) => prev + 1);
      }, TYPE_SPEED_MS);
      return () => window.clearTimeout(timer);
    }

    // Pause briefly once name is finished, then reveal profile photo
    const nextTimer = window.setTimeout(() => {
      setPhase('photo');
    }, 320);
    return () => window.clearTimeout(nextTimer);
  }, [typedLength, fullName.length, phase, prefersReduced]);

  // Step 2: Show profile photo, then dismiss intro cleanly
  useEffect(() => {
    if (prefersReduced || phase !== 'photo') return;

    const exitTimer = window.setTimeout(() => {
      setPhase('done');
      document.body.style.overflow = '';
      onComplete?.();
    }, PHOTO_HOLD_MS);

    return () => window.clearTimeout(exitTimer);
  }, [phase, prefersReduced, onComplete]);

  const handleSkip = () => {
    setPhase('done');
    document.body.style.overflow = '';
    onComplete?.();
  };

  if (prefersReduced) return null;

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          role="dialog"
          aria-label={`Welcome to ${fullName}'s portfolio`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0E0C0B] px-6 text-[#FAF4EE]"
        >
          {/* Subtle warm ambient glows */}
          <div
            className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-[#EA580C]/15 blur-[110px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-[#FB923C]/12 blur-[110px]"
            aria-hidden="true"
          />

          {/* Skip button */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute right-6 top-6 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-[#D1C3B6] transition-colors hover:border-[#FB923C]/60 hover:text-white"
          >
            Skip
          </button>

          <div className="relative flex flex-col items-center text-center">
            {/* Step 1: Written Name */}
            <motion.h1
              layout
              className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl"
            >
              <span className="bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#EA580C] bg-clip-text text-transparent">
                {fullName.slice(0, typedLength)}
              </span>
              {phase === 'typing' && (
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-[0.9em] w-[3px] translate-y-[0.08em] animate-pulse rounded-full bg-[#FB923C]"
                />
              )}
            </motion.h1>

            {/* Step 2: Reveal Profile Photo right after name finishes */}
            <AnimatePresence>
              {phase === 'photo' && (
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.88 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-8 flex flex-col items-center"
                >
                  <div className="relative">
                    <div
                      className="pointer-events-none absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#FB923C]/35 via-[#F97316]/25 to-[#EA580C]/35 blur-lg"
                      aria-hidden="true"
                    />
                    <div className="relative h-44 w-44 overflow-hidden rounded-2xl border border-[#FB923C]/40 bg-[#181310] p-1.5 shadow-2xl sm:h-52 sm:w-52">
                      {personal.avatarUrl ? (
                        <img
                          src={personal.avatarUrl}
                          alt={`Portrait of ${fullName}`}
                          className="h-full w-full rounded-xl object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center rounded-xl font-display text-4xl font-bold text-[#FAF4EE]">
                          {personal.initials}
                        </div>
                      )}
                    </div>
                  </div>

                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.4 }}
                    className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-[#FB923C]"
                  >
                    B.Tech {personal.shortBranch} · {personal.graduationYear}
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
