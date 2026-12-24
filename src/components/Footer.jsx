import { ArrowUp, Code2, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const QUICK_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const { personal } = portfolioData;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200/80 bg-zinc-50/50 py-12 dark:border-zinc-800/80 dark:bg-[#09090B]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-zinc-900 font-display text-sm font-bold text-white dark:bg-zinc-100 dark:text-zinc-950">
              {personal.initials}
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-zinc-900 dark:text-white">
                {personal.fullName}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                B.Tech {personal.shortBranch} · {personal.location}
              </p>
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Back to top */}
          <a
            href="#home"
            className="inline-flex w-fit items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-900 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-white"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-zinc-200/80 pt-6 dark:border-zinc-800/80 sm:flex-row sm:items-center">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            © {year} {personal.fullName}. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-zinc-500 dark:text-zinc-400">
            {personal.social.github && (
              <a
                href={personal.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="transition-colors hover:text-zinc-900 dark:hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
            {personal.social.linkedin && (
              <a
                href={personal.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="transition-colors hover:text-zinc-900 dark:hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            )}
            {personal.social.leetcode && (
              <a
                href={personal.social.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="transition-colors hover:text-zinc-900 dark:hover:text-white"
              >
                <Code2 className="h-4 w-4" />
              </a>
            )}
            {personal.email && (
              <a
                href={`mailto:${personal.email}`}
                aria-label="Email"
                className="transition-colors hover:text-zinc-900 dark:hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
