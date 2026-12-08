import React, { useState } from 'react';
import { Code2, LayoutDashboard, PieChart, SearchCode } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';

const ICON_MAP = {
  Code2,
  SearchCode,
  PieChart,
  LayoutDashboard,
};

const CHART_COLORS = ['#06b6d4', '#8b5cf6', '#d946ef', '#6366f1'];

export default function SkillsSection() {
  const [ref, isVisible] = useRevealOnScroll();
  const [selectedDomain, setSelectedDomain] = useState('all');
  const [chartType, setChartType] = useState('bar');

  const visibleCategories =
    selectedDomain === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedDomain);

  const domainDistribution = SKILL_CATEGORIES.map((category) => ({
    domain: category.title,
    shortDomain: category.title
      .replace('Business Intelligence', 'BI')
      .replace('Data Visualization', 'Data Viz'),
    count: category.skills.length,
  }));

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeading
          badge="Technical Skills"
          title="Analytics Stack &"
          highlight="Core Capabilities"
          subtitle="Hands-on tools and analytical methods spanning data collection, SQL querying, Python analysis, and business intelligence."
        />

        {/* Domain Filter Tabs */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedDomain('all')}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
              selectedDomain === 'all'
                ? 'btn-gradient'
                : 'border border-slate-200 bg-white/80 text-slate-700 hover:border-purple-400/50 dark:border-purple-400/20 dark:bg-navy-900/70 dark:text-slate-300'
            }`}
          >
            All Domains
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedDomain(cat.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                selectedDomain === cat.id
                  ? 'btn-gradient'
                  : 'border border-slate-200 bg-white/80 text-slate-700 hover:border-purple-400/50 dark:border-purple-400/20 dark:bg-navy-900/70 dark:text-slate-300'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skill Category Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {visibleCategories.map((category) => {
            const IconComponent = ICON_MAP[category.icon] || Code2;
            const totalSegments = 5;

            return (
              <SpotlightCard
                key={category.id}
                as="article"
                className="group flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/45 sm:p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${category.accent} text-white shadow-lg shadow-purple-500/25 transition-transform duration-300 group-hover:scale-105`}
                      >
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                          {category.title}
                        </h3>
                        <span className="text-xs font-semibold text-purple-600 dark:text-cyan-300">
                          {category.badgeText}
                        </span>
                      </div>
                    </div>

                    <span className="rounded-full border border-slate-200 bg-slate-100/80 px-2.5 py-1 font-mono text-xs font-semibold tabular-nums text-slate-700 dark:border-purple-400/20 dark:bg-navy-950/70 dark:text-slate-300">
                      {category.skills.length}{' '}
                      {category.skills.length === 1 ? 'Skill' : 'Skills'}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {category.description}
                  </p>

                  {/* Skill List with Clean Progress-Style Focus Indicators (no invented percentages) */}
                  <div className="mt-6 space-y-3">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="rounded-2xl border border-slate-200/80 bg-slate-50/75 p-3.5 transition-all duration-200 hover:border-purple-400/40 dark:border-purple-400/15 dark:bg-navy-950/65"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-slate-900 dark:text-white">
                            {skill.name}
                          </span>
                          <span className="rounded-md bg-purple-500/10 px-2 py-0.5 text-[11px] font-medium text-purple-700 dark:text-purple-200">
                            {skill.tag}
                          </span>
                        </div>
                        <div
                          className="mt-2.5 grid grid-cols-5 gap-1.5"
                          aria-hidden="true"
                        >
                          {Array.from({ length: totalSegments }).map((_, idx) => (
                            <span
                              key={idx}
                              className={`h-1.5 rounded-full transition-all duration-300 ${
                                idx < category.focusSegments
                                  ? `bg-gradient-to-r ${category.accent} opacity-90 group-hover:opacity-100`
                                  : 'bg-slate-200 dark:bg-navy-800'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Factual Recharts Skill Domain Overview with Bar / Radar Switcher */}
        <SpotlightCard className="mt-8 rounded-3xl p-6 sm:p-7">
          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Skill Coverage by Analytics Domain
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Visual distribution of listed technical skills across each focus area
              </p>
            </div>
            <div className="inline-flex w-fit rounded-xl border border-slate-200 bg-white/80 p-1 text-xs dark:border-purple-400/20 dark:bg-navy-950/80">
              <button
                type="button"
                onClick={() => setChartType('bar')}
                className={`rounded-lg px-3 py-1 font-semibold transition ${
                  chartType === 'bar'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                Bar Chart
              </button>
              <button
                type="button"
                onClick={() => setChartType('radar')}
                className={`rounded-lg px-3 py-1 font-semibold transition ${
                  chartType === 'radar'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                Radar View
              </button>
            </div>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              {chartType === 'bar' ? (
                <BarChart
                  data={domainDistribution}
                  layout="vertical"
                  margin={{ top: 5, right: 24, left: 20, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(148, 163, 184, 0.16)"
                    horizontal={false}
                  />
                  <XAxis
                    type="number"
                    allowDecimals={false}
                    tick={{ fontSize: 12, fill: '#94a3b8' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="domain"
                    width={145}
                    tick={{ fontSize: 12, fill: '#94a3b8' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(139, 92, 246, 0.08)' }}
                    contentStyle={{
                      backgroundColor: '#0f1636',
                      borderColor: 'rgba(139, 92, 246, 0.35)',
                      borderRadius: '0.75rem',
                      color: '#f8fafc',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="count" name="Skills Listed" radius={[0, 8, 8, 0]} barSize={24}>
                    {domainDistribution.map((entry, idx) => (
                      <Cell key={entry.domain} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              ) : (
                <RadarChart data={domainDistribution} outerRadius="72%">
                  <PolarGrid stroke="rgba(148, 163, 184, 0.2)" />
                  <PolarAngleAxis
                    dataKey="shortDomain"
                    tick={{ fontSize: 12, fill: '#94a3b8' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f1636',
                      borderColor: 'rgba(139, 92, 246, 0.35)',
                      borderRadius: '0.75rem',
                      color: '#f8fafc',
                      fontSize: '12px',
                    }}
                  />
                  <Radar
                    name="Skills Listed"
                    dataKey="count"
                    stroke="#a78bfa"
                    fill="#8b5cf6"
                    fillOpacity={0.45}
                  />
                </RadarChart>
              )}
            </ResponsiveContainer>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
