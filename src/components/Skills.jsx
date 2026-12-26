import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  BarChart3,
  Binary,
  BookOpen,
  ChevronRight,
  Code2,
  Cpu,
  Database,
  Layout,
  Network,
  Rocket,
  Server,
  SlidersHorizontal,
  Sparkles,
  Users,
  Wrench,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { buildVerifiedSkillCategories } from '../data/skillsDashboard';
import FeaturedSkillPanel from './FeaturedSkillPanel';
import SkillCard from './SkillCard';

const CATEGORY_ICONS = {
  Code2,
  Layout,
  Binary,
  Server,
  Database,
  Sparkles,
  Wrench,
  Users,
};

const CONCEPT_ICONS = {
  'Arrays & Hashing': Network,
  'Trees & Graphs': Network,
  'Dynamic Programming': Cpu,
  'Greedy Algorithms': Rocket,
  'Sliding Window': SlidersHorizontal,
  'Complexity Analysis': Activity,
  'Data Structures & Algorithms (DSA)': Binary,
  'Design & Analysis of Algorithms (DAA)': Activity,
  'DSA Patterns': Binary,
  DBMS: Database,
  'Data Analytics (DA)': BarChart3,
  'Generative AI': Sparkles,
};

export default function Skills() {
  const prefersReduced = useReducedMotion();

  const categories = useMemo(
    () => buildVerifiedSkillCategories(portfolioData.skills),
    []
  );

  const [activeCategoryId, setActiveCategoryId] = useState(
    () => categories[0]?.id || ''
  );

  const activeCategory = useMemo(
    () => categories.find((c) => c.id === activeCategoryId) || categories[0],
    [categories, activeCategoryId]
  );

  const [selectedSkillName, setSelectedSkillName] = useState(
    () => activeCategory?.skills[0]?.name || ''
  );

  // Reset selected featured skill to the first item whenever the category changes
  useEffect(() => {
    if (!activeCategory) return;
    const stillExists = activeCategory.skills.some(
      (s) => s.name === selectedSkillName
    );
    if (!stillExists) {
      setSelectedSkillName(activeCategory.skills[0]?.name || '');
    }
  }, [activeCategory, selectedSkillName]);

  if (!activeCategory) return null;

  const ActiveCategoryIcon = CATEGORY_ICONS[activeCategory.icon] || BookOpen;
  const selectedSkill =
    activeCategory.skills.find((s) => s.name === selectedSkillName) ||
    activeCategory.skills[0];

  const handleCategoryKeyDown = (e, currentIndex) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') {
      return;
    }
    e.preventDefault();
    const delta = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1;
    const nextIdx = (currentIndex + delta + categories.length) % categories.length;
    setActiveCategoryId(categories[nextIdx].id);
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden border-b border-[#E7DCD1] bg-[#FAF7F2] py-16 text-[#1F1612] dark:border-[#293444]/80 dark:bg-[#0E0C0B] dark:text-[#FAF4EE] sm:py-24"
    >
      {/* Subtle warm peach ambient wash */}
      <div
        className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#FDE2C8]/65 blur-3xl dark:bg-[#EA580C]/8"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-8 h-80 w-80 rounded-full bg-[#FAD9BE]/50 blur-3xl dark:bg-[#FB923C]/6"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="mb-10 max-w-2xl sm:mb-12">
          <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C2410C] dark:text-[#FB923C]">
            Capabilities &amp; Foundations
          </p>
          <h2
            id="skills-heading"
            className="font-display text-4xl font-extrabold tracking-tight text-[#1F1612] dark:text-[#FAF4EE] sm:text-5xl"
          >
            Technical{' '}
            <span className="font-serif font-medium italic text-[#C2410C] dark:text-[#FB923C]">
              skills.
            </span>
          </h2>
          <p className="mt-3.5 text-sm leading-relaxed text-[#5C4E43] dark:text-[#B8A99A] sm:text-base">
            A curated view of the languages, frontend tools, algorithms, databases,
            and workflows grounded in my coursework and shipped projects.
          </p>
        </div>

        {/* Mobile / Small Tablet Horizontal Scrollable Category Tabs */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-2 lg:hidden [scrollbar-width:none]"
        >
          {categories.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[cat.icon] || Code2;
            const isActive = cat.id === activeCategory.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategoryId(cat.id)}
                onKeyDown={(e) => handleCategoryKeyDown(e, idx)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] dark:focus-visible:ring-[#FB923C] ${
                  isActive
                    ? 'border-[#C2410C] bg-[#1F1612] text-[#FAF7F2] dark:border-[#FB923C] dark:bg-[#231B16] dark:text-[#FAF4EE]'
                    : 'border-[#E5D9CC] bg-white/85 text-[#4E4036] hover:border-[#C2410C]/45 dark:border-[#2D241E] dark:bg-[#181310] dark:text-[#B8A99A]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 text-[#EA580C] dark:text-[#FB923C]" />
                <span>{cat.shortTitle}</span>
                <span className="font-mono text-[10px] opacity-65">
                  {cat.skills.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Two-Column Dashboard */}
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Category Navigation Sidebar (Desktop) */}
          <aside className="hidden lg:col-span-4 lg:block xl:col-span-3">
            <div className="sticky top-24 rounded-2xl border border-[#E7DCD1] bg-white/85 p-3 shadow-[0_8px_28px_-16px_rgba(31,22,18,0.14)] backdrop-blur-sm dark:border-[#2D241E] dark:bg-[#16110E]/95">
              <div className="px-3 pb-2.5 pt-1.5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#806F61] dark:text-[#9A8B7C]">
                  Categories ({categories.length})
                </p>
              </div>

              <div role="tablist" aria-label="Skill categories" className="space-y-1">
                {categories.map((cat, idx) => {
                  const Icon = CATEGORY_ICONS[cat.icon] || Code2;
                  const isActive = cat.id === activeCategory.id;
                  return (
                    <button
                      key={cat.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveCategoryId(cat.id)}
                      onKeyDown={(e) => handleCategoryKeyDown(e, idx)}
                      className={`group flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] dark:focus-visible:ring-[#FB923C] ${
                        isActive
                          ? 'border-[#C2410C]/45 bg-[#FFF6EE] text-[#1F1612] shadow-sm dark:border-[#FB923C]/50 dark:bg-[#231B16] dark:text-[#FAF4EE]'
                          : 'border-transparent text-[#54453A] hover:bg-[#FAF7F2] hover:text-[#1F1612] dark:text-[#B8A99A] dark:hover:bg-[#1D1612] dark:hover:text-[#FAF4EE]'
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                          isActive
                            ? 'bg-[#1F1612] text-[#FB923C] dark:bg-[#FB923C] dark:text-[#13100E]'
                            : 'bg-[#F5EEE6] text-[#6E5E52] group-hover:text-[#C2410C] dark:bg-[#201914] dark:text-[#B8A99A] dark:group-hover:text-[#FB923C]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-xs font-semibold sm:text-[13px]">
                          {cat.shortTitle}
                        </span>
                        <span className="block font-mono text-[10px] text-[#806F61] dark:text-[#8E7F70]">
                          {cat.skills.length}{' '}
                          {cat.skills.length === 1 ? 'skill' : 'skills'}
                        </span>
                      </span>

                      <ChevronRight
                        className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                          isActive
                            ? 'translate-x-0.5 text-[#C2410C] dark:text-[#FB923C]'
                            : 'text-[#C8B9AA] opacity-0 group-hover:opacity-100 dark:text-[#57493E]'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Right Dynamic Skills Showcase */}
          <div className="lg:col-span-8 xl:col-span-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                role="tabpanel"
                aria-label={activeCategory.title}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? false : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6 rounded-3xl border border-[#E7DCD1] bg-white/75 p-5 shadow-[0_14px_40px_-24px_rgba(31,22,18,0.18)] backdrop-blur-sm dark:border-[#2D241E] dark:bg-[#13100E]/90 sm:p-7"
              >
                {/* Selected Category Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EFE5DA] pb-5 dark:border-[#261E19]">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1F1612] text-[#FB923C] shadow-sm dark:bg-[#231B16] dark:text-[#FB923C]">
                      <ActiveCategoryIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold tracking-tight text-[#1F1612] dark:text-[#FAF4EE] sm:text-2xl">
                        {activeCategory.title}
                      </h3>
                      <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#6E5E52] dark:text-[#B8A99A] sm:text-sm">
                        {activeCategory.description}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-[#E5D9CC] bg-[#FAF7F2] px-3 py-1 font-mono text-[11px] font-medium text-[#5C4E43] dark:border-[#2D241E] dark:bg-[#1A1411] dark:text-[#D1C3B6]">
                    {activeCategory.skills.length}{' '}
                    {activeCategory.skills.length === 1 ? 'entry' : 'entries'}
                  </span>
                </div>

                {/* Featured Skill Spotlight */}
                <FeaturedSkillPanel
                  skill={selectedSkill}
                  categoryTitle={activeCategory.shortTitle}
                  fallbackIcon={
                    CONCEPT_ICONS[selectedSkill?.name] || ActiveCategoryIcon
                  }
                  prefersReduced={prefersReduced}
                />

                {/* Responsive Interactive Skill Grid */}
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#806F61] dark:text-[#9A8B7C]">
                      Select a skill to inspect
                    </p>
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                    {activeCategory.skills.map((skill, idx) => (
                      <SkillCard
                        key={skill.name}
                        skill={skill}
                        fallbackIcon={
                          CONCEPT_ICONS[skill.name] || ActiveCategoryIcon
                        }
                        isSelected={selectedSkill?.name === skill.name}
                        onSelect={setSelectedSkillName}
                        index={idx}
                        prefersReduced={prefersReduced}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
