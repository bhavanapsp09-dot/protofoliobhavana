import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Filter,
  Github,
  Info,
  Layers,
  X,
} from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import ProjectPreviewVisual from './ProjectPreviewVisual';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';

export default function ProjectsSection() {
  const [ref, isVisible] = useRevealOnScroll();
  const [selectedTech, setSelectedTech] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [placeholderNotice, setPlaceholderNotice] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
        setPlaceholderNotice(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filterOptions = useMemo(() => {
    const techSet = new Set();
    PROJECTS_DATA.forEach((project) => {
      project.technologies.forEach((tech) => techSet.add(tech));
    });
    return ['All', ...Array.from(techSet)];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedTech === 'All') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((project) =>
      project.technologies.includes(selectedTech)
    );
  }, [selectedTech]);

  const handleGithubClick = (project) => {
    if (project.githubUrl) {
      window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
    } else {
      setPlaceholderNotice({
        type: 'github',
        title: project.title,
        message:
          'GitHub repository link is currently a placeholder. Once the repository is published, set githubUrl for this project in src/data/portfolioData.js.',
      });
    }
  };

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeading
          badge="Portfolio Projects"
          title="Featured Data Analytics"
          highlight="Projects"
          subtitle="End-to-end projects covering Power BI dashboards, relational SQL database design, Python web scraping, and exploratory data analysis."
        />

        {/* Technology Filter Bar */}
        <div className="mb-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white/70 p-4 backdrop-blur-xl dark:border-purple-400/15 dark:bg-navy-900/55 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <Filter className="h-3.5 w-3.5 text-purple-500 dark:text-cyan-400" />
              Filter:
            </span>
            {filterOptions.map((tech) => {
              const active = selectedTech === tech;
              return (
                <button
                  key={tech}
                  type="button"
                  onClick={() => setSelectedTech(tech)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                    active
                      ? 'btn-gradient'
                      : 'border border-slate-200 bg-white/80 text-slate-700 hover:border-purple-400/50 hover:text-purple-700 dark:border-purple-400/20 dark:bg-navy-950/70 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {tech}
                </button>
              );
            })}
          </div>
          <span className="shrink-0 font-mono text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
            Showing {filteredProjects.length} of {PROJECTS_DATA.length}
          </span>
        </div>

        {/* Project Cards Grid */}
        <div className="grid gap-7 lg:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <SpotlightCard
              key={project.id}
              as="article"
              style={{ transitionDelay: `${index * 60}ms` }}
              className="group flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-purple-500/45 sm:p-7"
            >
              <div>
                <ProjectPreviewVisual
                  type={project.previewType}
                  caption={project.previewCaption}
                />

                {/* Category & Label */}
                <div className="mt-5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-700 dark:text-purple-300">
                    <Layers className="h-3.5 w-3.5" />
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {project.shortLabel}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="mt-3 text-xl font-bold leading-snug text-slate-900 dark:text-white">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>

                {/* Technologies Badges */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-indigo-700 dark:border-purple-400/25 dark:bg-purple-500/15 dark:text-purple-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Key Features */}
                <div className="mt-5 rounded-2xl border border-slate-200/80 bg-slate-50/75 p-4 dark:border-purple-400/15 dark:bg-navy-950/60">
                  <h4 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                    Key Features
                  </h4>
                  <ul className="space-y-1.5">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-500 dark:text-cyan-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-5 dark:border-purple-400/15">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="btn-gradient inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>View Project</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleGithubClick(project)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-purple-500/50 hover:text-purple-700 dark:border-purple-400/25 dark:bg-navy-950/75 dark:text-slate-200 dark:hover:text-cyan-300"
                >
                  <Github className="h-4 w-4" />
                  <span>{project.githubUrl ? 'GitHub' : 'GitHub (Placeholder)'}</span>
                </button>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Project Detail Modal */}
        {activeProject && (
          <div
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="glass-panel animate-modal-in relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-700 transition hover:text-purple-600 dark:border-purple-400/20 dark:bg-navy-900 dark:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-500/15 px-3 py-1 text-xs font-semibold text-purple-700 dark:text-purple-300">
                {activeProject.category}
              </span>

              <h3
                id="project-modal-title"
                className="mt-3 pr-10 text-2xl font-bold text-slate-900 dark:text-white"
              >
                {activeProject.title}
              </h3>

              <div className="mt-4">
                <ProjectPreviewVisual
                  type={activeProject.previewType}
                  caption={activeProject.previewCaption}
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {activeProject.description}
              </p>

              <div className="mt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                  Technologies Used
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-purple-500/25 bg-purple-500/10 px-3 py-1 font-mono text-xs font-semibold text-purple-700 dark:text-purple-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                  Key Features
                </h4>
                <ul className="mt-2 space-y-2">
                  {activeProject.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-500 dark:text-cyan-400" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {!activeProject.liveUrl && !activeProject.githubUrl && (
                <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-amber-400/35 bg-amber-500/10 p-3.5 text-xs text-amber-800 dark:text-amber-200">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Project screenshots, live report link, and GitHub URL are currently in
                    placeholder state until provided in{' '}
                    <code className="font-mono font-semibold">src/data/portfolioData.js</code>.
                  </span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => handleGithubClick(activeProject)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-purple-500/50 dark:border-purple-400/25 dark:text-slate-200"
                >
                  <Github className="h-4 w-4" />
                  <span>{activeProject.githubUrl ? 'Open GitHub' : 'GitHub Placeholder'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="btn-gradient rounded-xl px-5 py-2 text-sm font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Placeholder Notice Modal */}
        {placeholderNotice && (
          <div
            onClick={() => setPlaceholderNotice(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="placeholder-notice-title"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="glass-panel animate-modal-in relative w-full max-w-md rounded-3xl p-6"
            >
              <button
                type="button"
                onClick={() => setPlaceholderNotice(null)}
                aria-label="Close placeholder notice"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 dark:border-purple-400/20 dark:text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-500">
                <Info className="h-5 w-5" />
              </div>
              <h3
                id="placeholder-notice-title"
                className="mt-4 text-lg font-bold text-slate-900 dark:text-white"
              >
                {placeholderNotice.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {placeholderNotice.message}
              </p>
              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => setPlaceholderNotice(null)}
                  className="btn-gradient rounded-xl px-4 py-2 text-sm font-semibold"
                >
                  Got it
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
