export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#FB923C]">
        {eyebrow}
      </p>
      <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-[#F1F5F9] sm:text-3xl">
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
