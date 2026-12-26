import { useMemo, useState } from 'react';
import {
  Activity,
  BarChart3,
  Binary,
  BookOpen,
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  Github,
  Globe,
  HardDrive,
  Layers,
  Layout,
  Network,
  Palette,
  Rocket,
  Server,
  SlidersHorizontal,
  Sparkles,
  Table2,
  Terminal,
  Wrench,
  Zap,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { getBrandLogo } from './SkillBrandLogo';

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

const SKILL_ICON_MAP = {
  // Programming Languages
  'C++': Code2,
  JavaScript: Braces,
  TypeScript: FileCode2,
  'Python (Basic)': Terminal,
  'Java (Basic)': Cpu,

  // Frontend Development
  HTML5: Globe,
  CSS3: Palette,
  'React.js': Layers,
  Vite: Zap,

  // Databases
  SQL: Table2,
  MySQL: Database,
  MongoDB: HardDrive,

  // DSA
  'Arrays & Hashing': Layers,
  'Trees & Graphs': Network,
  'Dynamic Programming': Cpu,
  'Greedy Algorithms': Rocket,
  'Sliding Window': SlidersHorizontal,
  'Complexity Analysis': Activity,

  // Core CS
  'Data Structures & Algorithms (DSA)': Binary,
  'Design & Analysis of Algorithms (DAA)': Activity,
  DBMS: Database,
  'Operating Systems (OS)': Cpu,
  'Data Analytics (DA)': BarChart3,

  // Development Tools
  Git: GitBranch,
  GitHub: Github,
  'Visual Studio Code': FileCode2,
  'IntelliJ IDEA': Terminal,

  // Currently Learning
  'Full-Stack Development': Globe,
  'DSA Patterns': Binary,
  'Generative AI': Sparkles,
};

const getSkillIcon = (skillName, fallbackIcon) =>
  SKILL_ICON_MAP[skillName] || fallbackIcon || Flame;

const FILTER_GROUPS = [
  { id: 'All', label: 'All Skills', icon: Sparkles },
  {
    id: 'Code',
    label: 'Languages & Web',
    icon: Code2,
    categories: ['Programming Languages', 'Frontend Development', 'Databases'],
  },
  {
    id: 'CS',
    label: 'DSA & Core CS',
    icon: Binary,
    categories: ['Data Structures & Algorithms', 'Core Computer Science'],
  },
  {
    id: 'Tools',
    label: 'Tools & Learning',
    icon: Wrench,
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
              eyebrow="Tech Stack"
              title="Skills & core fundamentals."
              description="Filter by domain to scan programming languages, frontend & databases, DSA foundations, developer tools, and current focus areas."
            />
          </Reveal>

          <Reveal
            delay={0.05}
            className="mb-10 flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 dark:border-[#293444] dark:bg-[#131B26]"
          >
            {FILTER_GROUPS.map((tab) => {
              const selected = activeTab === tab.id;
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    selected
                      ? 'bg-gradient-to-r from-[#FB923C] to-[#F97316] text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 dark:text-[#9CA3AF] dark:hover:text-[#F1F5F9]'
                  }`}
                >
                  <TabIcon className="h-3.5 w-3.5" />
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
                      ? 'border-[#FB923C]/40 bg-white dark:border-[#FB923C]/35 dark:bg-[#131B26]'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-[#293444] dark:bg-[#131B26] dark:hover:border-[#F97316]/50'
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                          isHighlight
                            ? 'bg-gradient-to-br from-[#FB923C] to-[#EA580C] text-white'
                            : 'bg-slate-100 text-slate-900 dark:bg-[#182230] dark:text-[#FB923C]'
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
                    {group.items.map((skill) => {
                      const brandLogo = getBrandLogo(skill);
                      const SkillIcon = getSkillIcon(skill, Icon);
                      return (
                        <li
                          key={skill}
                          className="inline-flex items-center gap-2 rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#FB923C]/50 dark:border-[#293444] dark:bg-[#182230] dark:text-[#F1F5F9]"
                        >
                          {brandLogo || (
                            <SkillIcon className="h-3.5 w-3.5 shrink-0 text-[#FB923C]" />
                          )}
                          <span>{skill}</span>
                        </li>
                      );
                    })}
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
