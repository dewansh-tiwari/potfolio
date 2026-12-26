import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CornerDownLeft } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const CODE_SNIPPET = `const portfolio = {
  owner: "Dewansh Tiwari",
  role: "B.Tech CSE (AIML)",
  status: "ready"
};

portfolio.open();`;

const TERMINAL_MESSAGES = [
  { text: 'LOADING!', color: 'text-[#FB923C]', delay: 520 },
  { text: 'SETTING THINGS UP', color: 'text-[#D1C3B6]', delay: 620 },
  { text: 'ALMOST THERE', color: 'text-[#FDBA74]', delay: 620 },
  { text: 'READY !', color: 'text-emerald-400', delay: 680 },
  {
    text: "WELCOME TO DEWANSH'S PORTFOLIO .",
    color: 'text-[#FAF4EE] font-semibold',
    delay: 950,
  },
];

const TYPE_SPEED_MS = 28;

export default function IntroSplash({ onComplete }) {
  const { personal } = portfolioData;
  const prefersReduced = useReducedMotion();

  const [visible, setVisible] = useState(!prefersReduced);
  const [phase, setPhase] = useState('typing'); // 'typing' | 'waiting' | 'running' | 'done'
  const [typedChars, setTypedChars] = useState(0);
  const [messageCount, setMessageCount] = useState(0);
  const finishedRef = useRef(false);

  const dismiss = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setPhase('done');
    setVisible(false);
    document.body.style.overflow = '';
    onComplete?.();
  }, [onComplete]);

  // Lock page scroll while loader is visible
  useEffect(() => {
    if (prefersReduced) {
      dismiss();
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [prefersReduced, dismiss]);

  // Phase 1: Type the short code snippet inside the laptop screen
  useEffect(() => {
    if (prefersReduced || phase !== 'typing') return;

    if (typedChars < CODE_SNIPPET.length) {
      const ch = CODE_SNIPPET[typedChars];
      const delay = ch === '\n' ? 110 : TYPE_SPEED_MS;
      const timer = window.setTimeout(() => {
        setTypedChars((prev) => prev + 1);
      }, delay);
      return () => window.clearTimeout(timer);
    }

    const pauseTimer = window.setTimeout(() => {
      setPhase('waiting');
    }, 240);
    return () => window.clearTimeout(pauseTimer);
  }, [typedChars, phase, prefersReduced]);

  const triggerRun = useCallback(() => {
    if (phase === 'waiting') {
      setPhase('running');
      setMessageCount(1);
    }
  }, [phase]);

  // Phase 2: Listen for Enter key when waiting for user input
  useEffect(() => {
    if (phase !== 'waiting') return;
    const onKeyDown = (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        triggerRun();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, triggerRun]);

  // Phase 3: Sequentially print terminal boot messages after Enter
  useEffect(() => {
    if (phase !== 'running') return;

    if (messageCount < TERMINAL_MESSAGES.length) {
      const currentDelay = TERMINAL_MESSAGES[messageCount - 1]?.delay || 600;
      const timer = window.setTimeout(() => {
        setMessageCount((prev) => prev + 1);
      }, currentDelay);
      return () => window.clearTimeout(timer);
    }

    // Pause briefly on the final welcome message, then reveal the portfolio
    const exitTimer = window.setTimeout(() => {
      dismiss();
    }, TERMINAL_MESSAGES[TERMINAL_MESSAGES.length - 1].delay);

    return () => window.clearTimeout(exitTimer);
  }, [phase, messageCount, dismiss]);

  if (prefersReduced) return null;

  const progressPct =
    phase === 'typing'
      ? Math.round((typedChars / CODE_SNIPPET.length) * 35)
      : phase === 'waiting'
      ? 38
      : Math.round(
          38 + (messageCount / TERMINAL_MESSAGES.length) * 62
        );

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label={`Loading ${personal.fullName}'s portfolio`}
          initial={{ opacity: 1, y: 0 }}
          exit={{ y: '-100%', opacity: 0.98 }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0E0C0B] px-4 py-8 text-[#FAF4EE] sm:px-8"
        >
          {/* Subtle architectural dot grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]"
            style={{
              backgroundImage:
                'radial-gradient(rgba(251, 146, 60, 0.25) 1px, transparent 1px)',
              backgroundSize: '26px 26px',
            }}
            aria-hidden="true"
          />

          {/* Warm ambient screen glow behind laptop */}
          <div
            className="pointer-events-none absolute h-[380px] w-[560px] rounded-full bg-[#EA580C]/14 blur-[120px]"
            aria-hidden="true"
          />

          {/* Top-right Skip button */}
          <button
            type="button"
            onClick={dismiss}
            className="absolute right-5 top-5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-[#D1C3B6] transition-colors hover:border-[#FB923C]/60 hover:text-white sm:right-8 sm:top-7"
          >
            Skip
          </button>

          {/* Realistic Laptop Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-2xl"
          >
            {/* Laptop Lid / Screen Bezel */}
            <div className="relative rounded-t-2xl border border-[#3A2E26] bg-[#1A1512] p-2.5 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.9)] sm:rounded-t-3xl sm:p-3.5">
              {/* Webcam dot */}
              <div className="mb-2 flex justify-center">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3A2E26] ring-1 ring-white/10" />
              </div>

              {/* Inner Display / Terminal Screen */}
              <div className="overflow-hidden rounded-xl border border-[#2D241E] bg-[#110E0C]">
                {/* Editor / Terminal Window Chrome */}
                <div className="flex items-center justify-between border-b border-[#241D18] bg-[#181310] px-4 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/85" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/85" />
                  </div>
                  <span className="font-mono text-[10px] text-[#B8A99A] sm:text-[11px]">
                    dewansh@portfolio:~
                  </span>
                  <span className="font-mono text-[10px] text-[#FB923C]">
                    {progressPct}%
                  </span>
                </div>

                {/* Screen Content */}
                <div className="min-h-[250px] p-4 font-mono text-xs leading-relaxed sm:min-h-[280px] sm:p-6 sm:text-sm">
                  {/* Command prompt + auto-typed short code */}
                  <div className="flex items-center gap-2 text-[11px] text-[#9A8B7C]">
                    <span className="text-[#FB923C]">$</span>
                    <span>cat portfolio.js</span>
                  </div>

                  <pre className="mt-2.5 whitespace-pre-wrap break-words text-[#F3EAE2]">
                    <code>{CODE_SNIPPET.slice(0, typedChars)}</code>
                    {phase === 'typing' && (
                      <span
                        aria-hidden="true"
                        className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.15em] animate-pulse bg-[#FB923C]"
                      />
                    )}
                  </pre>

                  {/* Phase 2: Press Enter prompt */}
                  <AnimatePresence>
                    {phase === 'waiting' && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#241D18] pt-4"
                      >
                        <span className="text-[#FB923C]">&gt;</span>
                        <span className="text-[#D1C3B6]">
                          Press{' '}
                          <kbd className="rounded border border-[#FB923C]/50 bg-[#FB923C]/10 px-1.5 py-0.5 text-[11px] font-semibold text-[#FB923C]">
                            Enter
                          </kbd>{' '}
                          to launch
                        </span>
                        <button
                          type="button"
                          onClick={triggerRun}
                          className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#FB923C] to-[#EA580C] px-3.5 py-1.5 font-sans text-xs font-semibold text-white shadow-md transition-transform hover:scale-[1.03] active:scale-[0.98]"
                        >
                          Press Enter
                          <CornerDownLeft className="h-3.5 w-3.5" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Phase 3: Sequential terminal boot messages */}
                  {phase === 'running' && (
                    <div className="mt-5 space-y-1.5 border-t border-[#241D18] pt-4">
                      {TERMINAL_MESSAGES.slice(0, messageCount).map((msg, idx) => (
                        <motion.p
                          key={msg.text}
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.25 }}
                          className={`flex items-center gap-2 tracking-wide ${msg.color}`}
                        >
                          <span className="text-[#FB923C]">&gt;</span>
                          <span>{msg.text}</span>
                          {idx === messageCount - 1 &&
                            messageCount < TERMINAL_MESSAGES.length && (
                              <span
                                aria-hidden="true"
                                className="ml-0.5 inline-block h-[1em] w-[2px] animate-pulse bg-[#FB923C]"
                              />
                            )}
                        </motion.p>
                      ))}
                    </div>
                  )}
                </div>

                {/* Hairline bottom progress bar inside screen */}
                <div className="h-[2px] w-full bg-[#1F1814]">
                  <div
                    style={{ width: `${progressPct}%` }}
                    className="h-full bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#EA580C] transition-[width] duration-300"
                  />
                </div>
              </div>
            </div>

            {/* Laptop Aluminum Base / Hinge */}
            <div className="relative mx-auto h-3.5 w-[108%] -translate-x-[3.7%] rounded-b-xl border border-t-0 border-[#3F332A] bg-gradient-to-b from-[#3A3029] via-[#261F1B] to-[#1A1512] shadow-[0_18px_40px_-10px_rgba(0,0,0,0.85)] sm:h-4">
              <div className="mx-auto h-1.5 w-24 rounded-b-md bg-[#110E0C]/80" />
            </div>

            {/* Subtle helper hint below laptop */}
            <p className="mt-5 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-[#8E7F70]">
              {phase === 'typing'
                ? 'Writing startup script...'
                : phase === 'waiting'
                ? 'Hit Enter on your keyboard or click the button'
                : 'Booting portfolio...'}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
