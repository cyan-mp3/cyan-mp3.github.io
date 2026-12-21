import React from 'react';
import { ArrowDownRight, ExternalLink, FileSpreadsheet, MapPin } from 'lucide-react';
import { PortfolioData } from '../data/portfolioData';
import { CopyEmailButton } from './CopyEmailButton';

interface HeroProps {
  profile: PortfolioData['profile'];
  proofMetrics: PortfolioData['proofMetrics'];
}

export const Hero: React.FC<HeroProps> = ({ profile, proofMetrics }) => {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200 bg-white pt-10 pb-14 sm:pt-16 sm:pb-20 no-print-on-artifact"
    >
      {/* Subtle editorial grid accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0f172a] via-[#1d4ed8] to-[#0f172a]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Metadata Kicker Row */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-[#eff6ff] px-3 py-1 font-mono text-xs font-semibold text-[#1d4ed8]">
            {profile.roleHeadline}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
            <MapPin className="h-3.5 w-3.5 text-[#1d4ed8]" aria-hidden="true" />
            {profile.location}
          </span>
        </div>

        {/* Main Editorial Headline & Positioning */}
        <div className="mt-6 max-w-4xl">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#0f172a] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            {profile.heroTagline}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {profile.heroSummary}
          </p>
        </div>

        {/* Primary Actions & Direct Contact Bar */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#case-studies"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1e40af] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
            >
              <span>Explore Case Studies</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#artifacts"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0f172a] shadow-sm transition-colors hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
            >
              <FileSpreadsheet className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
              <span>Printable Job Aids &amp; SOPs</span>
            </a>
          </div>

          <div className="hidden h-6 w-px bg-slate-200 sm:block" aria-hidden="true" />

          <div className="flex flex-wrap items-center gap-2.5">
            <CopyEmailButton email={profile.email} variant="outline" showAddress={true} />
            <a
              href={profile.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-[#1e293b] transition-colors hover:border-[#1d4ed8]/50 hover:bg-blue-50 hover:text-[#1d4ed8]"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Verified Proof Metrics Strip */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {proofMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-slate-200 border-t-2 border-t-[#1d4ed8] bg-[#f8fafc] p-5 shadow-editorial transition-shadow hover:shadow-editorialHover"
            >
              <p className="font-display text-2xl font-extrabold tracking-tight text-[#0f172a] sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#1e293b]">{metric.label}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
