import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Cpu,
  ExternalLink,
  Github,
  GraduationCap,
  Layers,
  Play,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import ProjectModal from './ProjectModal';
import ProjectThumbnail from './ProjectThumbnail';
import Reveal from './Reveal';

export default function BentoHighlights() {
  const [activeProject, setActiveProject] = useState(null);
  const { projects, skills, experience, education, achievements } = portfolioData;

  const featuredProject = projects[0];
  const engineeringProjects = projects.slice(2, 4); // QueryGuard (Systems) & SpecCheck (AI / ML)
  const capabilityGroups = skills.slice(0, 4);

  return (
    <section
      aria-label="Portfolio highlights bento grid"
      className="border-b border-slate-200/80 bg-slate-50 pb-16 pt-4 dark:border-[#293444]/80 dark:bg-[#0B0E17] sm:pb-20 sm:pt-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Column 1: Featured Work */}
          {featuredProject && (
            <Reveal className="lg:col-span-5">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-subtle transition-all hover:-translate-y-0.5 hover:border-slate-300 dark:border-[#293444] dark:bg-[#131B26] dark:hover:border-[#2DD4BF]/40">
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5 dark:border-[#293444]">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2DD4BF]">
                    <Layers className="h-3.5 w-3.5" />
                    Featured Work
                  </span>
                  <span className="font-mono text-[11px] text-slate-400 dark:text-[#9CA3AF]">
                    {featuredProject.year}
                  </span>
                </div>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setActiveProject(featuredProject)}
                    className="block w-full text-left focus:outline-none"
                  >
                    <ProjectThumbnail project={featuredProject} />
                  </button>

                  {/* Hover quick-visit overlay */}
                  <div className="pointer-events-none absolute inset-0 flex flex-wrap items-center justify-center gap-2.5 bg-slate-950/65 p-3 opacity-0 backdrop-blur-[2px] transition-all duration-300 group-hover:pointer-events-auto group-hover:opacity-100">
                    {featuredProject.demoSteps?.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setActiveProject(featuredProject)}
                        className="inline-flex translate-y-2 items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-slate-950 shadow-lg transition-all duration-300 hover:bg-slate-100 group-hover:translate-y-0"
                      >
                        <Play className="h-3.5 w-3.5 fill-current text-[#0F766E]" />
                        Watch Demo
                      </button>
                    )}
                    {featuredProject.liveUrl && (
                      <a
                        href={featuredProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex translate-y-2 items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2DD4BF] to-[#6366F1] px-3.5 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:opacity-90 group-hover:translate-y-0"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    )}
                    {featuredProject.githubUrl && (
                      <a
                        href={featuredProject.githubUrl}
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
                  <h3 className="font-display text-lg font-bold text-slate-950 dark:text-[#F1F5F9]">
                    {featuredProject.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
                    {featuredProject.tagline}
                  </p>

                  {featuredProject.metrics && (
                    <p className="mt-3 inline-flex w-fit items-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                      Outcome: {featuredProject.metrics}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {featuredProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-[#293444] dark:bg-[#182230] dark:text-[#9CA3AF]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 text-xs dark:border-[#293444]">
                    <button
                      type="button"
                      onClick={() => setActiveProject(featuredProject)}
                      className="inline-flex items-center gap-1 font-semibold text-slate-900 transition-colors hover:text-[#2DD4BF] dark:text-[#F1F5F9] dark:hover:text-[#2DD4BF]"
                    >
                      Read Case Study
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <div className="flex items-center gap-2">
                      {featuredProject.githubUrl && (
                        <a
                          href={featuredProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${featuredProject.title} GitHub`}
                          className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-[#9CA3AF] dark:hover:bg-[#182230] dark:hover:text-white"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      {featuredProject.liveUrl && (
                        <a
                          href={featuredProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${featuredProject.title} Live Demo`}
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
          )}

          {/* Column 2: Engineering & AI */}
          {engineeringProjects.length > 0 && (
          <Reveal delay={0.05} className="lg:col-span-4">
            <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-subtle dark:border-[#293444] dark:bg-[#131B26]">
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8B5CF6]">
                  <Cpu className="h-3.5 w-3.5" />
                  Engineering &amp; AI
                </span>
                <a
                  href="#projects"
                  className="font-mono text-[11px] text-slate-500 hover:text-slate-900 dark:text-[#9CA3AF] dark:hover:text-[#F1F5F9]"
                >
                  All projects ↗
                </a>
              </div>

              <div className="flex flex-1 flex-col gap-4">
                {engineeringProjects.map((proj) => (
                  <article
                    key={proj.id}
                    className="group flex flex-1 flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-slate-50/70 transition-colors hover:border-slate-300 dark:border-[#293444] dark:bg-[#182230]/80 dark:hover:border-[#6366F1]/50"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProject(proj)}
                      className="block w-full text-left focus:outline-none"
                    >
                      <ProjectThumbnail project={proj} />
                    </button>
                    <div className="flex flex-1 flex-col p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-sm font-bold text-slate-900 dark:text-[#F1F5F9]">
                          {proj.title}
                        </h3>
                        <span className="font-mono text-[10px] text-[#2DD4BF]">
                          {proj.category}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
                        {proj.tagline}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1">
                        {proj.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-600 ring-1 ring-slate-200 dark:bg-[#131B26] dark:text-[#9CA3AF] dark:ring-[#293444]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
          )}

          {/* Column 3: Developer Overview (2 stacked cards) */}
          <Reveal
            delay={0.1}
            className={
              featuredProject || engineeringProjects.length > 0
                ? 'flex flex-col gap-5 lg:col-span-3'
                : 'grid gap-5 md:grid-cols-2 lg:col-span-12'
            }
          >
            {/* Card 3A: Core Capabilities */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-subtle dark:border-[#293444] dark:bg-[#131B26]">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2DD4BF]">
                Core Capabilities
              </h3>
              <div className="mt-4 space-y-3.5">
                {capabilityGroups.map((group) => (
                  <div key={group.category}>
                    <p className="text-xs font-semibold text-slate-800 dark:text-[#F1F5F9]">
                      {group.category}
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {group.items.slice(0, 4).map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] text-slate-600 dark:border-[#293444] dark:bg-[#182230] dark:text-[#9CA3AF]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 3B: Experience & Education Snapshot */}
            <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-5 shadow-subtle dark:border-[#293444] dark:bg-[#131B26]">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8B5CF6]">
                Experience Snapshot
              </h3>
              <ul className="mt-4 space-y-3.5 text-xs">
                {experience.map((exp) => (
                  <li key={`${exp.company}-${exp.role}`} className="flex items-start gap-2.5">
                    <Briefcase className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2DD4BF]" />
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-[#F1F5F9]">
                        {exp.role}
                      </p>
                      <p className="text-slate-500 dark:text-[#9CA3AF]">
                        {exp.company} · {exp.duration}
                      </p>
                    </div>
                  </li>
                ))}

                {education[0] && (
                  <li className="flex items-start gap-2.5 border-t border-slate-100 pt-3 dark:border-[#293444]">
                    <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6366F1]" />
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-[#F1F5F9]">
                        B.Tech CSE (AIML)
                      </p>
                      <p className="text-slate-500 dark:text-[#9CA3AF]">
                        {education[0].institution}
                      </p>
                    </div>
                  </li>
                )}

                {achievements[0] && (
                  <li className="flex items-start gap-2.5 border-t border-slate-100 pt-3 dark:border-[#293444]">
                    <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8B5CF6]" />
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-[#F1F5F9]">
                        {achievements[0].title}
                      </p>
                      <p className="text-slate-500 dark:text-[#9CA3AF]">
                        {achievements[0].issuer}
                      </p>
                    </div>
                  </li>
                )}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
