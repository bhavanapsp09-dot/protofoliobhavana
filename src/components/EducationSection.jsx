import React from 'react';
import { Award, Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';

export default function EducationSection() {
  const [ref, isVisible] = useRevealOnScroll();

  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeading
          badge="Education"
          title="Academic"
          highlight="Timeline"
          subtitle="Structured academic progression in Information Technology, Mathematics, and foundational sciences."
        />

        <div className="relative mt-10">
          {/* Glowing Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-5 top-2 w-0.5 bg-gradient-to-b from-cyan-400 via-purple-500 to-indigo-600 shadow-[0_0_14px_rgba(139,92,246,0.5)] sm:left-8"
          />

          <div className="space-y-8">
            {EDUCATION_DATA.map((edu, index) => (
              <div key={edu.id} className="relative pl-14 sm:pl-20">
                {/* Timeline Marker */}
                <div className="absolute left-1.5 top-5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-purple-400 bg-white text-purple-600 shadow-lg shadow-purple-500/30 dark:bg-navy-950 dark:text-cyan-300 sm:left-3.5 sm:h-9 sm:w-9">
                  <GraduationCap className="h-4 w-4" />
                </div>

                <SpotlightCard
                  as="article"
                  className="rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/45 sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 tabular-nums">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-700 dark:text-purple-300">
                      <Calendar className="h-3.5 w-3.5" />
                      {edu.period}
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                      <Award className="h-3.5 w-3.5" />
                      {edu.score}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                    {edu.degree}
                  </h3>

                  <p className="mt-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 sm:text-base">
                    {edu.institution}
                  </p>

                  <p className="mt-3 font-mono text-xs font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {edu.level} • Milestone {EDUCATION_DATA.length - index}
                  </p>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
