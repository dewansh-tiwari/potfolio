import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Bell,
  Briefcase,
  Check,
  Code2,
  Github,
  Linkedin,
  MapPin,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';

function XIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const PARTICLES = [
  { id: 1, x: '14%', y: '22%', size: 4, delay: 0, duration: 4.5 },
  { id: 2, x: '28%', y: '12%', size: 3, delay: 0.8, duration: 5.2 },
  { id: 3, x: '78%', y: '16%', size: 4, delay: 1.4, duration: 4.8 },
  { id: 4, x: '88%', y: '44%', size: 3, delay: 0.4, duration: 5.6 },
  { id: 5, x: '18%', y: '76%', size: 3, delay: 1.1, duration: 4.9 },
  { id: 6, x: '68%', y: '82%', size: 4, delay: 0.6, duration: 5.1 },
  { id: 7, x: '52%', y: '10%', size: 2.5, delay: 1.8, duration: 4.4 },
];

function ComingSoonIllustration({ prefersReduced }) {
  return (
    <div
      className="relative mx-auto flex h-[280px] w-full max-w-[460px] items-center justify-center select-none sm:h-[340px]"
      role="img"
      aria-label="3D vintage flip calendar displaying Coming Soon beside a golden hourglass"
    >
      {/* Seamless warm ambient spotlight */}
      <div
        className="pointer-events-none absolute inset-0 rounded-full opacity-90"
        style={{
          background:
            'radial-gradient(circle at 55% 50%, rgba(212, 165, 116, 0.2) 0%, rgba(232, 198, 160, 0.06) 40%, rgba(28, 27, 25, 0) 72%)',
        }}
        aria-hidden="true"
      />

      {/* Subtle floating golden particles */}
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          aria-hidden="true"
          className="pointer-events-none absolute z-20 rounded-full bg-[#E8C6A0]"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            boxShadow: '0 0 10px 2px rgba(212, 165, 116, 0.55)',
          }}
          animate={
            prefersReduced
              ? undefined
              : {
                  y: [0, -10, 0],
                  opacity: [0.3, 0.9, 0.3],
                  scale: [0.9, 1.15, 0.9],
                }
          }
          transition={
            prefersReduced
              ? undefined
              : {
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
        />
      ))}

      {/* Seamless 3D Coming Soon Illustration Image */}
      <motion.div
        animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
        transition={
          prefersReduced
            ? undefined
            : { duration: 6, repeat: Infinity, ease: 'easeInOut' }
        }
        className="relative z-10 h-full w-full overflow-hidden"
        style={{
          maskImage:
            'radial-gradient(ellipse 78% 76% at 54% 50%, black 52%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 78% 76% at 54% 50%, black 52%, transparent 96%)',
        }}
      >
        <img
          src="/images/coming-soon.jpg"
          alt="Vintage flip calendar displaying Coming Soon beside a golden hourglass"
          className="h-full w-full object-cover object-[76%_50%]"
          loading="lazy"
        />
      </motion.div>
    </div>
  );
}

