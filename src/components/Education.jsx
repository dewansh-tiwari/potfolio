import { useEffect, useState } from 'react';
import { Award, BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';

const isPlaceholder = (value) =>
  !value || /\badd\b/i.test(value.trim());

const LEVEL_ICONS = [GraduationCap, BookOpen, Award];

function CardBackground({ images, interval = 4500 }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!images || images.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, interval);
    return () => clearInterval(timer);
  }, [images, interval]);

  if (!images || images.length === 0) return null;

  return (
    <>
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {images.map((src, i) => {
          const isActive = i === activeIndex;
          return (
            <img
              key={src}
              src={src}
              alt=""
              className={`absolute inset-0 h-full w-full object-cover object-[center_62%] brightness-75 contrast-110 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-75' : 'opacity-0'
              }`}
              loading="lazy"
            />
          );
        })}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(120deg, rgba(11, 14, 23, 0.78) 0%, rgba(11, 14, 23, 0.55) 55%, rgba(11, 14, 23, 0.70) 100%)',
          }}
        />
      </div>

      {images.length > 1 && (
        <div className="absolute bottom-3.5 right-4 z-20 flex items-center gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={`Show background slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? 'w-4 bg-[#2DD4BF]'
                  : 'w-1.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default function Education({ education = portfolioData.education }) {
  const validEducation = (education || []).filter(
    (edu) => !isPlaceholder(edu.degree)
  );

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative overflow-hidden border-b border-[#293444]/80 bg-[#0B0E17] py-16 text-[#F1F5F9] sm:py-24"
    >
      {/* Background Picture */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/images/education-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-55"
          loading="lazy"
        />
        {/* Atmospheric dark gradient overlay for crisp text readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11, 14, 23, 0.88) 0%, rgba(11, 14, 23, 0.72) 50%, rgba(11, 14, 23, 0.92) 100%)',
          }}
        />
        {/* Subtle ambient accent glows */}
        <div className="absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#2DD4BF]/10 blur-[110px]" />
        <div className="absolute -right-24 bottom-8 h-80 w-80 rounded-full bg-[#D4A574]/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 max-w-2xl sm:mb-12">
            <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#2DD4BF]">
              Education
            </p>
            <h2
              id="education-heading"
              className="font-display text-3xl font-bold tracking-tight text-[#F1F5F9] sm:text-4xl"
            >
              Academic{' '}
              <span className="bg-gradient-to-r from-[#2DD4BF] to-[#8B5CF6] bg-clip-text text-transparent">
                background.
              </span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
              Foundational schooling through undergraduate engineering in Computer Science &amp; AIML.
            </p>
          </div>
        </Reveal>

        {/* 3-Tier Academic Timeline */}
        <div className="relative space-y-6 before:absolute before:bottom-6 before:left-5 before:top-6 before:w-px before:bg-gradient-to-b before:from-[#2DD4BF]/60 before:via-[#8B5CF6]/40 before:to-transparent sm:before:left-6">
          {validEducation.map((edu, idx) => {
            const Icon = LEVEL_ICONS[idx % LEVEL_ICONS.length];
            const showGrade = edu.grade && !isPlaceholder(edu.grade);
            const showDuration = edu.duration && !isPlaceholder(edu.duration);
            const showInstitution =
              edu.institution && !isPlaceholder(edu.institution);
            const cleanHighlights = (edu.highlights || []).filter(
              (h) => !isPlaceholder(h)
            );

            const bgImages =
              edu.backgroundImages && edu.backgroundImages.length > 0
                ? edu.backgroundImages
                : edu.backgroundImage
                  ? [edu.backgroundImage]
                  : [];

            return (
              <Reveal key={edu.degree} delay={idx * 0.06}>
                <div className="relative flex gap-4 sm:gap-7">
                  {/* Timeline Node */}
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#2DD4BF]/40 bg-[#131B26]/90 text-[#2DD4BF] shadow-[0_0_20px_-4px_rgba(45,212,191,0.35)] backdrop-blur-md sm:h-12 sm:w-12">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>

                  {/* Glassmorphic Education Card */}
                  <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#293444]/90 bg-[#131B26]/80 p-5 shadow-[0_18px_45px_-20px_rgba(0,0,0,0.85)] backdrop-blur-md transition-all duration-300 hover:border-[#2DD4BF]/45 hover:bg-[#131B26]/90 sm:p-6">
                    <CardBackground images={bgImages} />

                    <div className="relative z-10">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          {edu.level && (
                            <span className="mb-2 inline-flex items-center rounded-full border border-[#2DD4BF]/25 bg-[#2DD4BF]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2DD4BF]">
                              {edu.level}
                            </span>
                          )}
                          <h3 className="font-display text-base font-bold text-[#F1F5F9] sm:text-lg">
                            {edu.degree}
                          </h3>
                          {(showInstitution || edu.location) && (
                            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#CBD5E1]">
                              {showInstitution &&
                                (edu.institutionUrl ? (
                                  <a
                                    href={edu.institutionUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-medium text-[#F1F5F9]/90 underline decoration-[#2DD4BF]/40 underline-offset-4 transition-colors hover:text-[#2DD4BF]"
                                  >
                                    {edu.institution}
                                  </a>
                                ) : (
                                  <span className="font-medium text-[#F1F5F9]/90">
                                    {edu.institution}
                                  </span>
                                ))}
                              {edu.location && (
                                <span className="inline-flex items-center gap-1 text-xs text-[#9CA3AF]">
                                  <MapPin className="h-3.5 w-3.5 text-[#2DD4BF]/80" />
                                  {edu.location}
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        {(showDuration || showGrade) && (
                          <div className="flex flex-col items-start gap-1.5 sm:items-end">
                            {showDuration && (
                              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#293444] bg-[#0B0E17]/70 px-2.5 py-1 font-mono text-xs text-[#CBD5E1]">
                                <Calendar className="h-3 w-3 text-[#2DD4BF]" />
                                {edu.duration}
                              </span>
                            )}
                            {showGrade && (
                              <span className="rounded-lg border border-[#2DD4BF]/30 bg-[#182230]/90 px-2.5 py-0.5 font-mono text-xs font-medium text-[#2DD4BF]">
                                {edu.grade}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {cleanHighlights.length > 0 && (
                        <ul className="mt-4 space-y-2 border-t border-[#293444]/70 pt-3.5 text-sm leading-relaxed text-[#9CA3AF]">
                          {cleanHighlights.map((h, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2DD4BF]" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
