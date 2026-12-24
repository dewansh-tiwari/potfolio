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
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-zinc-200 bg-white shadow-elevated dark:border-zinc-800 dark:bg-[#0D1424]"
          >
            {/* Sticky modal header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-zinc-200 bg-white/95 px-6 py-4 backdrop-blur-sm dark:border-zinc-800 dark:bg-[#0D1424]/95">
              <div className="flex items-center gap-2.5">
                <span className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-900 dark:bg-zinc-800 dark:text-zinc-200">
                  {project.category}
                </span>
                <span className="font-mono text-xs text-zinc-400">{project.year}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Visual preview */}
            <div className="group">
              <ProjectThumbnail project={project} />
            </div>

            {/* Body */}
            <div className="space-y-7 p-6 sm:p-8">
              <div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">
                  {project.tagline}
                </p>
                {project.metrics && (
                  <p className="mt-3 inline-block rounded border border-emerald-200/80 bg-emerald-50 px-2.5 py-1 font-mono text-xs font-medium text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300">
                    Outcome: {project.metrics}
                  </p>
                )}
              </div>

              {/* Problem & Solution */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/70">
                  <div className="mb-2 flex items-center gap-2 text-zinc-900 dark:text-white">
                    <Target className="h-4 w-4 text-zinc-900 dark:text-zinc-200" />
                    <h4 className="font-display text-sm font-semibold">Problem Statement</h4>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.problem}
                  </p>
                </div>

                <div className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/70">
                  <div className="mb-2 flex items-center gap-2 text-zinc-900 dark:text-white">
                    <Lightbulb className="h-4 w-4 text-zinc-900 dark:text-zinc-200" />
                    <h4 className="font-display text-sm font-semibold">Proposed Solution</h4>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Key features */}
              <div>
                <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-zinc-900 dark:text-white">
                  Key Features
                </h4>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {project.features.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-zinc-900 dark:text-zinc-200" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contribution & Challenges */}
              <div className="grid gap-6 border-t border-zinc-200 pt-6 dark:border-zinc-800 sm:grid-cols-2">
                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <UserCheck className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                    <h4 className="font-display text-sm font-semibold text-zinc-900 dark:text-white">
                      Individual Contribution
                    </h4>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.contribution}
                  </p>
                </div>
                <div>
                  <h4 className="mb-2 font-display text-sm font-semibold text-zinc-900 dark:text-white">
                    Challenges &amp; Learning Outcomes
                  </h4>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.challenges}
                  </p>
                </div>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex flex-wrap items-center gap-3 border-t border-zinc-200 pt-6 dark:border-zinc-800">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
                >
                  <Github className="h-4 w-4" />
                  View Source Code
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-500"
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
