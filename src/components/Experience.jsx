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
      className="relative mx-auto flex h-[300px] w-full max-w-[420px] items-center justify-center select-none sm:h-[340px]"
      role="img"
      aria-label="3D vintage flip calendar displaying Coming Soon beside a golden hourglass"
    >
      {/* Seamless warm ambient spotlight */}
      <div
        className="pointer-events-none absolute inset-0 rounded-full opacity-90"
        style={{
          background:
            'radial-gradient(circle at 52% 48%, rgba(212, 165, 116, 0.22) 0%, rgba(232, 198, 160, 0.08) 38%, rgba(28, 27, 25, 0) 72%)',
        }}
        aria-hidden="true"
      />

      {/* Constellation decorative lines & star nodes */}
      <svg
        viewBox="0 0 420 340"
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="url(#constellationGrad)" strokeWidth="0.9" strokeOpacity="0.45">
          <path d="M46 72 L104 44 L168 64" />
          <path d="M266 48 L338 72 L374 134" />
          <path d="M40 246 L94 276 L154 258" />
          <path d="M306 274 L362 246 L382 192" />
          <path d="M104 44 L86 112" strokeDasharray="3 4" />
          <path d="M338 72 L308 124" strokeDasharray="3 4" />
        </g>

        {/* Constellation nodes */}
        {[
          { cx: 46, cy: 72, r: 2.2 },
          { cx: 104, cy: 44, r: 2.8 },
          { cx: 168, cy: 64, r: 1.8 },
          { cx: 266, cy: 48, r: 2 },
          { cx: 338, cy: 72, r: 2.8 },
          { cx: 374, cy: 134, r: 2 },
          { cx: 40, cy: 246, r: 2 },
          { cx: 94, cy: 276, r: 2.5 },
          { cx: 362, cy: 246, r: 2.2 },
        ].map((node, i) => (
          <g key={i}>
            <circle cx={node.cx} cy={node.cy} r={node.r * 2.4} fill="#D4A574" fillOpacity="0.14" />
            <circle cx={node.cx} cy={node.cy} r={node.r} fill="#E8C6A0" fillOpacity="0.85" />
          </g>
        ))}

        <defs>
          <linearGradient id="constellationGrad" x1="0" y1="0" x2="420" y2="340" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D4A574" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#E8C6A0" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#D4A574" stopOpacity="0.15" />
          </linearGradient>
        </defs>
      </svg>

      {/* Subtle floating golden particles */}
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full bg-[#E8C6A0]"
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

      {/* Composition container: Vintage Flip Calendar + Golden Hourglass */}
      <div className="relative flex items-end justify-center gap-3 sm:gap-5">
        {/* Vintage Flip Calendar */}
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, -7, 0] }}
          transition={
            prefersReduced
              ? undefined
              : { duration: 6, repeat: Infinity, ease: 'easeInOut' }
          }
          className="relative z-10"
        >
          {/* Soft contact shadow */}
          <div
            className="pointer-events-none absolute -bottom-5 left-1/2 h-5 w-[88%] -translate-x-1/2 rounded-full bg-black/75 blur-md"
            aria-hidden="true"
          />

          {/* Metallic bronze calendar rings */}
          <div
            className="relative z-20 mx-auto -mb-3.5 flex w-[138px] justify-between px-4 sm:w-[156px]"
            aria-hidden="true"
          >
            {[0, 1, 2].map((ring) => (
              <div
                key={ring}
                className="relative h-7 w-3.5 rounded-full border border-[#E8C6A0]/60 shadow-[0_3px_8px_rgba(0,0,0,0.75)]"
                style={{
                  background:
                    'linear-gradient(135deg, #F3D9B5 0%, #D4A574 42%, #6E4A28 85%, #3B2714 100%)',
                }}
              >
                <div className="absolute inset-x-[3px] top-[3px] bottom-[5px] rounded-full bg-[#1C1B19]/90" />
              </div>
            ))}
          </div>

          {/* Calendar body with stacked card depth */}
          <div className="relative w-[176px] sm:w-[198px]">
            {/* Back stacked pages for 3D depth */}
            <div
              className="absolute inset-x-1.5 -bottom-2 h-full rounded-2xl border border-[#D4A574]/20 bg-[#141311] shadow-lg"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0.5 -bottom-1 h-full rounded-2xl border border-[#D4A574]/25 bg-[#191714]"
              aria-hidden="true"
            />

            {/* Main flip calendar face */}
            <div
              className="relative overflow-hidden rounded-2xl border border-[#D4A574]/40 shadow-[0_20px_45px_-12px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(232,198,160,0.28)]"
              style={{
                background:
                  'linear-gradient(165deg, #2B2620 0%, #1C1B19 52%, #131210 100%)',
              }}
            >
              {/* Top metallic bronze header bar */}
              <div
                className="flex h-7 items-center justify-center border-b border-[#D4A574]/25 px-3"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(130,89,48,0.35) 0%, rgba(212,165,116,0.28) 50%, rgba(130,89,48,0.35) 100%)',
                }}
              >
                <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.26em] text-[#E8C6A0]/85">
                  Status
                </span>
              </div>

              {/* Split-flap display */}
              <div className="relative px-4 py-6 text-center sm:px-5 sm:py-7">
                {/* Side hinge notches */}
                <span
                  className="absolute left-0 top-1/2 h-3.5 w-1.5 -translate-y-1/2 rounded-r bg-[#0B0A09] ring-1 ring-[#D4A574]/25"
                  aria-hidden="true"
                />
                <span
                  className="absolute right-0 top-1/2 h-3.5 w-1.5 -translate-y-1/2 rounded-l bg-[#0B0A09] ring-1 ring-[#D4A574]/25"
                  aria-hidden="true"
                />

                {/* Top flap: COMING */}
                <p className="font-serif text-xl font-semibold tracking-[0.18em] text-[#F5F0E8] drop-shadow-[0_2px_6px_rgba(0,0,0,0.7)] sm:text-2xl">
                  COMING
                </p>

                {/* Split-flap crease */}
                <div
                  className="my-2.5 h-[1.5px] w-full bg-gradient-to-r from-transparent via-black/90 to-transparent shadow-[0_1px_0_rgba(232,198,160,0.16)]"
                  aria-hidden="true"
                />

                {/* Bottom flap: SOON */}
                <p className="bg-gradient-to-r from-[#F5E0C3] via-[#D4A574] to-[#E8C6A0] bg-clip-text font-serif text-xl font-semibold tracking-[0.24em] text-transparent sm:text-2xl">
                  SOON
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Realistic Golden Hourglass */}
        <div className="relative z-20 -ml-2 mb-1 sm:ml-0">
          {/* Hourglass contact shadow */}
          <div
            className="pointer-events-none absolute -bottom-4 left-1/2 h-4 w-20 -translate-x-1/2 rounded-full bg-black/75 blur-md"
            aria-hidden="true"
          />

          <svg
            viewBox="0 0 110 175"
            className="h-[145px] w-[92px] drop-shadow-[0_14px_24px_rgba(0,0,0,0.75)] sm:h-[168px] sm:w-[106px]"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="goldMetal" x1="0" y1="0" x2="110" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#6E4A28" />
                <stop offset="28%" stopColor="#E8C6A0" />
                <stop offset="55%" stopColor="#D4A574" />
                <stop offset="82%" stopColor="#8C5E34" />
                <stop offset="100%" stopColor="#4A3018" />
              </linearGradient>

              <linearGradient id="pillarGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#7C532C" />
                <stop offset="45%" stopColor="#F3D9B5" />
                <stop offset="100%" stopColor="#5C3C1E" />
              </linearGradient>

              <linearGradient id="glassTint" x1="25" y1="22" x2="85" y2="152" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#E8C6A0" stopOpacity="0.22" />
                <stop offset="50%" stopColor="#D4A574" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#E8C6A0" stopOpacity="0.18" />
              </linearGradient>

              <linearGradient id="sandGrad" x1="55" y1="45" x2="55" y2="152" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F5DFC0" />
                <stop offset="50%" stopColor="#D4A574" />
                <stop offset="100%" stopColor="#9A6B3B" />
              </linearGradient>
            </defs>

            {/* Back pillars */}
            <rect x="20" y="20" width="3.5" height="135" rx="1.75" fill="url(#pillarGrad)" opacity="0.65" />
            <rect x="86.5" y="20" width="3.5" height="135" rx="1.75" fill="url(#pillarGrad)" opacity="0.65" />

            {/* Glass bulbs */}
            <path
              d="M28 24 C28 54, 48 76, 52 87 C48 98, 28 120, 28 151 L82 151 C82 120, 62 98, 58 87 C62 76, 82 54, 82 24 Z"
              fill="url(#glassTint)"
              stroke="#E8C6A0"
              strokeOpacity="0.35"
              strokeWidth="1.2"
            />

            {/* Upper sand chamber */}
            <path
              d="M36 52 C42 66, 50 77, 54 84 L56 84 C60 77, 68 66, 74 52 C65 55, 45 55, 36 52 Z"
              fill="url(#sandGrad)"
              opacity="0.92"
            />

            {/* Falling sand stream */}
            <line
              x1="55"
              y1="85"
              x2="55"
              y2="136"
              stroke="#F3D9B5"
              strokeWidth="1.4"
              strokeDasharray="2 2"
              opacity="0.85"
            />

            {/* Lower sand mound */}
            <path
              d="M31 150 C34 137, 45 128, 55 128 C65 128, 76 137, 79 150 Z"
              fill="url(#sandGrad)"
            />

            {/* Glass specular reflection */}
            <path
              d="M34 32 C34 52, 46 70, 51 82"
              stroke="#FFFFFF"
              strokeOpacity="0.32"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M34 143 C34 126, 44 108, 50 96"
              stroke="#FFFFFF"
              strokeOpacity="0.22"
              strokeWidth="1.3"
              strokeLinecap="round"
            />

            {/* Front pillars */}
            <rect x="13" y="20" width="4.5" height="135" rx="2.25" fill="url(#pillarGrad)" />
            <rect x="92.5" y="20" width="4.5" height="135" rx="2.25" fill="url(#pillarGrad)" />

            {/* Top bronze/gold cap */}
            <rect x="10" y="10" width="90" height="7" rx="3.5" fill="url(#goldMetal)" />
            <rect x="15" y="17" width="80" height="5" rx="2" fill="url(#goldMetal)" opacity="0.9" />

            {/* Bottom bronze/gold base */}
            <rect x="15" y="153" width="80" height="5" rx="2" fill="url(#goldMetal)" opacity="0.9" />
            <rect x="10" y="158" width="90" height="8" rx="4" fill="url(#goldMetal)" />
          </svg>
        </div>
      </div>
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
