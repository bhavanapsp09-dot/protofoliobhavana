import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Award,
  BarChart3,
  Briefcase,
  Database,
  Download,
  FolderGit2,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  CERTIFICATIONS_DATA,
  CONTACT_DATA,
  HERO_DATA,
  PROJECTS_DATA,
  SKILL_CATEGORIES,
} from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

const SKILL_COUNT_DATA = SKILL_CATEGORIES.map((cat) => ({
  name: cat.title
    .replace('Business Intelligence', 'BI')
    .replace('Data Visualization', 'Data Viz')
    .replace('Data Analytics', 'Analytics'),
  fullDomain: cat.title,
  skills: cat.skills.length,
}));

const SAMPLE_PIPELINE_DATA = [
  { stage: 'Collect', value: 24 },
  { stage: 'Clean', value: 42 },
  { stage: 'Explore', value: 65 },
  { stage: 'Model', value: 78 },
  { stage: 'Visualize', value: 94 },
];

export default function HeroSection() {
  const [chartMode, setChartMode] = useState('domains');

  const totalListedSkills = SKILL_CATEGORIES.reduce(
    (sum, cat) => sum + cat.skills.length,
    0
  );

  return (
    <section
      id="home"
      className="relative overflow-hidden py-14 sm:py-20 lg:py-24"
    >
      {/* Ambient Gradient Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[28rem] w-[28rem] animate-pulse-glow rounded-full bg-purple-600/20 blur-3xl dark:bg-purple-600/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/6 h-[24rem] w-[24rem] animate-pulse-glow rounded-full bg-cyan-500/15 blur-3xl dark:bg-indigo-600/25"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column: Executive Introduction */}
        <div className="lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to Data Analyst Roles
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-1.5 text-xs font-medium text-purple-700 dark:text-purple-200">
              <MapPin className="h-3.5 w-3.5 text-purple-500 dark:text-cyan-400" />
              {CONTACT_DATA.location}
            </span>
          </div>

          <p className="text-base font-semibold tracking-wide text-purple-600 dark:text-cyan-300 sm:text-lg">
            {HERO_DATA.greeting}
          </p>

          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            <span className="gradient-text-light-aware">{HERO_DATA.name}</span>
          </h1>

          <p className="mt-4 text-base font-semibold text-slate-700 dark:text-slate-200 sm:text-xl">
            {HERO_DATA.role}
          </p>

          <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-indigo-500/25 bg-indigo-500/10 px-4 py-2 font-mono text-xs font-medium text-indigo-700 shadow-sm dark:border-purple-400/25 dark:bg-purple-500/10 dark:text-purple-200 sm:text-sm">
            <Sparkles className="h-4 w-4 shrink-0 text-purple-500 dark:text-cyan-400" />
            <span>{HERO_DATA.tagline}</span>
          </div>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            {HERO_DATA.intro}
          </p>

          {/* 3 Primary Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="btn-gradient inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold sm:text-base"
            >
              <span>View My Projects</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={HERO_DATA.resumeUrl}
              download={HERO_DATA.resumeFilename}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-5 py-3.5 text-sm font-semibold text-slate-800 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-500/50 hover:text-purple-700 hover:shadow-md dark:border-purple-400/30 dark:bg-navy-900/80 dark:text-slate-100 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300 sm:text-base"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-purple-500/30 bg-purple-500/10 px-5 py-3.5 text-sm font-semibold text-purple-700 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-purple-500/20 dark:text-purple-200 sm:text-base"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Core Tool Strip */}
          <div className="mt-9 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="mr-1 font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Stack //
            </span>
            {['Python', 'MySQL', 'Power BI', 'Pandas', 'Tableau', 'Excel'].map(
              (tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-slate-200/90 bg-white/80 px-2.5 py-1 font-mono text-xs text-slate-700 transition hover:-translate-y-0.5 hover:border-purple-400/50 dark:border-purple-400/15 dark:bg-navy-900/80 dark:text-slate-300"
                >
                  {tool}
                </span>
              )
            )}
          </div>
        </div>

        {/* Right Column: Interactive BI Telemetry Dashboard */}
        <div className="lg:col-span-5">
          <SpotlightCard className="animate-float-slow rounded-3xl p-5 sm:p-6">
            {/* Top Window Bar */}
            <div className="mb-5 flex items-center justify-between border-b border-slate-200/80 pb-3.5 dark:border-purple-400/15">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                  analytics_overview.bi
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/25 bg-purple-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-purple-700 dark:text-purple-200">
                <Activity className="h-3 w-3 text-cyan-400" />
                Interactive BI
              </span>
            </div>

            {/* Factual Portfolio KPI Grid */}
            <div className="grid grid-cols-2 gap-3 tabular-nums">
              <div className="group rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3.5 transition-all duration-300 hover:border-purple-400/40 dark:border-purple-400/15 dark:bg-navy-950/65">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>Projects Built</span>
                  <FolderGit2 className="h-4 w-4 text-purple-500 transition-transform group-hover:scale-110" />
                </div>
                <p className="mt-1.5 text-2xl font-extrabold text-slate-900 dark:text-white">
                  {PROJECTS_DATA.length}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  BI, SQL, Scraping &amp; EDA
                </p>
              </div>

              <div className="group rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3.5 transition-all duration-300 hover:border-cyan-400/40 dark:border-purple-400/15 dark:bg-navy-950/65">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>Core Skills</span>
                  <Database className="h-4 w-4 text-cyan-500 transition-transform group-hover:scale-110" />
                </div>
                <p className="mt-1.5 text-2xl font-extrabold text-slate-900 dark:text-white">
                  {totalListedSkills}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Across {SKILL_CATEGORIES.length} skill domains
                </p>
              </div>

              <div className="group rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3.5 transition-all duration-300 hover:border-fuchsia-400/40 dark:border-purple-400/15 dark:bg-navy-950/65">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>Certifications</span>
                  <Award className="h-4 w-4 text-fuchsia-500 transition-transform group-hover:scale-110" />
                </div>
                <p className="mt-1.5 text-2xl font-extrabold text-slate-900 dark:text-white">
                  {CERTIFICATIONS_DATA.length}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Power BI &amp; Python
                </p>
              </div>

              <div className="group rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3.5 transition-all duration-300 hover:border-indigo-400/40 dark:border-purple-400/15 dark:bg-navy-950/65">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>B.Tech IT</span>
                  <Briefcase className="h-4 w-4 text-indigo-500 transition-transform group-hover:scale-110" />
                </div>
                <p className="mt-1.5 text-2xl font-extrabold text-slate-900 dark:text-white">
                  2025
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  JNTU-GV Graduate
                </p>
              </div>
            </div>

            {/* Interactive Chart Panel with 3 Views */}
            <div className="mt-4 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-purple-400/15 dark:bg-navy-950/65">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-purple-500 dark:text-cyan-400" />
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {chartMode === 'domains'
                      ? 'Skill Count by Domain'
                      : chartMode === 'radar'
                      ? 'Domain Coverage Radar'
                      : 'Analytics Workflow Demo'}
                  </span>
                </div>

                <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-[11px] dark:border-purple-400/20 dark:bg-navy-900">
                  {[
                    { id: 'domains', label: 'Domains' },
                    { id: 'radar', label: 'Radar' },
                    { id: 'pipeline', label: 'Workflow' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setChartMode(tab.id)}
                      className={`rounded-md px-2 py-1 font-semibold transition ${
                        chartMode === tab.id
                          ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-sm'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  {chartMode === 'domains' ? (
                    <BarChart
                      data={SKILL_COUNT_DATA}
                      margin={{ top: 6, right: 8, left: -24, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="heroBarGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.95} />
                          <stop offset="100%" stopColor="#06b6d4" stopOpacity={0.8} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(148, 163, 184, 0.16)"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="name"
                        tick={{ fontSize: 10, fill: '#94a3b8' }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        allowDecimals={false}
                        tick={{ fontSize: 10, fill: '#94a3b8' }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        cursor={{ fill: 'rgba(139, 92, 246, 0.1)' }}
                        contentStyle={{
                          backgroundColor: '#0f1636',
                          borderColor: 'rgba(139, 92, 246, 0.35)',
                          borderRadius: '0.75rem',
                          color: '#f8fafc',
                          fontSize: '12px',
                        }}
                      />
                      <Bar
                        dataKey="skills"
                        name="Listed Skills"
                        fill="url(#heroBarGrad)"
                        radius={[6, 6, 0, 0]}
                        barSize={30}
                      />
                    </BarChart>
                  ) : chartMode === 'radar' ? (
                    <RadarChart data={SKILL_COUNT_DATA} outerRadius="68%">
                      <PolarGrid stroke="rgba(148, 163, 184, 0.2)" />
                      <PolarAngleAxis
                        dataKey="name"
                        tick={{ fontSize: 10, fill: '#94a3b8' }}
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
                        name="Listed Skills"
                        dataKey="skills"
                        stroke="#22d3ee"
                        fill="#8b5cf6"
                        fillOpacity={0.42}
                      />
                    </RadarChart>
                  ) : (
                    <AreaChart
                      data={SAMPLE_PIPELINE_DATA}
                      margin={{ top: 6, right: 8, left: -24, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="heroAreaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.55} />
                          <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.05} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(148, 163, 184, 0.16)"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="stage"
                        tick={{ fontSize: 10, fill: '#94a3b8' }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fontSize: 10, fill: '#94a3b8' }}
                        axisLine={false}
                        tickLine={false}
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
                      <Area
                        type="monotone"
                        dataKey="value"
                        name="Insight Readiness (Demo)"
                        stroke="#a78bfa"
                        strokeWidth={2.5}
                        fill="url(#heroAreaGrad)"
                      />
                    </AreaChart>
                  )}
                </ResponsiveContainer>
              </div>
              <p className="mt-2 text-center text-[10px] text-slate-500 dark:text-slate-400">
                {chartMode === 'pipeline'
                  ? 'Illustrative data-to-insight workflow visualization (demo UI preview).'
                  : 'Counts reflect the 15 skill entries across 4 technical categories below.'}
              </p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
