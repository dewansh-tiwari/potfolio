import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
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
      className="border-b border-zinc-200/80 bg-zinc-50/50 py-16 dark:border-zinc-800/80 dark:bg-[#0C0C0F] sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              index="03"
              eyebrow="Featured Projects"
              title="Selected engineering work."
              description="Click any project to read its full case study—including the problem statement, architecture choices, individual contribution, and lessons learned."
            />
          </Reveal>

          {/* Category filters */}
          <Reveal delay={0.05} className="mb-12 flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                      : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </Reveal>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.04}>
              <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-subtle transition-all hover:border-zinc-300 hover:shadow-elevated dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:border-zinc-700">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-zinc-900"
                >
                  <ProjectThumbnail project={project} />
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium text-zinc-800 dark:text-zinc-200">
                      {project.category}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-400">{project.year}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="text-left focus:outline-none"
                  >
                    <h3 className="font-display text-lg font-bold leading-snug text-zinc-900 transition-colors group-hover:text-zinc-800 dark:text-white dark:group-hover:text-zinc-200">
                      {project.title}
                    </h3>
                  </button>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.tagline}
                  </p>

                  {/* Tech stack preview */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Card footer actions */}
                  <div className="mt-auto flex items-center justify-between border-t border-zinc-100 pt-4 text-xs dark:border-zinc-800">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1 font-medium text-zinc-900 transition-colors hover:text-zinc-800 dark:text-zinc-200 dark:hover:text-zinc-200"
                    >
                      Read Case Study
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="rounded p-1.5 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live demo`}
                          className="rounded p-1.5 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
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
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
