import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 160;
      let current = 'home';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveId(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full px-3 pt-3 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full border px-3 transition-all duration-300 sm:px-4 ${
          scrolled
            ? 'border-zinc-200/90 bg-white/85 shadow-elevated backdrop-blur-md dark:border-zinc-800 dark:bg-[#0C0C0F]/90'
            : 'border-zinc-200/70 bg-white/75 shadow-subtle backdrop-blur-sm dark:border-zinc-800/80 dark:bg-[#0C0C0F]/75'
        }`}
      >
        {/* Brand monogram */}
        <a
          href="#home"
          className="group flex items-center gap-2 rounded-full pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900 font-display text-xs font-bold tracking-tight text-white transition-colors group-hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:group-hover:bg-zinc-200">
            {portfolioData.personal.initials}
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-zinc-900 dark:text-white sm:inline">
            {portfolioData.personal.firstName}
          </span>
        </a>

        {/* Desktop floating pill links */}
        <ul className="hidden items-center gap-0.5 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`relative rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'text-white dark:text-zinc-950'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-zinc-900 dark:bg-zinc-100"
                    />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-1.5">
          <a
            href="#resume"
            className="hidden items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-900 transition-colors hover:border-zinc-900 hover:bg-zinc-900 hover:text-white dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-100 dark:hover:border-zinc-200 dark:hover:bg-zinc-900 sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800 md:hidden"
          >
            {mobileOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="mx-auto mt-2 max-w-5xl overflow-hidden rounded-2xl border border-zinc-200 bg-white/95 p-3 shadow-elevated backdrop-blur-md dark:border-zinc-800 dark:bg-[#0D1424]/95 md:hidden"
          >
            <div className="grid grid-cols-2 gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    activeId === link.id
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                      : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <a
              href="#resume"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-zinc-800 px-3 py-2.5 text-sm font-medium text-white hover:bg-zinc-900"
            >
              <FileText className="h-4 w-4" />
              View &amp; Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
