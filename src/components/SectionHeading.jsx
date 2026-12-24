export default function SectionHeading({ index, eyebrow, title, description }) {
  return (
    <div className="mb-10 max-w-2xl">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1 dark:border-[#293444] dark:bg-[#131B26]">
        {index && (
          <span className="font-mono text-[11px] font-semibold text-[#2DD4BF]">
            {index}
          </span>
        )}
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-600 dark:text-[#9CA3AF]">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 dark:text-[#F1F5F9] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
