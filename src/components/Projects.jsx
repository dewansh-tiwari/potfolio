import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Play } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import ProjectModal from './ProjectModal';
import ProjectThumbnail from './ProjectThumbnail';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const categories = useMemo(() => {
    const unique = new Set(portfolioData.projects.map((p) => p.category));
    return ['All', ...unique];
  }, []);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return portfolioData.projects;
    return portfolioData.projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="projects"
      className="border-b border-slate-200/80 bg-white py-16 dark:border-[#293444]/80 dark:bg-[#0B0E17] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="Selected Work"
              title="Projects & case studies."
              description="Click any project to read its problem statement, architecture choices, individual contribution, and lessons learned."
            />
          </Reveal>

          {portfolioData.projects.length > 0 && (
            <Reveal delay={0.05} className="mb-10 flex flex-wrap gap-2">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#2DD4BF] to-[#6366F1] text-white shadow-sm'
                        : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-[#293444] dark:bg-[#131B26] dark:text-[#9CA3AF] dark:hover:border-[#2DD4BF]/40 dark:hover:text-[#F1F5F9]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </Reveal>
          )}
        </div>

        {filtered.length === 0 ? (
          <Reveal>
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-14 text-center dark:border-[#293444] dark:bg-[#131B26]/60">
              <p className="font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
                No projects listed yet
              </p>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-[#9CA3AF]">
                New projects will be added here soon.
              </p>
            </div>
          </Reveal>
        ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.04}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-subtle transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-elevated dark:border-[#293444] dark:bg-[#131B26] dark:hover:border-[#2DD4BF]/45">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2DD4BF]"
                  >
                    <ProjectThumbnail project={project} />
                  </button>

                  {/* Hover quick-visit overlay */}
                  <div className="pointer-events-none absolute inset-0 flex flex-wrap items-center justify-center gap-2.5 bg-slate-950/65 p-3 opacity-0 backdrop-blur-[2px] transition-all duration-300 group-hover:pointer-events-auto group-hover:opacity-100">
                    {project.demoSteps?.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex translate-y-2 items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-slate-950 shadow-lg transition-all duration-300 hover:bg-slate-100 group-hover:translate-y-0"
                      >
                        <Play className="h-3.5 w-3.5 fill-current text-[#0F766E]" />
                        Watch Demo
                      </button>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex translate-y-2 items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2DD4BF] to-[#6366F1] px-3.5 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:opacity-90 group-hover:translate-y-0"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex translate-y-2 items-center gap-1.5 rounded-xl border border-white/25 bg-[#131B26]/90 px-3.5 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:border-[#2DD4BF]/60 hover:bg-[#182230] group-hover:translate-y-0"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-[#2DD4BF]">
                      {project.category}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400 dark:text-[#9CA3AF]">
                      {project.year}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="text-left focus:outline-none"
                  >
                    <h3 className="font-display text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#2DD4BF] dark:text-[#F1F5F9] dark:group-hover:text-[#2DD4BF]">
                      {project.title}
                    </h3>
                  </button>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
                    {project.tagline}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-[#293444] dark:bg-[#182230] dark:text-[#9CA3AF]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-500 dark:border-[#293444] dark:bg-[#182230] dark:text-[#9CA3AF]">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 text-xs dark:border-[#293444]">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1 font-semibold text-slate-900 transition-colors hover:text-[#2DD4BF] dark:text-[#F1F5F9] dark:hover:text-[#2DD4BF]"
                    >
                      Read Case Study
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-[#9CA3AF] dark:hover:bg-[#182230] dark:hover:text-white"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live demo`}
                          className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-[#9CA3AF] dark:hover:bg-[#182230] dark:hover:text-white"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        )}
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
