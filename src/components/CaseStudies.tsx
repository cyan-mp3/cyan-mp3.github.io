import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowDownRight,
  Building2,
  CheckCircle2,
  Compass,
  FileText,
  LayoutGrid,
} from 'lucide-react';
import { CaseStudy } from '../data/portfolioData';

interface CaseStudiesProps {
  caseStudies: CaseStudy[];
  onSelectArtifact?: (artifactId: 'pms-job-aid' | 'onboarding-roadmap') => void;
}

type StageKey = 'all' | 'challenge' | 'approach' | 'artifacts' | 'outcome';

const STAGE_META: { key: StageKey; label: string; stepNum?: string }[] = [
  { key: 'all', label: 'Full Brief (All 4)' },
  { key: 'challenge', label: 'Challenge', stepNum: '01' },
  { key: 'approach', label: 'Approach', stepNum: '02' },
  { key: 'artifacts', label: 'Artifacts', stepNum: '03' },
  { key: 'outcome', label: 'Outcome', stepNum: '04' },
];

export const CaseStudies: React.FC<CaseStudiesProps> = ({
  caseStudies,
  onSelectArtifact,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [stageByCard, setStageByCard] = useState<Record<string, StageKey>>({});

  const visibleStudies =
    selectedFilter === 'all'
      ? caseStudies
      : caseStudies.filter((cs) => cs.id === selectedFilter);

  const getActiveStage = (id: string): StageKey => stageByCard[id] ?? 'all';

  const setCardStage = (id: string, stage: StageKey) => {
    setStageByCard((prev) => ({ ...prev, [id]: stage }));
  };

  return (
    <section
      id="case-studies"
      className="border-b border-slate-200 bg-white py-14 sm:py-20 no-print-on-artifact"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1d4ed8]">
              Verified Enablement Work
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0f172a] sm:text-3xl">
              Interactive Case Studies
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Structured from operational problem diagnosis through instructional artifacts and verified team adoption (Challenge → Approach → Artifacts → Outcome).
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter case studies"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedFilter === 'all'}
              onClick={() => setSelectedFilter('all')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedFilter === 'all'
                  ? 'bg-[#0f172a] text-white shadow-sm'
                  : 'border border-slate-200 bg-slate-50 text-[#1e293b] hover:border-[#1d4ed8]/40 hover:text-[#1d4ed8]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Case Studies ({caseStudies.length})</span>
            </button>
            {caseStudies.map((cs) => (
              <button
                key={cs.id}
                type="button"
                role="tab"
                aria-selected={selectedFilter === cs.id}
                onClick={() => setSelectedFilter(cs.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selectedFilter === cs.id
                    ? 'bg-[#1d4ed8] text-white shadow-sm'
                    : 'border border-slate-200 bg-slate-50 text-[#1e293b] hover:border-[#1d4ed8]/40 hover:text-[#1d4ed8]'
                }`}
              >
                {cs.numberLabel.replace('Case Study ', '')} ·{' '}
                {cs.id === 'opera-pms-rollout'
                  ? 'Oracle Opera PMS'
                  : cs.id === 'onboarding-sop-cross-training'
                    ? '48–72 Hr Onboarding'
                    : 'Moderator Cohorts'}
              </button>
            ))}
          </div>
        </div>

        {/* Case Study Cards */}
        <div className="mt-10 space-y-10">
          {visibleStudies.map((study) => {
            const activeStage = getActiveStage(study.id);

            return (
              <article
                key={study.id}
                className="overflow-hidden rounded-2xl border border-slate-200 border-t-4 border-t-[#1d4ed8] bg-[#f8fafc] shadow-editorial"
              >
                {/* Card Top Header */}
                <div className="border-b border-slate-200 bg-white p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-md bg-[#0f172a] px-2.5 py-1 font-mono text-xs font-semibold text-white">
                        {study.numberLabel}
                      </span>
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1d4ed8]">
                        {study.category}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {study.keyMetrics.map((metric) => (
                        <span
                          key={metric}
                          className="rounded-full border border-blue-200 bg-[#eff6ff] px-3 py-0.5 text-xs font-semibold text-[#1d4ed8]"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-[#0f172a] sm:text-2xl">
                    {study.title}
                  </h3>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
                    {study.subtitle}
                  </p>

                  {/* Grounded Organization Metadata */}
                  <div className="mt-5 flex flex-wrap gap-3">
                    {study.organizations.map((org) => (
                      <div
                        key={`${org.name}-${org.period}`}
                        className="inline-flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs"
                      >
                        <Building2 className="h-3.5 w-3.5 text-[#1d4ed8]" aria-hidden="true" />
                        <span className="font-semibold text-[#0f172a]">{org.name}</span>
                        <span className="text-slate-400">·</span>
                        <span className="font-mono font-medium text-[#1e293b]">{org.period}</span>
                        <span className="text-slate-400">·</span>
                        <span className="text-slate-600">{org.scope}</span>
                      </div>
                    ))}
                  </div>

                  {/* Interactive Stage Stepper Bar */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                    <div
                      role="tablist"
                      aria-label={`${study.title} stages`}
                      className="flex flex-wrap items-center gap-1.5"
                    >
                      {STAGE_META.map((stage) => {
                        const isActive = activeStage === stage.key;
                        return (
                          <button
                            key={stage.key}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setCardStage(study.id, stage.key)}
                            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                              isActive
                                ? 'bg-[#1d4ed8] text-white shadow-sm'
                                : 'bg-slate-100 text-[#1e293b] hover:bg-slate-200/80'
                            }`}
                          >
                            {stage.stepNum && (
                              <span
                                className={`font-mono text-[10px] ${
                                  isActive ? 'text-blue-200' : 'text-slate-500'
                                }`}
                              >
                                {stage.stepNum}
                              </span>
                            )}
                            <span>{stage.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {study.linkedArtifactId && study.linkedArtifactLabel && (
                      <a
                        href="#artifacts"
                        onClick={() => onSelectArtifact?.(study.linkedArtifactId!)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1d4ed8] hover:text-[#1e40af] hover:underline"
                      >
                        <span>{study.linkedArtifactLabel}</span>
                        <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Stage Content Panels */}
                <div
                  className={`grid gap-5 p-6 sm:p-8 ${
                    activeStage === 'all' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {/* 01 Challenge */}
                  {(activeStage === 'all' || activeStage === 'challenge') && (
                    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-slate-100 font-mono text-xs font-bold text-[#0f172a]">
                          01
                        </span>
                        <AlertCircle className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
                        <h4 className="font-display text-base font-bold text-[#0f172a]">
                          Challenge
                        </h4>
                      </div>
                      <p className="mt-3 text-sm font-medium leading-relaxed text-[#1e293b]">
                        {study.challenge.summary}
                      </p>
                      <ul className="mt-3.5 space-y-2">
                        {study.challenge.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* 02 Approach */}
                  {(activeStage === 'all' || activeStage === 'approach') && (
                    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 font-mono text-xs font-bold text-[#1d4ed8]">
                          02
                        </span>
                        <Compass className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
                        <h4 className="font-display text-base font-bold text-[#0f172a]">
                          Approach
                        </h4>
                      </div>
                      <p className="mt-3 text-sm font-medium leading-relaxed text-[#1e293b]">
                        {study.approach.summary}
                      </p>
                      <ul className="mt-3.5 space-y-2">
                        {study.approach.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1d4ed8]" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* 03 Artifacts */}
                  {(activeStage === 'all' || activeStage === 'artifacts') && (
                    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 font-mono text-xs font-bold text-[#1d4ed8]">
                          03
                        </span>
                        <FileText className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
                        <h4 className="font-display text-base font-bold text-[#0f172a]">
                          Artifacts Produced
                        </h4>
                      </div>
                      <p className="mt-3 text-sm font-medium leading-relaxed text-[#1e293b]">
                        {study.artifacts.summary}
                      </p>
                      <div className="mt-3.5 space-y-2.5">
                        {study.artifacts.deliverables.map((item) => (
                          <div
                            key={item.title}
                            className="rounded-lg border border-slate-100 bg-slate-50/80 p-3"
                          >
                            <p className="text-xs font-bold text-[#0f172a] sm:text-sm">
                              {item.title}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600">
                              {item.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 04 Outcome */}
                  {(activeStage === 'all' || activeStage === 'outcome') && (
                    <div className="rounded-xl border border-blue-200/80 bg-gradient-to-b from-white to-[#eff6ff]/40 p-5 sm:p-6">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#1d4ed8] font-mono text-xs font-bold text-white">
                          04
                        </span>
                        <CheckCircle2 className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
                        <h4 className="font-display text-base font-bold text-[#0f172a]">
                          Outcome
                        </h4>
                      </div>
                      <p className="mt-3 text-sm font-medium leading-relaxed text-[#1e293b]">
                        {study.outcome.summary}
                      </p>
                      <ul className="mt-3.5 space-y-2.5">
                        {study.outcome.highlights.map((hl) => (
                          <li key={hl} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]"
                              aria-hidden="true"
                            />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
