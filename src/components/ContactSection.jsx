import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { CONTACT_DATA } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

export default function ContactSection() {
  const [ref, isVisible] = useRevealOnScroll();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (e, field, value) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!formData.email.trim() || !EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    const isConfigured =
      serviceId &&
      templateId &&
      publicKey &&
      !serviceId.startsWith('your_') &&
      !templateId.startsWith('your_') &&
      !publicKey.startsWith('your_');

    if (!isConfigured) {
      setStatus({
        type: 'error',
        message:
          'Email service is not configured yet (missing EmailJS environment variables). Please use the direct email link below or configure VITE_EMAILJS_* variables in .env.',
      });
      return;
    }

    setStatus({ type: 'submitting', message: 'Sending your message...' });

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name.trim(),
          from_email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          to_name: CONTACT_DATA.name,
        },
        { publicKey }
      );

      setStatus({
        type: 'success',
        message:
          'Thank you! Your message has been sent successfully. I will get back to you soon.',
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setStatus({
        type: 'error',
        message:
          error?.text ||
          'Failed to send message via EmailJS. Please verify your EmailJS configuration or contact directly via email.',
      });
    }
  };

  const mailtoFallbackHref = `mailto:${CONTACT_DATA.email}?subject=${encodeURIComponent(
    formData.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    formData.message
      ? `Hi ${CONTACT_DATA.name},\n\n${formData.message}\n\nRegards,\n${formData.name} (${formData.email})`
      : ''
  )}`;

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeading
          badge="Contact"
          title="Let's Connect &"
          highlight="Collaborate"
          subtitle="Open to entry-level Data Analyst, Junior Data Analyst, Business Intelligence, and Python-focused roles."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Details Panel */}
          <SpotlightCard className="flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Contact Information
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Feel free to reach out for Data Analyst fresher opportunities,
                interview scheduling, or project discussions.
              </p>

              <div className="mt-7 space-y-3.5">
                <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/75 p-4 dark:border-purple-400/15 dark:bg-navy-950/60">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-600 dark:text-cyan-300">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Name
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">
                      {CONTACT_DATA.name}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/75 p-4 dark:border-purple-400/15 dark:bg-navy-950/60">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-600 dark:text-cyan-300">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                      {CONTACT_DATA.location}
                    </p>
                  </div>
                </div>

                <a
                  href={`mailto:${CONTACT_DATA.email}`}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/75 p-4 transition hover:border-purple-500/45 dark:border-purple-400/15 dark:bg-navy-950/60"
                >
                  <div className="flex min-w-0 items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-600 dark:text-cyan-300">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Email
                      </p>
                      <p className="mt-0.5 truncate text-sm font-semibold text-purple-700 dark:text-purple-200">
                        {CONTACT_DATA.email}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => handleCopy(e, 'email', CONTACT_DATA.email)}
                    aria-label="Copy email address"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-slate-500 transition hover:text-purple-600 dark:border-purple-400/20 dark:bg-navy-900 dark:text-slate-300 dark:hover:text-cyan-300"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </a>

                <a
                  href={CONTACT_DATA.phoneHref}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/75 p-4 transition hover:border-purple-500/45 dark:border-purple-400/15 dark:bg-navy-950/60"
                >
                  <div className="flex min-w-0 items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-600 dark:text-cyan-300">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Phone
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                        {CONTACT_DATA.phone}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => handleCopy(e, 'phone', CONTACT_DATA.phone)}
                    aria-label="Copy phone number"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-slate-500 transition hover:text-purple-600 dark:border-purple-400/20 dark:bg-navy-900 dark:text-slate-300 dark:hover:text-cyan-300"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </a>

                <a
                  href={CONTACT_DATA.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/75 p-4 transition hover:border-purple-500/45 dark:border-purple-400/15 dark:bg-navy-950/60"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-600 dark:text-cyan-300">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      LinkedIn
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-purple-700 dark:text-cyan-300">
                      {CONTACT_DATA.linkedinLabel}
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </SpotlightCard>

          {/* Contact Form Panel */}
          <SpotlightCard className="rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Send a Message
            </h3>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              Complete the form below to send an email directly to Nammi Bhavana.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-slate-300 bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-purple-500 focus:ring-4 focus:ring-purple-500/15 dark:border-purple-400/25 dark:bg-navy-950/80 dark:text-white"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-rose-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-slate-300 bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-purple-500 focus:ring-4 focus:ring-purple-500/15 dark:border-purple-400/25 dark:bg-navy-950/80 dark:text-white"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-rose-500">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Data Analyst Opportunity / Project Inquiry"
                  className="w-full rounded-xl border border-slate-300 bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-purple-500 focus:ring-4 focus:ring-purple-500/15 dark:border-purple-400/25 dark:bg-navy-950/80 dark:text-white"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs font-medium text-rose-500">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full resize-y rounded-xl border border-slate-300 bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-purple-500 focus:ring-4 focus:ring-purple-500/15 dark:border-purple-400/25 dark:bg-navy-950/80 dark:text-white"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-medium text-rose-500">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback Banner */}
              {status.type === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="space-y-3 rounded-2xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-200"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                    <span>{status.message}</span>
                  </div>
                  <a
                    href={mailtoFallbackHref}
                    className="inline-flex items-center gap-2 rounded-xl border border-rose-400/40 bg-white/80 px-3.5 py-2 text-xs font-semibold text-rose-700 transition hover:bg-white dark:bg-navy-950/70 dark:text-rose-200"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Open Email Client ({CONTACT_DATA.email})</span>
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={status.type === 'submitting'}
                className="btn-gradient inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {status.type === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
