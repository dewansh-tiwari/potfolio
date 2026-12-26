import { AnimatePresence, motion } from 'framer-motion';
import { getBrandLogo } from './SkillBrandLogo';

export default function FeaturedSkillPanel({
  skill,
  categoryTitle,
  fallbackIcon: FallbackIcon,
  prefersReduced,
}) {
  if (!skill) return null;

  const brandLogo = getBrandLogo(skill.name);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#E2D3C5] bg-gradient-to-br from-[#FFF9F4] via-[#FFF4EA] to-[#FDEBD9] p-5 shadow-[0_12px_32px_-16px_rgba(31,22,18,0.16)] dark:border-[#3A2E26] dark:bg-gradient-to-br dark:from-[#211A15] dark:via-[#1B1511] dark:to-[#16110E] sm:p-6">
      {/* Subtle architectural corner accent */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#EA580C]/10 blur-2xl dark:bg-[#FB923C]/10"
        aria-hidden="true"
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={skill.name}
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? false : { opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col gap-5 sm:flex-row sm:items-start"
        >
          {/* Large Official Technology Logo */}
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#E2D3C5] bg-white shadow-sm dark:border-[#3A2E26] dark:bg-[#13100E] sm:h-[72px] sm:w-[72px]">
            {brandLogo ? (
              <span className="scale-[1.75]">{brandLogo}</span>
            ) : (
              <FallbackIcon className="h-7 w-7 text-[#C2410C] dark:text-[#FB923C]" />
            )}
          </div>

          {/* Skill Details */}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-[#FB923C]">
                Featured Skill
              </span>
              <span className="text-[#D4C3B4] dark:text-[#4A3B31]">·</span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#6E5E52] dark:text-[#B8A99A]">
                {categoryTitle}
              </span>
              {skill.focus && (
                <span className="ml-auto rounded-full border border-[#C2410C]/25 bg-white/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#9A3412] dark:border-[#FB923C]/30 dark:bg-[#13100E]/80 dark:text-[#FDBA74]">
                  {skill.focus}
                </span>
              )}
            </div>

            <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#1F1612] dark:text-[#FAF4EE] sm:text-2xl">
              {skill.name}
            </h3>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4E4036] dark:text-[#D1C3B6]">
              {skill.useCase}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
