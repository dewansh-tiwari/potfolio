import { motion } from 'framer-motion';
import { getBrandLogo } from './SkillBrandLogo';

export default function SkillCard({
  skill,
  fallbackIcon: FallbackIcon,
  isSelected,
  onSelect,
  index,
  prefersReduced,
}) {
  const brandLogo = getBrandLogo(skill.name);

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(skill.name)}
      aria-pressed={isSelected}
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.28,
        delay: prefersReduced ? 0 : index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={prefersReduced ? undefined : { y: -3 }}
      className={`group flex h-full w-full flex-col rounded-2xl border p-4 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] dark:focus-visible:ring-[#FB923C] ${
        isSelected
          ? 'border-[#C2410C] bg-[#FFF8F3] shadow-[0_8px_24px_-12px_rgba(194,65,12,0.35)] dark:border-[#FB923C] dark:bg-[#231B16] dark:shadow-[0_10px_28px_-14px_rgba(251,146,60,0.3)]'
          : 'border-[#E7DCD1] bg-white/90 hover:border-[#C2410C]/45 hover:bg-[#FFFBF7] dark:border-[#2D241E] dark:bg-[#181310] dark:hover:border-[#FB923C]/50 dark:hover:bg-[#1F1814]'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
            isSelected
              ? 'border-[#C2410C]/30 bg-white dark:border-[#FB923C]/35 dark:bg-[#13100E]'
              : 'border-[#EFE5DA] bg-[#FAF7F2] dark:border-[#2D241E] dark:bg-[#13100E]'
          }`}
        >
          {brandLogo ? (
            <span className="scale-110 transition-transform duration-300 group-hover:-rotate-3">
              {brandLogo}
            </span>
          ) : (
            <FallbackIcon className="h-4 w-4 text-[#C2410C] dark:text-[#FB923C]" />
          )}
        </span>

        {isSelected && (
          <span className="rounded-full border border-[#C2410C]/30 bg-[#C2410C]/10 px-2 py-0.5 font-mono text-[10px] font-medium text-[#9A3412] dark:border-[#FB923C]/30 dark:bg-[#FB923C]/10 dark:text-[#FDBA74]">
            Selected
          </span>
        )}
      </div>

      <h4 className="mt-3.5 font-display text-sm font-bold leading-snug text-[#1F1612] dark:text-[#FAF4EE]">
        {skill.name}
      </h4>

      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#6E5E52] dark:text-[#B8A99A]">
        {skill.summary}
      </p>
    </motion.button>
  );
}
