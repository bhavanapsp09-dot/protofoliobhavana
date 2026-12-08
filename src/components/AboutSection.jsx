import React, { useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  Database,
  GraduationCap,
  LineChart,
  Workflow,
} from 'lucide-react';
import { ABOUT_DATA } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';

const ICON_MAP = {
  GraduationCap,
  LineChart,
  Database,
  BarChart3,
};

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Data Collection & SQL',
    detail:
      'Extracting structured and raw records via MySQL queries, relational joins, and Python web scraping (BeautifulSoup & Requests).',
  },
  {
    step: '02',
    title: 'Cleaning & ETL',
    detail:
      'Handling missing values, standardizing schemas, and transforming datasets using Pandas, NumPy, and Power BI ETL workflows.',
  },
  {
    step: '03',
    title: 'Exploratory Analysis',
    detail:
      'Uncovering patterns, distributions, and statistical relationships using Exploratory Data Analysis in Python.',
  },
  {
    step: '04',
    title: 'BI & Visual Storytelling',
    detail:
      'Building interactive Power BI, Tableau, Matplotlib, and Seaborn visuals with KPI reporting for business decisions.',
  },
];

export default function AboutSection() {
  const [ref, isVisible] = useRevealOnScroll();
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeading
          badge="About Me"
          title="Turning Data Curiosity Into"
          highlight="Actionable Clarity"
          subtitle="Aspiring Data Analyst & Information Technology graduate focused on clean data pipelines, SQL querying, and decision-ready BI dashboards."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Narrative + Interactive Workflow Bento */}
          <SpotlightCard className="rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div className="mb-6 flex items-center justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-purple-400/15">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 text-purple-600 dark:text-cyan-300">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Profile Overview
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Visakhapatnam, India • B.Tech IT Graduate
                  </p>
                </div>
              </div>
              <span className="hidden rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-purple-700 dark:text-purple-300 sm:inline-flex">
                Data-Driven Mindset
              </span>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {ABOUT_DATA.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Interactive Data Workflow Strip */}
            <div className="mt-7 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-purple-400/15 dark:bg-navy-950/60">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                <Workflow className="h-4 w-4 text-purple-500 dark:text-cyan-400" />
                <span>Analytical Approach</span>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {WORKFLOW_STEPS.map((item, idx) => (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`rounded-xl border px-3 py-2 text-left transition-all ${
                      activeStep === idx
                        ? 'border-purple-500/60 bg-gradient-to-br from-indigo-600/15 to-purple-600/20 text-purple-700 shadow-sm dark:text-white'
                        : 'border-slate-200/80 bg-white/70 text-slate-600 hover:border-purple-400/40 dark:border-purple-400/10 dark:bg-navy-900/60 dark:text-slate-400'
                    }`}
                  >
                    <span className="block font-mono text-[10px] font-bold text-purple-500 dark:text-cyan-400">
                      STEP {item.step}
                    </span>
                    <span className="mt-0.5 block text-xs font-semibold">
                      {item.title}
                    </span>
                  </button>
                ))}
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                {WORKFLOW_STEPS[activeStep].detail}
              </p>
            </div>
          </SpotlightCard>

          {/* 4 Professional Highlight Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {ABOUT_DATA.highlights.map((item, index) => {
              const IconComponent = ICON_MAP[item.icon] || LineChart;
              return (
                <SpotlightCard
                  key={item.title}
                  style={{ transitionDelay: `${index * 60}ms` }}
                  className="group flex items-start gap-4 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/45"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600/15 via-purple-600/20 to-cyan-500/15 text-purple-600 ring-1 ring-purple-500/20 transition-transform duration-300 group-hover:scale-110 dark:text-cyan-300">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      {item.subtitle}
                    </p>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
