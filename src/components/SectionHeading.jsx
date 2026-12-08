import React from 'react';

export default function SectionHeading({ badge, title, highlight, subtitle }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      {badge && (
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-500/25 bg-purple-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-300">
          <span className="h-1.5 w-1.5 rounded-full bg-purple-500 dark:bg-cyan-400" />
          {badge}
        </span>
      )}
      <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        {title}{' '}
        {highlight && <span className="gradient-text-light-aware">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
