import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Lightbulb,
  Target,
  UserCheck,
  X,
} from 'lucide-react';
import ProjectDemoPlayer from './ProjectDemoPlayer';
import ProjectThumbnail from './ProjectThumbnail';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-elevated dark:border-[#293444] dark:bg-[#131B26]"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-sm dark:border-[#293444] dark:bg-[#131B26]/95">
              <div className="flex items-center gap-2.5">
                <span className="rounded-lg bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-900 dark:bg-[#182230] dark:text-[#FB923C]">
                  {project.category}
                </span>
                <span className="font-mono text-xs text-slate-400 dark:text-[#9CA3AF]">
                  {project.year}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-[#293444] dark:bg-[#182230] dark:text-[#9CA3AF] dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {project.demoSteps?.length > 0 ? (
              <ProjectDemoPlayer project={project} autoStart />
            ) : (
              <div className="group">
                <ProjectThumbnail project={project} />
              </div>
            )}

            <div className="space-y-7 p-6 sm:p-8">
              <div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold text-slate-900 dark:text-[#F1F5F9] sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-2 text-base text-slate-600 dark:text-[#9CA3AF]">
                  {project.tagline}
                </p>
                {project.metrics && (
                  <p className="mt-3 inline-block rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    Outcome: {project.metrics}
                  </p>
                )}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-[#293444] dark:bg-[#182230]">
                  <div className="mb-2 flex items-center gap-2 text-slate-900 dark:text-[#F1F5F9]">
                    <Target className="h-4 w-4 text-[#FB923C]" />
                    <h4 className="font-display text-sm font-semibold">Problem Statement</h4>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
                    {project.problem}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-[#293444] dark:bg-[#182230]">
                  <div className="mb-2 flex items-center gap-2 text-slate-900 dark:text-[#F1F5F9]">
                    <Lightbulb className="h-4 w-4 text-[#EA580C]" />
                    <h4 className="font-display text-sm font-semibold">Proposed Solution</h4>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-slate-900 dark:text-[#F1F5F9]">
                  Key Features
                </h4>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {project.features.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FB923C]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-6 border-t border-slate-200 pt-6 dark:border-[#293444] sm:grid-cols-2">
                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <UserCheck className="h-4 w-4 text-[#F97316]" />
                    <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                      Individual Contribution
                    </h4>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
                    {project.contribution}
                  </p>
                </div>
                <div>
                  <h4 className="mb-2 font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                    Challenges &amp; Learning Outcomes
                  </h4>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
                    {project.challenges}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-widest text-slate-500 dark:text-[#9CA3AF]">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-[#293444] dark:bg-[#182230] dark:text-[#F1F5F9]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6 dark:border-[#293444]">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#EA580C] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    <Github className="h-4 w-4" />
                    View Source Code
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 transition-colors hover:border-slate-400 dark:border-[#293444] dark:bg-[#182230] dark:text-[#F1F5F9] dark:hover:border-[#FB923C]/50"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
