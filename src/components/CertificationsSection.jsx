import React, { useEffect, useState } from 'react';
import { Award, BadgeCheck, ExternalLink, Info, X } from 'lucide-react';
import { CERTIFICATIONS_DATA } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';

export default function CertificationsSection() {
  const [ref, isVisible] = useRevealOnScroll();
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleViewCertificate = (cert) => {
    if (cert.certificateUrl) {
      window.open(cert.certificateUrl, '_blank', 'noopener,noreferrer');
    } else {
      setSelectedCert(cert);
    }
  };

  return (
    <section id="certifications" className="relative py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeading
          badge="Certifications"
          title="Verified Learning &"
          highlight="Credentials"
          subtitle="Structured training programs completed in Business Intelligence and Python programming."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {CERTIFICATIONS_DATA.map((cert) => (
            <SpotlightCard
              key={cert.id}
              as="article"
              className="group flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-purple-500/45 sm:p-7"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 text-white shadow-lg shadow-purple-500/25 transition-transform duration-300 group-hover:scale-105">
                    <Award className="h-6 w-6" />
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Completed
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
                  {cert.title}
                </h3>

                <p className="mt-2 text-sm font-semibold text-purple-600 dark:text-cyan-300">
                  {cert.issuer}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {cert.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-lg border border-slate-200 bg-slate-100/80 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-purple-400/20 dark:bg-navy-950/70 dark:text-slate-300"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-purple-400/15">
                <button
                  type="button"
                  onClick={() => handleViewCertificate(cert)}
                  className="btn-gradient inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>
                    {cert.certificateUrl
                      ? 'View Certificate'
                      : 'View Certificate (Placeholder)'}
                  </span>
                </button>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Certificate Placeholder Modal */}
        {selectedCert && (
          <div
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-placeholder-title"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="glass-panel animate-modal-in relative w-full max-w-md rounded-3xl p-6"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate notice"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 dark:border-purple-400/20 dark:text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-500/15 text-purple-600 dark:text-purple-300">
                <Info className="h-5 w-5" />
              </div>

              <h3
                id="cert-placeholder-title"
                className="mt-4 text-lg font-bold text-slate-900 dark:text-white"
              >
                {selectedCert.title}
              </h3>
              <p className="mt-1 text-xs font-semibold text-purple-600 dark:text-cyan-300">
                Issued by {selectedCert.issuer}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                The certificate verification URL is currently a placeholder. Add the
                hosted certificate URL or PDF path to{' '}
                <code className="font-mono font-semibold">certificateUrl</code> in{' '}
                <code className="font-mono font-semibold">src/data/portfolioData.js</code>{' '}
                to enable direct viewing.
              </p>

              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="btn-gradient rounded-xl px-4 py-2 text-sm font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
