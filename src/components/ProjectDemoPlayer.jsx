import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Play,
  RotateCcw,
  Square,
} from 'lucide-react';

const STEP_DURATION_MS = 3800;

export default function ProjectDemoPlayer({ project, autoStart = true }) {
  const steps = project?.demoSteps || [];
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoStart && steps.length > 0);
  const [isStopped, setIsStopped] = useState(false);

  // Reset state when switching projects
  useEffect(() => {
    setStepIndex(0);
    setIsPlaying(autoStart && (project?.demoSteps?.length || 0) > 0);
    setIsStopped(false);
  }, [project?.id, autoStart, project?.demoSteps?.length]);

  // Auto-advance through steps while playing
  useEffect(() => {
    if (!isPlaying || steps.length === 0) return;

    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev + 1 >= steps.length) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, STEP_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [isPlaying, steps.length]);

  if (steps.length === 0) return null;

  const currentStep = steps[stepIndex];
  const isFinished = !isPlaying && !isStopped && stepIndex === steps.length - 1;

  const handleStop = () => {
    setIsPlaying(false);
    setIsStopped(true);
  };

  const handleStartOrResume = () => {
    if (isFinished) {
      setStepIndex(0);
    }
    setIsStopped(false);
    setIsPlaying(true);
  };

  const handleReplay = () => {
    setStepIndex(0);
    setIsStopped(false);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setIsStopped(true);
    setStepIndex((prev) => (prev - 1 + steps.length) % steps.length);
  };

  const handleNext = () => {
    setIsPlaying(false);
    setIsStopped(true);
    setStepIndex((prev) => (prev + 1) % steps.length);
  };

  return (
    <div className="overflow-hidden border-b border-slate-200 bg-slate-950 dark:border-[#293444]">
      {/* Demo stage */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
        <img
          src={project.thumbnailUrl}
          alt={`${project.title} interactive walkthrough`}
          className="h-full w-full object-cover transition-transform duration-700"
        />

        {/* Soft dimming overlay when demo is active */}
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
            isStopped ? 'bg-slate-950/30 opacity-60' : 'bg-slate-950/35 opacity-100'
          }`}
        />

        {/* Highlight spotlight box for current step */}
        <AnimatePresence mode="wait">
          {!isStopped && currentStep?.highlight && (
            <motion.div
              key={`spot-${stepIndex}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              style={{
                top: `${currentStep.highlight.top}%`,
                left: `${currentStep.highlight.left}%`,
                width: `${currentStep.highlight.width}%`,
                height: `${currentStep.highlight.height}%`,
              }}
              className="pointer-events-none absolute rounded-xl border-2 border-[#FB923C] shadow-[0_0_0_9999px_rgba(2,6,23,0.45),0_0_24px_rgba(251,146,60,0.65)]"
            >
              <span className="absolute -top-3 left-2 inline-flex items-center gap-1 rounded-full bg-[#FB923C] px-2 py-0.5 font-mono text-[10px] font-bold text-slate-950 shadow">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-slate-950" />
                Step {stepIndex + 1}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Top status badge */}
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md ${
              isPlaying
                ? 'border border-[#FB923C]/50 bg-slate-950/80 text-[#FB923C]'
                : isStopped
                ? 'border border-amber-400/50 bg-slate-950/80 text-amber-300'
                : 'border border-emerald-400/50 bg-slate-950/80 text-emerald-300'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isPlaying
                  ? 'animate-pulse bg-[#FB923C]'
                  : isStopped
                  ? 'bg-amber-300'
                  : 'bg-emerald-300'
              }`}
            />
            {isPlaying ? 'Live Demo Running' : isStopped ? 'Demo Stopped' : 'Demo Complete'}
          </span>
        </div>

        {/* Floating quick stop/start control in top-right */}
        <div className="absolute right-3 top-3 flex items-center gap-2">
          {isPlaying ? (
            <button
              type="button"
              onClick={handleStop}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/60 bg-rose-500/90 px-3 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-md transition-colors hover:bg-rose-600"
            >
              <Square className="h-3 w-3 fill-current" />
              Stop Demo
            </button>
          ) : (
            <button
              type="button"
              onClick={handleStartOrResume}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#FB923C] to-[#F97316] px-3 py-1.5 text-xs font-semibold text-white shadow-lg transition-opacity hover:opacity-90"
            >
              <Play className="h-3 w-3 fill-current" />
              {isFinished ? 'Replay Demo' : 'Start Demo'}
            </button>
          )}
        </div>
      </div>

      {/* Step instruction bar & controls */}
      <div className="bg-[#0B0E17] px-5 py-4 text-[#F1F5F9] sm:px-6">
        {/* Progress bar */}
        <div className="mb-3 flex gap-1.5">
          {steps.map((step, idx) => (
            <button
              key={step.title}
              type="button"
              onClick={() => {
                setStepIndex(idx);
                setIsStopped(false);
                setIsPlaying(false);
              }}
              aria-label={`Go to step ${idx + 1}: ${step.title}`}
              className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-[#1E293B]"
            >
              {idx < stepIndex && (
                <span className="absolute inset-0 bg-[#FB923C]" />
              )}
              {idx === stepIndex && isPlaying && (
                <motion.span
                  key={`progress-${stepIndex}-${isPlaying}`}
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: STEP_DURATION_MS / 1000, ease: 'linear' }}
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#FB923C] to-[#F97316]"
                />
              )}
              {idx === stepIndex && !isPlaying && (
                <span className="absolute inset-0 bg-[#FB923C]/70" />
              )}
            </button>
          ))}
        </div>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#FB923C]">
              How to Use · Step {stepIndex + 1} of {steps.length}
            </p>
            <h4 className="mt-0.5 font-display text-sm font-bold text-white sm:text-base">
              {currentStep.title}
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF] sm:text-sm">
              {currentStep.description}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous step"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#293444] bg-[#131B26] text-[#CBD5E1] transition-colors hover:border-[#FB923C]/50 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next step"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#293444] bg-[#131B26] text-[#CBD5E1] transition-colors hover:border-[#FB923C]/50 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            {isPlaying ? (
              <button
                type="button"
                onClick={handleStop}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/15 px-3 py-1.5 text-xs font-semibold text-rose-300 transition-colors hover:bg-rose-500/25"
              >
                <Square className="h-3 w-3 fill-current" />
                Stop Demo
              </button>
            ) : (
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#FB923C]/40 bg-[#FB923C]/10 px-3 py-1.5 text-xs font-semibold text-[#FB923C] transition-colors hover:bg-[#FB923C]/20"
              >
                <RotateCcw className="h-3 w-3" />
                {isStopped ? 'Resume / Replay' : 'Replay'}
              </button>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#182230] px-3 py-1.5 text-xs font-medium text-[#F1F5F9] transition-colors hover:bg-[#223044]"
              >
                <ExternalLink className="h-3 w-3" />
                Open Live App
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