function ExperienceList({ items }) {
  return (
    <div className="relative space-y-6 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-[#D4A574]/25 sm:before:left-6">
      {items.map((item, idx) => (
        <Reveal key={`${item.company}-${item.role}`} delay={idx * 0.06}>
          <div className="relative flex gap-5 sm:gap-7">
            <div
              className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4A574]/35 font-display text-xs font-bold text-[#101010] shadow-[0_6px_20px_-4px_rgba(212,165,116,0.35)] sm:h-12 sm:w-12 sm:text-sm"
              style={{
                background: 'linear-gradient(135deg, #E8C6A0 0%, #D4A574 100%)',
              }}
            >
              {item.monogram}
            </div>

            <div className="flex-1 rounded-2xl border border-[#D4A574]/20 bg-[#1C1B19] p-6 shadow-[0_18px_45px_-20px_rgba(0,0,0,0.85)] transition-colors hover:border-[#D4A574]/45">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#F5F0E8]">
                    {item.role}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#A5A5A5]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#F5F0E8]">
                      <Briefcase className="h-3.5 w-3.5 text-[#D4A574]" />
                      {item.company}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#A5A5A5]">
                      <MapPin className="h-3.5 w-3.5" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-start gap-1 sm:items-end">
                  <span className="font-mono text-xs font-medium text-[#A5A5A5]">
                    {item.duration}
                  </span>
                  <span className="rounded-lg border border-[#D4A574]/25 bg-[#D4A574]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#E8C6A0]">
                    {item.type}
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#A5A5A5]">
                {item.responsibilities.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A574]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {item.outcome && (
                <p className="mt-4 rounded-xl border border-[#D4A574]/20 bg-[#101010]/60 px-3.5 py-2 text-xs text-[#F5F0E8]">
                  <span className="font-semibold text-[#E8C6A0]">Outcome: </span>
                  {item.outcome}
                </p>
              )}

              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#D4A574]/15 bg-[#101010]/70 px-2 py-0.5 font-mono text-[11px] text-[#A5A5A5]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export default function Experience({
  experiences = portfolioData.experience,
  personal = portfolioData.personal,
}) {
  const prefersReduced = useReducedMotion();
  const [notified, setNotified] = useState(false);

  const hasExperience = Array.isArray(experiences) && experiences.length > 0;

  const socialLinks = [
    {
      label: 'GitHub',
      href: personal?.social?.github,
      icon: Github,
    },
    {
      label: 'LinkedIn',
      href: personal?.social?.linkedin,
      icon: Linkedin,
    },
    {
      label: 'X (Twitter)',
      href: personal?.social?.x || personal?.social?.twitter,
      icon: XIcon,
    },
    {
      label: 'Developer Profile',
      href:
        personal?.social?.leetcode ||
        personal?.social?.geeksforgeeks ||
        personal?.social?.hackerrank,
      icon: Code2,
    },
  ].filter((item) => Boolean(item.href));

  const handleNotifyClick = () => {
    setNotified(true);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
      const firstInput = contactSection.querySelector('input, textarea');
      if (firstInput) {
        setTimeout(() => firstInput.focus({ preventScroll: true }), 450);
      }
    }
    setTimeout(() => setNotified(false), 3000);
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-hidden border-b border-[#D4A574]/15 bg-[#101010] py-16 text-[#F5F0E8] sm:py-24"
    >
      {/* Subtle warm bronze & champagne-gold ambient background lighting */}
      <div
        className="pointer-events-none absolute -left-32 top-8 h-96 w-96 rounded-full bg-[#D4A574]/10 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#E8C6A0]/8 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal>
          <div className="mb-10 sm:mb-12">
            <h2
              id="experience-heading"
              className="font-serif text-3xl font-semibold tracking-tight text-[#F5F0E8] sm:text-4xl lg:text-[2.75rem]"
            >
              Work{' '}
              <span className="bg-gradient-to-r from-[#E8C6A0] via-[#D4A574] to-[#B6824B] bg-clip-text text-transparent">
                experience.
              </span>
            </h2>
          </div>
        </Reveal>

        {hasExperience ? (
          <ExperienceList items={experiences} />
        ) : (
          <Reveal delay={0.05}>
            <div className="relative rounded-[28px] p-[1px]">
              {/* Slow breathing golden border glow */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[28px]"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(232, 198, 160, 0.45) 0%, rgba(212, 165, 116, 0.14) 50%, rgba(232, 198, 160, 0.4) 100%)',
                }}
                animate={
                  prefersReduced
                    ? undefined
                    : { opacity: [0.45, 0.95, 0.45] }
                }
                transition={
                  prefersReduced
                    ? undefined
                    : { duration: 5, repeat: Infinity, ease: 'easeInOut' }
                }
              />

              {/* Ambient outer card glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-[32px] bg-[#D4A574]/10 blur-2xl"
              />

              {/* Main Dark Luminous Card */}
              <div
                className="relative overflow-hidden rounded-[27px] bg-[#1C1B19] px-6 py-10 shadow-[0_28px_80px_-20px_rgba(0,0,0,0.9)] sm:px-10 sm:py-12 lg:px-14 lg:py-14"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 80% 35%, rgba(212, 165, 116, 0.08) 0%, rgba(28, 27, 25, 0) 55%)',
                }}
              >
                <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
                  {/* Left-Side Content */}
                  <div className="lg:col-span-6">
                    {/* Glowing pill-shaped label */}
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A574]/35 bg-[#D4A574]/10 px-3.5 py-1.5 shadow-[0_0_20px_-4px_rgba(212,165,116,0.35)]">
                      <span className="text-[11px] font-medium tracking-[0.18em] text-[#E8C6A0]">
                        ✦ CAREER JOURNEY
                      </span>
                    </div>

                    {/* Main Heading */}
                    <h3 className="mt-6 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-[#F5F0E8] sm:text-4xl lg:text-[2.65rem]">
                      A new chapter is
                      <br />
                      <span className="bg-gradient-to-r from-[#F3D9B5] via-[#D4A574] to-[#C28D56] bg-clip-text text-transparent">
                        taking shape.
                      </span>
                    </h3>

                    {/* Description */}
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A5A5A5] sm:text-base">
                      Professional highlights will be shared here soon.
                    </p>

                    {/* CTA + Social Links */}
                    <div className="mt-8 flex flex-wrap items-center gap-3.5">
                      <button
                        type="button"
                        onClick={handleNotifyClick}
                        className="group inline-flex items-center gap-2 rounded-full border border-[#E8C6A0]/45 bg-gradient-to-r from-[#D4A574] to-[#B9854E] px-5 py-2.5 text-sm font-semibold text-[#101010] shadow-[0_8px_24px_-6px_rgba(212,165,116,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-6px_rgba(232,198,160,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C6A0]"
                      >
                        {notified ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <Bell className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
                        )}
                        <span>{notified ? 'Opening Contact' : 'Notify when live'}</span>
                      </button>

                      {socialLinks.length > 0 && (
                        <div className="flex items-center gap-2.5">
                          {socialLinks.map(({ label, href, icon: Icon }) => (
                            <a
                              key={label}
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={label}
                              title={label}
                              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A574]/25 bg-[#101010]/60 text-[#A5A5A5] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E8C6A0]/60 hover:bg-[#D4A574]/15 hover:text-[#E8C6A0] hover:shadow-[0_6px_18px_-4px_rgba(212,165,116,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A574]/70"
                            >
                              <Icon className="h-4 w-4" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right-Side Visual */}
                  <div className="lg:col-span-6">
                    <ComingSoonIllustration prefersReduced={prefersReduced} />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
