import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  Compass,
  X,
} from 'lucide-react';

const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'coding', label: 'Coding Journey' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export default function SectionPointer() {
  const [activeId, setActiveId] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      let current = 'home';

      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= scrollPos) {
          current = sec.id;
        }
      }

      // Snap to last section when near the bottom of the page
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        current = SECTIONS[SECTIONS.length - 1].id;
      }

      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMenuOpen(false);
  };

  const activeIndex = SECTIONS.findIndex((s) => s.id === activeId);
  const activeSection = SECTIONS[activeIndex] || SECTIONS[0];

  const goPrev = () => {
    const prevIndex = Math.max(0, activeIndex - 1);
    scrollToSection(SECTIONS[prevIndex].id);
  };

  const goNext = () => {
    const nextIndex = Math.min(SECTIONS.length - 1, activeIndex + 1);
    scrollToSection(SECTIONS[nextIndex].id);
  };

  return (
    <>
      {/* Desktop vertical dot pointer rail */}
      <nav
        aria-label="Section quick navigation"
        className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 lg:flex"
      >
        <div className="flex flex-col items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-2 py-3 shadow-glass backdrop-blur-md dark:border-[#293444] dark:bg-[#131B26]/85">
          {SECTIONS.map((sec) => {
            const isActive = activeId === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                aria-label={`Jump to ${sec.label}`}
                aria-current={isActive ? 'true' : undefined}
                className="group relative flex h-4 w-4 items-center justify-center focus:outline-none"
              >
                {/* Hover tooltip label */}
                <span className="pointer-events-none absolute right-7 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-900 opacity-0 shadow-md transition-all duration-200 group-hover:-translate-x-0.5 group-hover:opacity-100 dark:border-[#293444] dark:bg-[#131B26] dark:text-[#F1F5F9]">
                  {sec.label}
                </span>

                {/* Pointer dot */}
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? 'h-3 w-3 bg-gradient-to-br from-[#2DD4BF] to-[#8B5CF6] shadow-[0_0_12px_rgba(45,212,191,0.7)] ring-2 ring-[#2DD4BF]/35'
                      : 'h-1.5 w-1.5 bg-slate-300 group-hover:h-2.5 group-hover:w-2.5 group-hover:bg-[#2DD4BF] dark:bg-[#475569] dark:group-hover:bg-[#2DD4BF]'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </nav>

      {/* Floating bottom-right interactive pointer launcher */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2 print:hidden">
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-elevated backdrop-blur-md dark:border-[#293444] dark:bg-[#131B26]/95"
            >
              <div className="flex items-center justify-between border-b border-slate-100 px-2.5 pb-2 pt-1 dark:border-[#293444]">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#2DD4BF]">
                  Go to section
                </span>
                <span className="font-mono text-[10px] text-slate-400 dark:text-[#9CA3AF]">
                  {activeIndex + 1}/{SECTIONS.length}
                </span>
              </div>

              <ul className="mt-1.5 max-h-64 space-y-0.5 overflow-y-auto">
                {SECTIONS.map((sec) => {
                  const isActive = activeId === sec.id;
                  return (
                    <li key={sec.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(sec.id)}
                        className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                          isActive
                            ? 'bg-gradient-to-r from-[#2DD4BF]/15 to-[#6366F1]/15 text-slate-950 dark:text-[#2DD4BF]'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-[#9CA3AF] dark:hover:bg-[#182230] dark:hover:text-[#F1F5F9]'
                        }`}
                      >
                        <span>{sec.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#2DD4BF]" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Compact control pill: Up / Section Picker / Down */}
        <div className="flex items-center gap-1 rounded-full border border-slate-200/90 bg-white/90 p-1 shadow-elevated backdrop-blur-md dark:border-[#293444] dark:bg-[#131B26]/95">
          <button
            type="button"
            onClick={goPrev}
            disabled={activeIndex === 0}
            aria-label="Previous section"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 disabled:opacity-35 dark:text-[#9CA3AF] dark:hover:bg-[#182230] dark:hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle section navigator menu"
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#2DD4BF] via-[#6366F1] to-[#8B5CF6] px-3 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
          >
            {menuOpen ? (
              <X className="h-3.5 w-3.5" />
            ) : (
              <Compass className="h-3.5 w-3.5" />
            )}
            <span className="max-w-[92px] truncate">{activeSection.label}</span>
          </button>

          <button
            type="button"
            onClick={goNext}
            disabled={activeIndex === SECTIONS.length - 1}
            aria-label="Next section"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 disabled:opacity-35 dark:text-[#9CA3AF] dark:hover:bg-[#182230] dark:hover:text-white"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </>
  );
}
