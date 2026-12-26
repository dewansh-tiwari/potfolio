import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const { personal } = portfolioData;
  const formRef = useRef(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const hasRealEmail =
    Boolean(personal.email) && !personal.email.includes('example.com');

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a short subject.';
    if (form.message.trim().length < 15) {
      next.message = 'Please write at least 15 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored cleanly
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    setStatus({ state: 'submitting', message: '' });

    if (!serviceId || !templateId || !publicKey) {
      setTimeout(() => {
        setStatus({
          state: 'success',
          message:
            'Message validated! Add your EmailJS keys in .env to enable live inbox delivery, or email directly using the address on the left.',
        });
        setForm(INITIAL_FORM);
      }, 450);
      return;
    }

    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, { publicKey });
      setStatus({
        state: 'success',
        message: 'Thank you for reaching out. Your message has been sent successfully.',
      });
      setForm(INITIAL_FORM);
    } catch {
      setStatus({
        state: 'error',
        message:
          'Could not send the message right now. Please try emailing directly instead.',
      });
    }
  };

  return (
    <section
      id="contact"
      className="bg-white py-16 dark:bg-[#0B0E17] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Get in touch."
            description="Open to software engineering internships, entry-level roles, freelance work, and technical collaborations."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="space-y-6 lg:col-span-5">
            {hasRealEmail ? (
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-[#293444] dark:bg-[#131B26]">
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#FB923C]">
                  Direct Email
                </p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${personal.email}`}
                    className="truncate font-display text-base font-semibold text-slate-900 hover:text-[#FB923C] dark:text-[#F1F5F9] dark:hover:text-[#FB923C]"
                  >
                    {personal.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-900 dark:border-[#293444] dark:bg-[#182230] dark:text-[#9CA3AF] dark:hover:border-[#FB923C]/50 dark:hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-[#9CA3AF]">
                  Usually responds within 24–48 hours for internship, hiring, or project inquiries.
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-[#293444] dark:bg-[#131B26]">
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#FB923C]">
                  Availability
                </p>
                <p className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-[#F1F5F9]">
                  {personal.availability}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-[#9CA3AF]">
                  Send a message using the form or connect directly on LinkedIn or GitHub. Usually responds within 24–48 hours.
                </p>
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={personal.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-medium text-slate-900 transition-colors hover:border-slate-400 dark:border-[#293444] dark:bg-[#131B26] dark:text-[#F1F5F9] dark:hover:border-[#FB923C]/50"
              >
                <span className="inline-flex items-center gap-3">
                  <Linkedin className="h-4 w-4 text-[#FB923C]" />
                  LinkedIn Profile
                </span>
                <span className="font-mono text-xs text-slate-400 dark:text-[#9CA3AF]">
                  Connect ↗
                </span>
              </a>

              <a
                href={personal.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-medium text-slate-900 transition-colors hover:border-slate-400 dark:border-[#293444] dark:bg-[#131B26] dark:text-[#F1F5F9] dark:hover:border-[#EA580C]/50"
              >
                <span className="inline-flex items-center gap-3">
                  <Github className="h-4 w-4 text-[#EA580C]" />
                  GitHub Repositories
                </span>
                <span className="font-mono text-xs text-slate-400 dark:text-[#9CA3AF]">
                  Explore ↗
                </span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-subtle dark:border-[#293444] dark:bg-[#131B26] sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-[#F1F5F9]"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Your name"
                    className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FB923C]/30 dark:bg-[#182230] dark:text-[#F1F5F9] ${
                      errors.name
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-300 focus:border-[#FB923C] dark:border-[#293444]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-[#F1F5F9]"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@company.com"
                    className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FB923C]/30 dark:bg-[#182230] dark:text-[#F1F5F9] ${
                      errors.email
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-300 focus:border-[#FB923C] dark:border-[#293444]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="subject"
                  className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-[#F1F5F9]"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  placeholder="Internship opportunity, collaboration, or question"
                  className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FB923C]/30 dark:bg-[#182230] dark:text-[#F1F5F9] ${
                    errors.subject
                      ? 'border-red-400 focus:border-red-500'
                      : 'border-slate-300 focus:border-[#FB923C] dark:border-[#293444]'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-red-400">{errors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-[#F1F5F9]"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Share a brief note about the role, project, or how I can help..."
                  className={`w-full resize-y rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FB923C]/30 dark:bg-[#182230] dark:text-[#F1F5F9] ${
                    errors.message
                      ? 'border-red-400 focus:border-red-500'
                      : 'border-slate-300 focus:border-[#FB923C] dark:border-[#293444]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-400">{errors.message}</p>
                )}
              </div>

              {status.state !== 'idle' && status.message && (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border p-3 text-xs leading-relaxed ${
                    status.state === 'error'
                      ? 'border-red-500/40 bg-red-500/10 text-red-300'
                      : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  }`}
                >
                  {status.state === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <div className="mt-6 flex items-center justify-end">
                <button
                  type="submit"
                  disabled={status.state === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {status.state === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
