import React, { useEffect, useState } from 'react';
import { BarChart2, Download, Menu, Moon, Sun, X } from 'lucide-react';
import { HERO_DATA, NAV_LINKS } from '../data/portfolioData';

export default function Navbar({ activeSection, theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/85 py-2.5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl dark:border-purple-400/20 dark:bg-navy-950/85 dark:shadow-black/30'
          : 'border-b border-slate-200/50 bg-white/65 py-3.5 backdrop-blur-xl dark:border-purple-400/10 dark:bg-navy-950/65'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Nammi Bhavana Home"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 text-white shadow-md shadow-purple-500/30 transition-all duration-300 group-hover:scale-105 group-hover:shadow-purple-500/50">
            <BarChart2 className="h-5 w-5" />
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-400 dark:border-navy-950" />
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-extrabold tracking-wider text-slate-900 dark:text-white sm:text-base">
              NAMMI BHAVANA
            </span>
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-purple-600 dark:text-cyan-300/90 sm:block">
              Data Analyst Portfolio
            </span>
          </div>
        </a>

        {/* Desktop Pill Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-2xl border border-slate-200/80 bg-slate-100/70 p-1 backdrop-blur-md dark:border-purple-400/15 dark:bg-navy-900/70 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative rounded-xl px-3.5 py-1.5 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-purple-700 shadow-sm dark:bg-gradient-to-r dark:from-indigo-600/35 dark:to-purple-600/35 dark:text-white dark:ring-1 dark:ring-purple-400/30'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="group flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 shadow-sm transition-all duration-300 hover:border-purple-400/50 hover:text-purple-600 dark:border-purple-400/20 dark:bg-navy-900/80 dark:text-slate-200 dark:hover:text-cyan-300"
          >
            <span className="transition-transform duration-300 group-hover:rotate-12">
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </span>
          </button>

          <a
            href={HERO_DATA.resumeUrl}
            download={HERO_DATA.resumeFilename}
            className="btn-gradient hidden items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold sm:inline-flex"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 dark:border-purple-400/20 dark:bg-navy-900/80 dark:text-slate-200 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mt-2 border-t border-slate-200/70 bg-white/95 px-4 py-4 backdrop-blur-2xl dark:border-purple-400/15 dark:bg-navy-950/95 lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={handleLinkClick}
                  className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-purple-500/15 text-purple-700 dark:bg-purple-500/20 dark:text-white'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-navy-850'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href={HERO_DATA.resumeUrl}
              download={HERO_DATA.resumeFilename}
              onClick={handleLinkClick}
              className="btn-gradient mt-3 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
