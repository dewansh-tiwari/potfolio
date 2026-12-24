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
  const [copied, setCopied] = useState(false);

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

    // If EmailJS credentials aren't configured yet, give transparent feedback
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
      className="bg-white py-16 dark:bg-[#09090B] sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="10"
            eyebrow="Contact"
            title="Let’s build something meaningful."
            description="Open to discussing software engineering internships, campus placement roles, collaborative projects, or technical questions."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Direct contact details */}
          <Reveal className="space-y-6 lg:col-span-5">
            <div className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-6 dark:border-zinc-800 dark:bg-zinc-900/60">
              <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                Direct Email
              </p>
              <div className="mt-2 flex items-center justify-between gap-2">
                <a
                  href={`mailto:${personal.email}`}
                  className="truncate font-display text-base font-semibold text-zinc-900 hover:text-zinc-800 dark:text-white dark:hover:text-zinc-200"
                >
                  {personal.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-900 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-500"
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
              <p className="mt-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                Usually responds within 24–48 hours for internship, hiring, or project inquiries.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={personal.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-4 py-3.5 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-100 dark:hover:border-zinc-200"
              >
                <span className="inline-flex items-center gap-3">
                  <Linkedin className="h-4 w-4 text-zinc-900 dark:text-zinc-200" />
                  LinkedIn Profile
                </span>
                <span className="font-mono text-xs text-zinc-400">Connect ↗</span>
              </a>

              <a
                href={personal.social.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-4 py-3.5 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-100 dark:hover:border-zinc-200"
              >
                <span className="inline-flex items-center gap-3">
                  <Github className="h-4 w-4 text-zinc-900 dark:text-zinc-200" />
                  GitHub Repositories
                </span>
                <span className="font-mono text-xs text-zinc-400">Explore ↗</span>
              </a>
            </div>
          </Reveal>

          {/* Contact form */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="rounded-lg border border-zinc-200 bg-white p-6 shadow-subtle dark:border-zinc-800 dark:bg-zinc-900/60 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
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
                    className={`w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/20 dark:bg-zinc-950 dark:text-white ${
                      errors.name
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-zinc-300 focus:border-zinc-900 dark:border-zinc-700'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-500">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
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
                    className={`w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/20 dark:bg-zinc-950 dark:text-white ${
                      errors.email
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-zinc-300 focus:border-zinc-900 dark:border-zinc-700'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="subject"
                  className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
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
                  className={`w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/20 dark:bg-zinc-950 dark:text-white ${
                    errors.subject
                      ? 'border-red-400 focus:border-red-500'
                      : 'border-zinc-300 focus:border-zinc-900 dark:border-zinc-700'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-red-500">{errors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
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
                  className={`w-full resize-y rounded-md border bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/20 dark:bg-zinc-950 dark:text-white ${
                    errors.message
                      ? 'border-red-400 focus:border-red-500'
                      : 'border-zinc-300 focus:border-zinc-900 dark:border-zinc-700'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.message}</p>
                )}
              </div>

              {status.state !== 'idle' && status.message && (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-2.5 rounded-md border p-3 text-xs leading-relaxed ${
                    status.state === 'error'
                      ? 'border-red-200 bg-red-50 text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300'
                      : 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300'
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
                  className="inline-flex items-center gap-2 rounded-md bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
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
