import { useMemo, useState } from 'react';
import {
  Binary,
  BookOpen,
  Cloud,
  Code2,
  Database,
  Layout,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const ICON_MAP = {
  Code2,
  Layout,
  Server,
  Database,
  Binary,
  BookOpen,
  Wrench,
  Cloud,
  Sparkles,
};

const FILTER_GROUPS = [
  { id: 'All', label: 'All Skills' },
  { id: 'Code', label: 'Languages & Web', categories: ['Programming Languages', 'Frontend Development', 'Databases'] },
  { id: 'CS', label: 'DSA & Core CS', categories: ['Data Structures & Algorithms', 'Core Computer Science'] },
  { id: 'Tools', label: 'Tools & Learning', categories: ['Development Tools', 'Currently Learning'] },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState('All');

  const visibleSkills = useMemo(() => {
    const group = FILTER_GROUPS.find((g) => g.id === activeTab);
    if (!group || !group.categories) return portfolioData.skills;
    return portfolioData.skills.filter((s) => group.categories.includes(s.category));
  }, [activeTab]);

  return (
    <section
      id="skills"
      className="border-b border-zinc-200/80 bg-white py-16 dark:border-zinc-800/80 dark:bg-[#09090B] sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              index="02"
              eyebrow="Technical Skills"
              title="Interactive stack overview."
              description="Filter by domain to quickly scan languages, frontend & databases, DSA foundations, developer tools, and current focus areas."
            />
          </Reveal>

          {/* Clean pill filters */}
          <Reveal delay={0.05} className="mb-12 flex flex-wrap gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-900">
            {FILTER_GROUPS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    selected
                      ? 'bg-zinc-900 text-white shadow-sm dark:bg-zinc-100 dark:text-zinc-950'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </Reveal>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((group, idx) => {
            const Icon = ICON_MAP[group.icon] || Code2;
            const isHighlight = group.category === 'Currently Learning';
            return (
              <Reveal
                key={group.category}
                delay={idx * 0.03}
                className={
                  isHighlight && activeTab === 'All' ? 'sm:col-span-2 lg:col-span-3' : ''
                }
              >
                <div
                  className={`flex h-full flex-col rounded-2xl border p-5 transition-all hover:-translate-y-0.5 hover:shadow-subtle ${
                    isHighlight
                      ? 'border-zinc-300 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900/90'
                      : 'border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-700'
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                          isHighlight
                            ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                            : 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-200'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="font-display text-sm font-bold leading-snug text-zinc-900 dark:text-white">
                        {group.category}
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] text-zinc-400">
                      {group.items.length}
                    </span>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                          isHighlight
                            ? 'border-zinc-300/80 bg-white text-zinc-800 dark:border-zinc-900/30 dark:bg-zinc-900 dark:text-blue-200'
                            : 'border-zinc-200/80 bg-zinc-50 text-zinc-700 hover:border-zinc-900/30 hover:text-zinc-900 dark:border-zinc-700/80 dark:bg-zinc-800/70 dark:text-zinc-300 dark:hover:text-white'
                        }`}
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
