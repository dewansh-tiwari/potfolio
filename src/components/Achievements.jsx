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
      className="border-b border-slate-200/80 bg-slate-50 py-16 dark:border-[#293444]/80 dark:bg-[#0B0E17] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
              <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-slate-300 dark:border-[#293444] dark:bg-[#131B26] dark:hover:border-[#8B5CF6]/50">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-900 dark:bg-[#182230] dark:text-[#2DD4BF]">
                    <Award className="h-3 w-3" />
                    {item.category}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400 dark:text-[#9CA3AF]">
                    {item.date}
                  </span>
                </div>

                <h3 className="font-display text-base font-bold leading-snug text-slate-900 dark:text-[#F1F5F9]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-[#9CA3AF]">
                  {item.issuer}
                </p>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
                  {item.description}
                </p>

                <div className="mt-5 flex items-center gap-4 border-t border-slate-100 pt-3.5 text-xs dark:border-[#293444]">
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    className="inline-flex items-center gap-1.5 font-semibold text-slate-900 transition-colors hover:text-[#2DD4BF] dark:text-[#F1F5F9] dark:hover:text-[#2DD4BF]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </button>
                  {item.verifyUrl && (
                    <a
                      href={item.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-slate-500 transition-colors hover:text-slate-900 dark:text-[#9CA3AF] dark:hover:text-white"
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

      <AnimatePresence>
        {previewItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-elevated dark:border-[#293444] dark:bg-[#131B26] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-[#2DD4BF]">
                  <ShieldCheck className="h-4 w-4" />
                  Credential Summary
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="Close certificate preview"
                  className="rounded-xl p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-[#182230] dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-6 text-center dark:border-[#293444] dark:bg-[#182230]">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400 dark:text-[#9CA3AF]">
                  {previewItem.category}
                </p>
                <h4 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-[#F1F5F9]">
                  {previewItem.title}
                </h4>
                <p className="mt-2 text-sm text-slate-600 dark:text-[#9CA3AF]">
                  Awarded to <span className="font-semibold text-slate-900 dark:text-white">{portfolioData.personal.fullName}</span>
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-[#9CA3AF]">
                  {previewItem.issuer} · {previewItem.date}
                </p>
                {previewItem.certificateId && (
                  <p className="mt-4 inline-block rounded-lg bg-white px-2.5 py-1 font-mono text-[11px] text-slate-600 ring-1 ring-slate-200 dark:bg-[#131B26] dark:text-[#2DD4BF] dark:ring-[#293444]">
                    ID: {previewItem.certificateId}
                  </p>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
                {previewItem.description}
              </p>

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-[#293444] dark:text-[#9CA3AF] dark:hover:bg-[#182230]"
                >
                  Close
                </button>
                {previewItem.verifyUrl && (
                  <a
                    href={previewItem.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2DD4BF] to-[#6366F1] px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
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
