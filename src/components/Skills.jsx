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
  {
    id: 'Code',
    label: 'Languages & Web',
    categories: ['Programming Languages', 'Frontend Development', 'Databases'],
  },
  {
    id: 'CS',
    label: 'DSA & Core CS',
    categories: ['Data Structures & Algorithms', 'Core Computer Science'],
  },
  {
    id: 'Tools',
    label: 'Tools & Learning',
    categories: ['Development Tools', 'Currently Learning'],
  },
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
      className="border-b border-slate-200/80 bg-slate-50 py-16 dark:border-[#293444]/80 dark:bg-[#0B0E17] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              index="02"
              eyebrow="Technical Skills"
              title="Interactive stack overview."
              description="Filter by domain to scan programming languages, frontend & databases, DSA foundations, developer tools, and current focus areas."
            />
          </Reveal>

          <Reveal
            delay={0.05}
            className="mb-10 flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 dark:border-[#293444] dark:bg-[#131B26]"
          >
            {FILTER_GROUPS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    selected
                      ? 'bg-gradient-to-r from-[#2DD4BF] to-[#6366F1] text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 dark:text-[#9CA3AF] dark:hover:text-[#F1F5F9]'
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
                  className={`flex h-full flex-col rounded-2xl border p-5 transition-all hover:-translate-y-0.5 ${
                    isHighlight
                      ? 'border-[#2DD4BF]/40 bg-white dark:border-[#2DD4BF]/35 dark:bg-[#131B26]'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-[#293444] dark:bg-[#131B26] dark:hover:border-[#6366F1]/50'
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                          isHighlight
                            ? 'bg-gradient-to-br from-[#2DD4BF] to-[#8B5CF6] text-white'
                            : 'bg-slate-100 text-slate-900 dark:bg-[#182230] dark:text-[#2DD4BF]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="font-display text-sm font-bold leading-snug text-slate-900 dark:text-[#F1F5F9]">
                        {group.category}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-slate-400 dark:text-[#9CA3AF]">
                      {group.items.length}
                    </span>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#2DD4BF]/50 dark:border-[#293444] dark:bg-[#182230] dark:text-[#F1F5F9]"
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
