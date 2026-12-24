import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ExternalLink, Eye, ShieldCheck, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Achievements() {
  const [previewItem, setPreviewItem] = useState(null);

  useEffect(() => {
    if (!previewItem) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewItem]);

  return (
    <section
      id="achievements"
      className="border-b border-zinc-200/80 bg-zinc-50/50 py-16 dark:border-zinc-800/80 dark:bg-[#0C0C0F] sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="07"
            eyebrow="Certifications & Achievements"
            title="Credentials, hackathons & recognition."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolioData.achievements.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.04}>
              <article className="flex h-full flex-col rounded-lg border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/75 dark:hover:border-zinc-700">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded bg-zinc-100 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-900 dark:bg-zinc-800 dark:text-zinc-200">
                    <Award className="h-3 w-3" />
                    {item.category}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400">{item.date}</span>
                </div>

                <h3 className="font-display text-base font-bold leading-snug text-zinc-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {item.issuer}
                </p>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {item.description}
                </p>

                <div className="mt-5 flex items-center gap-4 border-t border-zinc-100 pt-3.5 text-xs dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    className="inline-flex items-center gap-1.5 font-medium text-zinc-900 transition-colors hover:text-zinc-800 dark:text-zinc-200 dark:hover:text-zinc-200"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </button>
                  {item.verifyUrl && (
                    <a
                      href={item.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                    >
                      Verify
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Certificate preview modal */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-lg border border-zinc-200 bg-white p-6 shadow-elevated dark:border-zinc-800 dark:bg-[#0D1424] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-zinc-800 dark:text-zinc-200">
                  <ShieldCheck className="h-4 w-4" />
                  Credential Summary
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="Close certificate preview"
                  className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 rounded-md border border-dashed border-zinc-300 bg-zinc-50/70 p-6 text-center dark:border-zinc-700 dark:bg-zinc-900/70">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                  {previewItem.category}
                </p>
                <h4 className="mt-2 font-display text-xl font-bold text-zinc-900 dark:text-white">
                  {previewItem.title}
                </h4>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
                  Awarded to <span className="font-semibold">{portfolioData.personal.fullName}</span>
                </p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {previewItem.issuer} · {previewItem.date}
                </p>
                {previewItem.certificateId && (
                  <p className="mt-4 inline-block rounded bg-white px-2.5 py-1 font-mono text-[11px] text-zinc-600 ring-1 ring-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-700">
                    ID: {previewItem.certificateId}
                  </p>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {previewItem.description}
              </p>

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="rounded-md border border-zinc-200 px-4 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  Close
                </button>
                {previewItem.verifyUrl && (
                  <a
                    href={previewItem.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-zinc-900 px-4 py-2 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
                  >
                    Open Verification Link
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
