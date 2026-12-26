import { Download, Printer } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function ResumeSection() {
  const { personal, education, experience, projects, skills } = portfolioData;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = async (e) => {
    if (!personal.resumeUrl) {
      e.preventDefault();
      window.print();
      return;
    }
    e.preventDefault();
    try {
      const res = await fetch(personal.resumeUrl, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('pdf')) {
        const link = document.createElement('a');
        link.href = personal.resumeUrl;
        link.download = `${personal.fullName.replace(/\s+/g, '_')}_Resume.pdf`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        return;
      }
    } catch {
      // Fall through to print-to-PDF if static PDF is unavailable
    }
    window.print();
  };

  return (
    <section
      id="resume"
      className="border-b border-slate-200/80 bg-slate-50 py-16 dark:border-[#293444]/80 dark:bg-[#0B0E17] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="Resume"
              title="Resume & summary."
              description="Preview an ATS-friendly version below or export directly to PDF."
            />
          </Reveal>

          <Reveal delay={0.05} className="mb-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#EA580C] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              <Printer className="h-4 w-4" />
              Print / Save PDF
            </button>
            <a
              href={personal.resumeUrl || '#resume'}
              onClick={handleDownload}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 transition-colors hover:border-slate-400 dark:border-[#293444] dark:bg-[#131B26] dark:text-[#F1F5F9] dark:hover:border-[#FB923C]/50"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </a>
          </Reveal>
        </div>

        {/* Printable ATS-friendly resume sheet */}
        <Reveal>
          <div
            id="printable-resume"
            className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-7 text-zinc-900 shadow-subtle dark:border-[#293444] sm:p-10"
          >
            <div className="border-b-2 border-zinc-900 pb-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl font-bold text-zinc-900">
                  {personal.fullName}
                </h3>
                <span className="font-mono text-xs text-zinc-600">{personal.location}</span>
              </div>
              <p className="mt-1 text-sm font-medium text-zinc-700">
                {personal.degree} · {personal.specialization} ({personal.graduationYear})
              </p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-zinc-600">
                {personal.email && !personal.email.includes('example.com') && (
                  <span>{personal.email}</span>
                )}
                {personal.phone && <span>{personal.phone}</span>}
                <span>{personal.social.github.replace(/^https?:\/\//, '')}</span>
                <span>{personal.social.linkedin.replace(/^https?:\/\//, '')}</span>
              </div>
            </div>

            <div className="mt-5">
              <h4 className="border-b border-zinc-200 pb-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-900">
                Education
              </h4>
              <div className="mt-2.5 space-y-2">
                {education.slice(0, 2).map((edu) => (
                  <div key={edu.degree} className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                    <div>
                      <p className="font-semibold text-zinc-900">{edu.institution}</p>
                      <p className="text-zinc-600">
                        {edu.degree} · {edu.grade}
                      </p>
                    </div>
                    <span className="font-mono text-zinc-500">{edu.duration}</span>
                  </div>
                ))}
              </div>
            </div>

            {experience.length > 0 && (
              <div className="mt-5">
                <h4 className="border-b border-zinc-200 pb-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-900">
                  Experience
                </h4>
                <div className="mt-2.5 space-y-3">
                  {experience.map((exp) => (
                    <div key={exp.company} className="text-xs">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-zinc-900">
                          {exp.role} — <span className="font-normal text-zinc-700">{exp.company}</span>
                        </p>
                        <span className="font-mono text-zinc-500">{exp.duration}</span>
                      </div>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-zinc-700">
                        {exp.responsibilities.slice(0, 2).map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {projects.length > 0 && (
              <div className="mt-5">
                <h4 className="border-b border-zinc-200 pb-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-900">
                  Selected Projects
                </h4>
                <div className="mt-2.5 space-y-2.5">
                  {projects.slice(0, 3).map((proj) => (
                    <div key={proj.id} className="text-xs">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-zinc-900">{proj.title}</p>
                        <span className="font-mono text-[11px] text-zinc-500">
                          {proj.technologies.slice(0, 4).join(', ')}
                        </span>
                      </div>
                      <p className="mt-0.5 text-zinc-700">{proj.tagline}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-5">
              <h4 className="border-b border-zinc-200 pb-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-900">
                Technical Skills
              </h4>
              <div className="mt-2.5 grid gap-1.5 text-xs text-zinc-700 sm:grid-cols-2">
                {skills.slice(0, 4).map((group) => (
                  <p key={group.category}>
                    <span className="font-semibold text-zinc-900">{group.category}: </span>
                    {group.items.join(', ')}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
