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
    <footer className="border-t border-slate-200/80 bg-slate-50 py-12 dark:border-[#293444]/80 dark:bg-[#0B0E17]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#FB923C] via-[#F97316] to-[#EA580C] font-display text-sm font-bold text-white">
              {personal.initials}
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-slate-900 dark:text-[#F1F5F9]">
                {personal.fullName}
              </p>
              <p className="text-xs text-slate-500 dark:text-[#9CA3AF]">
                B.Tech {personal.shortBranch} · {personal.location}
              </p>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-[#9CA3AF] dark:hover:text-[#F1F5F9]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#home"
            className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-900 dark:border-[#293444] dark:bg-[#131B26] dark:text-[#9CA3AF] dark:hover:border-[#FB923C]/50 dark:hover:text-[#F1F5F9]"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 pt-6 dark:border-[#293444]/80 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500 dark:text-[#9CA3AF]">
            © {year} {personal.fullName}. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-slate-500 dark:text-[#9CA3AF]">
            {personal.social.github && (
              <a
                href={personal.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="transition-colors hover:text-slate-900 dark:hover:text-[#FB923C]"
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
                className="transition-colors hover:text-slate-900 dark:hover:text-[#FB923C]"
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
                className="transition-colors hover:text-slate-900 dark:hover:text-[#FB923C]"
              >
                <Code2 className="h-4 w-4" />
              </a>
            )}
            {personal.email && !personal.email.includes('example.com') && (
              <a
                href={`mailto:${personal.email}`}
                aria-label="Email"
                className="transition-colors hover:text-slate-900 dark:hover:text-[#FB923C]"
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
