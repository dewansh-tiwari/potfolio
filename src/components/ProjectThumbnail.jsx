/**
 * Architectural CSS product-preview thumbnails for each project card.
 * If a real screenshot path is set in `project.thumbnailUrl`, it renders that image instead.
 */
export default function ProjectThumbnail({ project }) {
  if (project.thumbnailUrl) {
    return (
      <img
        src={project.thumbnailUrl}
        alt={`${project.title} preview`}
        className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200/80 bg-slate-100 p-4 dark:border-[#293444] dark:bg-[#0B0E17]">
      {/* Subtle top-right category chip inside mockup backdrop */}
      <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-sm transition-transform duration-500 group-hover:-translate-y-0.5 dark:border-[#293444] dark:bg-[#131B26]">
        {/* Window chrome */}
        <div className="flex items-center justify-between border-b border-zinc-100 bg-zinc-50/90 px-3 py-1.5 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          </div>
          <span className="font-mono text-[9px] text-zinc-400 dark:text-zinc-500">
            {project.id}.app
          </span>
          <span className="h-1.5 w-8 rounded-full bg-zinc-200 dark:bg-zinc-800" />
        </div>

        {/* Distinct UI layout per project type */}
        <div className="flex-1 p-3">
          {project.thumbnailType === 'ecommerce' && (
            <div className="flex h-full flex-col gap-2">
              <div className="flex items-center justify-between rounded-md bg-slate-100 px-2 py-1 dark:bg-[#182230]">
                <span className="h-2 w-12 rounded-full bg-gradient-to-r from-[#2DD4BF] to-[#6366F1]" />
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-6 rounded-full bg-slate-300 dark:bg-slate-600" />
                  <span className="h-1.5 w-6 rounded-full bg-slate-300 dark:bg-slate-600" />
                  <span className="h-3 w-3 rounded-full bg-[#2DD4BF]/25 ring-1 ring-[#2DD4BF]/60" />
                </div>
              </div>
              <div className="grid flex-1 grid-cols-3 gap-2">
                {['$49', '$89', '$29'].map((price, idx) => (
                  <div
                    key={price}
                    className="flex flex-col justify-between rounded-lg border border-slate-200/80 bg-slate-50 p-1.5 dark:border-[#293444] dark:bg-[#182230]/80"
                  >
                    <div
                      className={`h-8 rounded-md ${
                        idx === 0
                          ? 'bg-gradient-to-br from-teal-500/30 to-indigo-500/30'
                          : idx === 1
                          ? 'bg-gradient-to-br from-indigo-500/30 to-violet-500/30'
                          : 'bg-gradient-to-br from-sky-500/30 to-teal-500/30'
                      }`}
                    />
                    <div className="mt-1.5 space-y-1">
                      <div className="h-1.5 w-4/5 rounded bg-slate-300 dark:bg-slate-600" />
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[8px] font-bold text-slate-900 dark:text-[#2DD4BF]">
                          {price}
                        </span>
                        <span className="h-2.5 w-4 rounded bg-slate-900 dark:bg-[#2DD4BF]" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.thumbnailType === 'weather' && (
            <div className="flex h-full flex-col justify-between rounded-lg bg-gradient-to-br from-sky-900 via-slate-900 to-indigo-950 p-3 text-white">
              <div className="flex items-center justify-between">
                <span className="h-2.5 w-20 rounded-full bg-white/25" />
                <span className="h-5 w-5 rounded-full bg-amber-300/90 shadow-[0_0_12px_rgba(252,211,77,0.7)]" />
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="font-display text-2xl font-bold leading-none">24°</p>
                  <p className="mt-1 font-mono text-[8px] uppercase tracking-wider text-sky-200/80">
                    Clear Sky
                  </p>
                </div>
                <div className="flex gap-1.5">
                  <div className="rounded bg-white/10 px-2 py-1 text-center">
                    <p className="font-mono text-[7px] text-white/60">HUM</p>
                    <p className="font-mono text-[8px] font-semibold">58%</p>
                  </div>
                  <div className="rounded bg-white/10 px-2 py-1 text-center">
                    <p className="font-mono text-[7px] text-white/60">WIND</p>
                    <p className="font-mono text-[8px] font-semibold">12 km/h</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {project.thumbnailType === 'devtrack' && (
            <div className="grid h-full grid-cols-3 gap-2">
              {['Backlog', 'In Progress', 'Done'].map((col, idx) => (
                <div
                  key={col}
                  className="flex flex-col gap-1.5 rounded bg-zinc-50 p-1.5 dark:bg-zinc-800/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[8px] font-medium uppercase text-zinc-500 dark:text-zinc-400">
                      {col}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        idx === 1
                          ? 'bg-zinc-900'
                          : idx === 2
                          ? 'bg-emerald-500'
                          : 'bg-zinc-300 dark:bg-zinc-600'
                      }`}
                    />
                  </div>
                  <div className="h-5 rounded border border-zinc-200/80 bg-white dark:border-zinc-700 dark:bg-zinc-900" />
                  <div className="h-7 rounded border border-zinc-200/80 bg-white dark:border-zinc-700 dark:bg-zinc-900" />
                  {idx !== 2 && (
                    <div className="h-4 rounded border border-zinc-200/80 bg-white/80 dark:border-zinc-700 dark:bg-zinc-900/70" />
                  )}
                </div>
              ))}
            </div>
          )}

          {project.thumbnailType === 'campussync' && (
            <div className="grid h-full grid-cols-12 gap-2">
              <div className="col-span-4 space-y-1.5 rounded bg-zinc-50 p-2 dark:bg-zinc-800/50">
                <div className="h-2 w-10 rounded bg-zinc-900/70 dark:bg-zinc-200/70" />
                <div className="h-1.5 w-full rounded bg-zinc-200 dark:bg-zinc-700" />
                <div className="h-1.5 w-4/5 rounded bg-zinc-200 dark:bg-zinc-700" />
                <div className="h-1.5 w-full rounded bg-zinc-200 dark:bg-zinc-900/20" />
                <div className="h-1.5 w-3/4 rounded bg-zinc-200 dark:bg-zinc-700" />
              </div>
              <div className="col-span-8 flex flex-col justify-between rounded border border-zinc-100 p-2 dark:border-zinc-800">
                <div className="space-y-1.5">
                  <div className="h-2.5 w-24 rounded bg-zinc-900/80 dark:bg-zinc-200" />
                  <div className="h-1.5 w-full rounded bg-zinc-200 dark:bg-zinc-700" />
                  <div className="h-1.5 w-11/12 rounded bg-zinc-200 dark:bg-zinc-700" />
                  <div className="h-1.5 w-2/3 rounded bg-zinc-200 dark:bg-zinc-700" />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-4 w-4 rounded-full bg-zinc-900/15 dark:bg-zinc-200/25" />
                  <span className="h-4 w-4 rounded-full bg-zinc-900/25" />
                  <span className="ml-auto h-3 w-12 rounded bg-zinc-900/80" />
                </div>
              </div>
            </div>
          )}

          {project.thumbnailType === 'queryguard' && (
            <div className="flex h-full flex-col justify-between">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { k: 'REQ/S', v: '1.0k' },
                  { k: 'P95', v: '14ms' },
                  { k: '429s', v: '0.4%' },
                ].map((m) => (
                  <div
                    key={m.k}
                    className="rounded border border-zinc-200/80 bg-zinc-50 px-2 py-1.5 dark:border-zinc-800 dark:bg-zinc-800/50"
                  >
                    <p className="font-mono text-[7px] text-zinc-400">{m.k}</p>
                    <p className="font-mono text-[10px] font-semibold text-zinc-900 dark:text-white">
                      {m.v}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex h-12 items-end gap-1.5 rounded bg-zinc-50 px-2 py-1.5 dark:bg-zinc-800/40">
                {[38, 62, 48, 84, 72, 95, 58, 66, 80, 52, 70, 44].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}%` }}
                    className={`flex-1 rounded-t-sm ${
                      i === 5
                        ? 'bg-zinc-900 dark:bg-zinc-200'
                        : 'bg-zinc-900/20 dark:bg-zinc-600/70'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          {project.thumbnailType === 'speccheck' && (
            <div className="grid h-full grid-cols-12 gap-2">
              <div className="col-span-7 space-y-1.5 rounded border border-zinc-200/80 p-2 dark:border-zinc-800">
                <div className="h-2 w-20 rounded bg-zinc-900/75 dark:bg-zinc-200" />
                <div className="h-1.5 w-full rounded bg-zinc-200 dark:bg-zinc-700" />
                <div className="h-1.5 w-5/6 rounded bg-emerald-500/35" />
                <div className="h-1.5 w-full rounded bg-zinc-200 dark:bg-zinc-700" />
                <div className="h-1.5 w-2/3 rounded bg-amber-400/40" />
                <div className="h-1.5 w-4/5 rounded bg-zinc-200 dark:bg-zinc-700" />
              </div>
              <div className="col-span-5 flex flex-col items-center justify-center rounded bg-zinc-50 p-2 text-center dark:bg-zinc-800/50">
                <span className="font-mono text-base font-bold text-zinc-900 dark:text-zinc-200">
                  92%
                </span>
                <span className="font-mono text-[7px] uppercase tracking-wider text-zinc-400">
                  Match
                </span>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
                  <div className="h-full w-[92%] rounded-full bg-zinc-900" />
                </div>
              </div>
            </div>
          )}

          {project.thumbnailType === 'gitbrief' && (
            <div className="flex h-full flex-col justify-center space-y-1.5 rounded bg-zinc-950 p-3 font-mono text-[8px] text-zinc-300 dark:bg-[#060A13]">
              <p className="text-zinc-200">$ gitbrief --from v1.4.0</p>
              <p className="text-emerald-400">+ feat(auth): rotate refresh tokens</p>
              <p className="text-sky-300">~ perf(db): index sprint status col</p>
              <p className="text-amber-300">! fix(ui): stabilize modal focus</p>
              <p className="text-zinc-500">Generated CHANGELOG.md (3 groups)</p>
            </div>
          )}

          {project.thumbnailType === 'algolens' && (
            <div className="grid h-full grid-cols-8 gap-1 rounded bg-zinc-50 p-2 dark:bg-zinc-800/50">
              {Array.from({ length: 32 }).map((_, i) => {
                const isWall = [5, 13, 21, 10, 18, 26].includes(i);
                const isPath = [0, 1, 2, 3, 11, 19, 27, 28, 29, 30, 31].includes(i);
                const isVisited = [8, 9, 16, 17, 20, 24, 25].includes(i);
                return (
                  <span
                    key={i}
                    className={`rounded-[2px] ${
                      isWall
                        ? 'bg-zinc-900 dark:bg-zinc-600'
                        : isPath
                        ? 'bg-zinc-900 dark:bg-zinc-200'
                        : isVisited
                        ? 'bg-zinc-200 dark:bg-zinc-900/25'
                        : 'bg-white dark:bg-zinc-900/80'
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
