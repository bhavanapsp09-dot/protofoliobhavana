import React from 'react';
import { BarChart2, Linkedin, Mail, Phone } from 'lucide-react';
import { CONTACT_DATA, NAV_LINKS } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-white/70 backdrop-blur-xl dark:border-purple-400/15 dark:bg-navy-950/90">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3 md:items-center">
          {/* Brand */}
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 text-white">
                <BarChart2 className="h-5 w-5" />
              </span>
              <span className="text-base font-extrabold tracking-wider text-slate-900 dark:text-white">
                NAMMI BHAVANA
              </span>
            </a>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Aspiring Data Analyst &amp; Information Technology Graduate. Turning Raw Data
              into Meaningful Insights.
            </p>
          </div>

          {/* Quick Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 md:justify-center"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-xs font-medium text-slate-600 transition hover:text-purple-600 dark:text-slate-400 dark:hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Direct Links */}
          <div className="flex items-center gap-3 md:justify-end">
            <a
              href={`mailto:${CONTACT_DATA.email}`}
              aria-label="Email Nammi Bhavana"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-100/80 text-slate-700 transition hover:border-purple-500/50 hover:text-purple-600 dark:border-purple-400/20 dark:bg-navy-900 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={CONTACT_DATA.phoneHref}
              aria-label="Call Nammi Bhavana"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-100/80 text-slate-700 transition hover:border-purple-500/50 hover:text-purple-600 dark:border-purple-400/20 dark:bg-navy-900 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={CONTACT_DATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Nammi Bhavana LinkedIn Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-100/80 text-slate-700 transition hover:border-purple-500/50 hover:text-purple-600 dark:border-purple-400/20 dark:bg-navy-900 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200/80 pt-6 text-center text-xs text-slate-500 dark:border-purple-400/15 dark:text-slate-400">
          &copy; {currentYear} {CONTACT_DATA.name}. Built with React, Tailwind CSS, and Recharts.
        </div>
      </div>
    </footer>
  );
}
