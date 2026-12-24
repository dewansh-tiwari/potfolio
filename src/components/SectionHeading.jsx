export default function SectionHeading({ index, eyebrow, title, description }) {
  return (
    <div className="mb-10 max-w-2xl">
      <div className="mb-3 flex items-center gap-2.5">
        {index && (
          <span className="font-mono text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            {index}
          </span>
        )}
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-zinc-600 dark:text-zinc-300">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
