import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Columns,
  FileCheck2,
  MessageSquare,
  Printer,
  RotateCcw,
  Scale,
  ShieldCheck,
  Square,
} from 'lucide-react';
import { ArtifactId, PortfolioData } from '../data/portfolioData';

interface SampleArtifactsProps {
  sampleArtifacts: PortfolioData['sampleArtifacts'];
  authorName: string;
  focusedArtifact?: ArtifactId | null;
  focusRequestSeq?: number;
}

const ARTIFACT_IDS: ArtifactId[] = [
  'pms-job-aid',
  'onboarding-roadmap',
  'moderation-calibration',
];

type PmsViewMode = 'tier-1' | 'tier-2' | 'both';
type OnboardingDayTab = 'day-1' | 'day-2' | 'day-3';
type ModerationTab = 'framework' | 'scenarios';

export const SampleArtifacts: React.FC<SampleArtifactsProps> = ({
  sampleArtifacts,
  authorName,
  focusedArtifact,
  focusRequestSeq = 0,
}) => {
  const [openArtifacts, setOpenArtifacts] = useState<Record<ArtifactId, boolean>>({
    'pms-job-aid': true,
    'onboarding-roadmap': false,
    'moderation-calibration': false,
  });
  const [pmsView, setPmsView] = useState<PmsViewMode>('tier-1');
  const [activeDay, setActiveDay] = useState<OnboardingDayTab>('day-1');
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({
    'd1-1': true,
    'd1-2': true,
  });
  const [modTab, setModTab] = useState<ModerationTab>('framework');
  const [revealedScenarios, setRevealedScenarios] = useState<Record<string, boolean>>({
    'CAL-01': true,
  });

  const printTimeoutRef = useRef<number | null>(null);

  // Auto-expand targeted artifact whenever a Case Study deep-link is clicked
  useEffect(() => {
    if (!focusedArtifact) return;
    setOpenArtifacts((prev) =>
      prev[focusedArtifact] ? prev : { ...prev, [focusedArtifact]: true }
    );
  }, [focusedArtifact, focusRequestSeq]);

  // Also auto-expand if the user navigates directly to an artifact hash URL
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '') as ArtifactId;
      if (ARTIFACT_IDS.includes(hash)) {
        setOpenArtifacts((prev) => (prev[hash] ? prev : { ...prev, [hash]: true }));
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const toggleArtifact = (id: ArtifactId) => {
    setOpenArtifacts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allExpanded = ARTIFACT_IDS.every((id) => openArtifacts[id]);

  const toggleAllArtifacts = () => {
    const nextState = !allExpanded;
    setOpenArtifacts({
      'pms-job-aid': nextState,
      'onboarding-roadmap': nextState,
      'moderation-calibration': nextState,
    });
  };

  useEffect(() => {
    const cleanupPrintTarget = () => {
      delete document.body.dataset.printTarget;
    };

    const printMediaQuery = window.matchMedia('print');
    const handleMediaChange = (e: MediaQueryListEvent) => {
      if (!e.matches) {
        cleanupPrintTarget();
      }
    };

    window.addEventListener('afterprint', cleanupPrintTarget);
    if (typeof printMediaQuery.addEventListener === 'function') {
      printMediaQuery.addEventListener('change', handleMediaChange);
    }

    return () => {
      if (printTimeoutRef.current !== null) {
        window.clearTimeout(printTimeoutRef.current);
      }
      window.removeEventListener('afterprint', cleanupPrintTarget);
      if (typeof printMediaQuery.removeEventListener === 'function') {
        printMediaQuery.removeEventListener('change', handleMediaChange);
      }
      cleanupPrintTarget();
    };
  }, []);

  const handlePrintArtifact = (target: ArtifactId) => {
    document.body.dataset.printTarget = target;
    if (printTimeoutRef.current !== null) {
      window.clearTimeout(printTimeoutRef.current);
    }
    printTimeoutRef.current = window.setTimeout(() => {
      printTimeoutRef.current = null;
      window.print();
    }, 60);
  };

  const toggleChecklistItem = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetChecklist = () => {
    setCheckedIds({});
  };

  const toggleScenario = (code: string) => {
    setRevealedScenarios((prev) => ({ ...prev, [code]: !prev[code] }));
  };

  const { pmsJobAid, onboardingRoadmap, moderationCalibration } = sampleArtifacts;

  const totalOnboardingItems = onboardingRoadmap.days.reduce(
    (sum, day) => sum + day.items.length,
    0
  );
  const completedOnboardingItems = Object.values(checkedIds).filter(Boolean).length;
  const progressPercent = Math.round(
    (completedOnboardingItems / totalOnboardingItems) * 100
  );

  const visiblePmsTiers =
    pmsView === 'both'
      ? pmsJobAid.tiers
      : pmsJobAid.tiers.filter((tier) => tier.id === pmsView);

  const selectedDayPlan =
    onboardingRoadmap.days.find((d) => d.id === activeDay) ?? onboardingRoadmap.days[0];

  return (
    <section
      id="artifacts"
      className="border-b border-slate-200 bg-[#f8fafc] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading (hidden when printing a single artifact) */}
        <div className="no-print-on-artifact">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1d4ed8]">
            Sanitized Instructional Deliverables
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0f172a] sm:text-3xl">
            {sampleArtifacts.sectionHeading}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {sampleArtifacts.sectionSubheading}
          </p>

          {/* Sanitization Callout + Expand/Collapse All Control */}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-[#eff6ff] px-4 py-3 text-xs text-[#1e293b] sm:items-center sm:text-sm">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8] sm:mt-0" aria-hidden="true" />
              <p className="font-medium">{sampleArtifacts.sanitizationNotice}</p>
            </div>

            <button
              type="button"
              onClick={toggleAllArtifacts}
              className="print-hidden inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#1e293b] shadow-sm transition-colors hover:border-[#1d4ed8]/40 hover:text-[#1d4ed8]"
            >
              <span>{allExpanded ? 'Collapse All Samples' : 'Expand All Samples'}</span>
              {allExpanded ? (
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div className="artifact-print-list mt-8 space-y-5">
          {/* =====================================================================
              ARTIFACT 1: TIERED PMS QUICK-START & DEEP REFERENCE JOB AID
             ===================================================================== */}
          <div
            id={pmsJobAid.id}
            data-artifact-card="pms-job-aid"
            className={`artifact-print-surface scroll-mt-4 overflow-hidden rounded-2xl border bg-white shadow-editorial transition-all ${
              focusedArtifact === 'pms-job-aid'
                ? 'border-[#1d4ed8] ring-2 ring-[#1d4ed8]/20'
                : openArtifacts['pms-job-aid']
                  ? 'border-[#1d4ed8]/40'
                  : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            {/* Clickable Banner Header */}
            <button
              type="button"
              onClick={() => toggleArtifact('pms-job-aid')}
              aria-expanded={openArtifacts['pms-job-aid']}
              aria-controls="pms-job-aid-panel"
              className="flex w-full flex-col gap-4 bg-white p-5 text-left transition-colors hover:bg-slate-50/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1d4ed8] sm:flex-row sm:items-center sm:justify-between sm:p-6"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-[#0f172a] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white">
                    {pmsJobAid.docCode}
                  </span>
                  <span className="rounded border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600">
                    2 Tiers · 6 Workflows
                  </span>
                  <span className="rounded border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#1d4ed8]">
                    Case Study 01
                  </span>
                  <span className="hidden rounded border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 print:inline-block">
                    Author: {authorName}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-lg font-bold text-[#0f172a] sm:text-xl">
                  {pmsJobAid.title}
                </h3>
                <p className="mt-1 max-w-2xl text-xs text-slate-600 sm:text-sm">
                  {pmsJobAid.subtitle}
                </p>
              </div>

              <span
                className={`print-hidden inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  openArtifacts['pms-job-aid']
                    ? 'border-blue-200 bg-[#eff6ff] text-[#1d4ed8]'
                    : 'border-slate-200 bg-slate-50 text-[#1e293b]'
                }`}
              >
                <span>{openArtifacts['pms-job-aid'] ? 'Hide Sample' : 'Inspect Sample'}</span>
                {openArtifacts['pms-job-aid'] ? (
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                )}
              </span>
            </button>

            {/* Expandable Interactive Panel (screen only) */}
            {openArtifacts['pms-job-aid'] && (
              <div id="pms-job-aid-panel" className="print-hidden border-t border-slate-200">
                <div className="border-b border-slate-200 bg-white px-5 py-5 sm:px-8 sm:py-6">
                  <p className="rounded-lg border border-slate-200 bg-[#f8fafc] px-4 py-2.5 text-xs leading-relaxed text-slate-600">
                    {pmsJobAid.contextNote}
                  </p>

                  {/* Tier Toggle Controls + Print Button */}
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div
                      role="group"
                      aria-label="Select PMS Job Aid Tier"
                      className="flex flex-wrap items-center gap-2"
                    >
                      <button
                        type="button"
                        aria-pressed={pmsView === 'tier-1'}
                        onClick={() => setPmsView('tier-1')}
                        className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                          pmsView === 'tier-1'
                            ? 'bg-[#1d4ed8] text-white shadow-sm'
                            : 'border border-slate-200 bg-slate-50 text-[#1e293b] hover:border-[#1d4ed8]/40'
                        }`}
                      >
                        Tier 1 · Daily Quick-Start
                      </button>
                      <button
                        type="button"
                        aria-pressed={pmsView === 'tier-2'}
                        onClick={() => setPmsView('tier-2')}
                        className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                          pmsView === 'tier-2'
                            ? 'bg-[#0f172a] text-white shadow-sm'
                            : 'border border-slate-200 bg-slate-50 text-[#1e293b] hover:border-[#1d4ed8]/40'
                        }`}
                      >
                        Tier 2 · Deep Reference
                      </button>
                      <button
                        type="button"
                        aria-pressed={pmsView === 'both'}
                        onClick={() => setPmsView('both')}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                          pmsView === 'both'
                            ? 'bg-slate-800 text-white shadow-sm'
                            : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0f172a]'
                        }`}
                      >
                        <Columns className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Compare Both Tiers</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handlePrintArtifact('pms-job-aid')}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#1d4ed8] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#1e40af] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2 sm:text-sm"
                    >
                      <Printer className="h-4 w-4" aria-hidden="true" />
                      <span>Print / Save as PDF</span>
                    </button>
                  </div>
                </div>

                {/* Screen Interactive Tier View */}
                <div
                  className={`grid gap-6 p-5 sm:p-8 ${
                    pmsView === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
              {visiblePmsTiers.map((tier) => (
                <div
                  key={tier.id}
                  className={`rounded-xl border p-5 sm:p-6 ${
                    tier.id === 'tier-1'
                      ? 'border-blue-200 bg-[#eff6ff]/30'
                      : 'border-slate-300 bg-[#f8fafc]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                    <div>
                      <span
                        className={`inline-block rounded px-2.5 py-0.5 font-mono text-xs font-bold ${
                          tier.id === 'tier-1'
                            ? 'bg-[#1d4ed8] text-white'
                            : 'bg-[#0f172a] text-white'
                        }`}
                      >
                        {tier.badge}
                      </span>
                      <h4 className="mt-2 font-display text-lg font-bold text-[#0f172a]">
                        {tier.name}
                      </h4>
                    </div>
                    <div className="text-xs text-slate-600">
                      <p className="font-semibold text-[#1e293b]">{tier.audience}</p>
                      <p className="mt-0.5">{tier.usageRule}</p>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {tier.purpose}
                  </p>

                  <div className="mt-5 space-y-4">
                    {tier.workflows.map((wf) => (
                      <div
                        key={wf.code}
                        className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-start gap-2 sm:items-center">
                            <span className="shrink-0 whitespace-nowrap rounded bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-[#0f172a]">
                              {wf.code}
                            </span>
                            <h5 className="font-display text-sm font-bold text-[#0f172a] sm:text-base">
                              {wf.title}
                            </h5>
                          </div>
                        </div>
                        <p className="mt-1.5 text-xs text-slate-500">
                          <span className="font-semibold text-slate-700">Trigger:</span>{' '}
                          {wf.trigger}
                        </p>

                        <ol className="mt-3 space-y-1.5">
                          {wf.steps.map((step, idx) => (
                            <li
                              key={step}
                              className="flex items-start gap-2.5 text-xs leading-relaxed text-[#1e293b] sm:text-sm"
                            >
                              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 font-mono text-[11px] font-bold text-[#1d4ed8]">
                                {idx + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>

                        <div className="mt-3 flex items-start gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs text-[#0f172a]">
                          <FileCheck2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1d4ed8]"
                            aria-hidden="true"
                          />
                          <span>
                            <strong>Ready Check:</strong> {wf.verificationCheck}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/80 p-3.5 text-xs leading-relaxed text-slate-800">
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                      aria-hidden="true"
                    />
                    <span>{tier.escalationOrGovernanceNote}</span>
                  </div>
                </div>
              ))}
                </div>
              </div>
            )}

            {/* Print-Complete Both-Tiers Sheet (only visible when printing) */}
            <div className="print-only-block hidden p-6">
              <div className="space-y-6">
                {pmsJobAid.tiers.map((tier) => (
                  <div
                    key={`print-${tier.id}`}
                    className="print-avoid-break rounded-lg border border-slate-300 p-4"
                  >
                    <div className="border-b border-slate-200 pb-2">
                      <p className="font-mono text-xs font-bold uppercase text-[#1d4ed8]">
                        {tier.badge} — {tier.name}
                      </p>
                      <p className="text-xs text-slate-600">
                        Audience: {tier.audience} | {tier.usageRule}
                      </p>
                    </div>
                    <div className="mt-3 space-y-3">
                      {tier.workflows.map((wf) => (
                        <div key={`print-${wf.code}`} className="print-avoid-break border-b border-slate-100 pb-2.5 last:border-b-0">
                          <p className="text-xs font-bold text-[#0f172a]">
                            [{wf.code}] {wf.title} — <span className="font-normal text-slate-600">Trigger: {wf.trigger}</span>
                          </p>
                          <ol className="mt-1 list-decimal space-y-0.5 pl-5 text-xs text-[#1e293b]">
                            {wf.steps.map((s) => (
                              <li key={s}>{s}</li>
                            ))}
                          </ol>
                          <p className="mt-1 text-[11px] font-semibold text-[#1d4ed8]">
                            Verification Check: {wf.verificationCheck}
                          </p>
                        </div>
                      ))}
                    </div>
                    <p className="mt-2 border-t border-slate-200 pt-2 text-[11px] font-medium text-slate-700">
                      {tier.escalationOrGovernanceNote}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* =====================================================================
              ARTIFACT 2: 48–72 HOUR NEW-HIRE ONBOARDING ROADMAP
             ===================================================================== */}
          <div
            id={onboardingRoadmap.id}
            data-artifact-card="onboarding-roadmap"
            className={`artifact-print-surface scroll-mt-4 overflow-hidden rounded-2xl border bg-white shadow-editorial transition-all ${
              focusedArtifact === 'onboarding-roadmap'
                ? 'border-[#1d4ed8] ring-2 ring-[#1d4ed8]/20'
                : openArtifacts['onboarding-roadmap']
                  ? 'border-[#1d4ed8]/40'
                  : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            {/* Clickable Banner Header */}
            <button
              type="button"
              onClick={() => toggleArtifact('onboarding-roadmap')}
              aria-expanded={openArtifacts['onboarding-roadmap']}
              aria-controls="onboarding-roadmap-panel"
              className="flex w-full flex-col gap-4 bg-white p-5 text-left transition-colors hover:bg-slate-50/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1d4ed8] sm:flex-row sm:items-center sm:justify-between sm:p-6"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-[#0f172a] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white">
                    {onboardingRoadmap.docCode}
                  </span>
                  <span className="rounded border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600">
                    3 Days · {totalOnboardingItems} Checkpoints
                  </span>
                  <span className="rounded border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#1d4ed8]">
                    Case Study 02
                  </span>
                  <span className="hidden rounded border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 print:inline-block">
                    Author: {authorName}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-lg font-bold text-[#0f172a] sm:text-xl">
                  {onboardingRoadmap.title}
                </h3>
                <p className="mt-1 max-w-2xl text-xs text-slate-600 sm:text-sm">
                  {onboardingRoadmap.subtitle}
                </p>
              </div>

              <span
                className={`print-hidden inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  openArtifacts['onboarding-roadmap']
                    ? 'border-blue-200 bg-[#eff6ff] text-[#1d4ed8]'
                    : 'border-slate-200 bg-slate-50 text-[#1e293b]'
                }`}
              >
                <span>
                  {openArtifacts['onboarding-roadmap'] ? 'Hide Sample' : 'Inspect Sample'}
                </span>
                {openArtifacts['onboarding-roadmap'] ? (
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                )}
              </span>
            </button>

            {/* Expandable Interactive Panel (screen only) */}
            {openArtifacts['onboarding-roadmap'] && (
              <div id="onboarding-roadmap-panel" className="print-hidden border-t border-slate-200">
                <div className="border-b border-slate-200 bg-white px-5 py-5 sm:px-8 sm:py-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="flex-1 rounded-lg border border-slate-200 bg-[#f8fafc] px-4 py-2.5 text-xs leading-relaxed text-slate-600">
                      {onboardingRoadmap.contextNote}
                    </p>
                    <button
                      type="button"
                      onClick={() => handlePrintArtifact('onboarding-roadmap')}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#1d4ed8] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#1e40af] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2 sm:text-sm"
                    >
                      <Printer className="h-4 w-4" aria-hidden="true" />
                      <span>Print / Save as PDF</span>
                    </button>
                  </div>

                  {/* Interactive Progress Bar & Day Tabs */}
                  <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div
                      role="group"
                      aria-label="Onboarding Roadmap Days"
                      className="flex flex-wrap items-center gap-2"
                    >
                      {onboardingRoadmap.days.map((day) => {
                        const dayDoneCount = day.items.filter((i) => checkedIds[i.id]).length;
                        const isSelected = activeDay === day.id;
                        return (
                          <button
                            key={day.id}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setActiveDay(day.id)}
                            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                              isSelected
                                ? 'bg-[#1d4ed8] text-white shadow-sm'
                                : 'border border-slate-200 bg-slate-50 text-[#1e293b] hover:border-[#1d4ed8]/40'
                            }`}
                          >
                            <span>
                              {day.dayLabel} ({day.windowLabel})
                            </span>
                            <span
                              className={`rounded-full px-2 py-0.5 font-mono text-[11px] ${
                                isSelected
                                  ? 'bg-white/20 text-white'
                                  : 'bg-slate-200/80 text-slate-700'
                              }`}
                            >
                              {dayDoneCount}/{day.items.length}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Live Completion Counter */}
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-200">
                          <div
                            className="h-full bg-[#1d4ed8] transition-all duration-200"
                            style={{ width: `${progressPercent}%` }}
                          />
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#1e293b]">
                          {completedOnboardingItems}/{totalOnboardingItems} verified
                        </span>
                      </div>
                      {completedOnboardingItems > 0 && (
                        <button
                          type="button"
                          onClick={resetChecklist}
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#1d4ed8]"
                        >
                          <RotateCcw className="h-3 w-3" aria-hidden="true" />
                          <span>Reset</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Active Day Checklist Panel */}
                <div className="p-5 sm:p-8">
              <div className="rounded-xl border border-slate-200 bg-[#f8fafc] p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-4">
                  <div>
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1d4ed8]">
                      {selectedDayPlan.dayLabel} · {selectedDayPlan.windowLabel}
                    </span>
                    <h4 className="mt-1 font-display text-lg font-bold text-[#0f172a]">
                      {selectedDayPlan.theme}
                    </h4>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  <strong className="text-[#1e293b]">Stage Objective:</strong>{' '}
                  {selectedDayPlan.objective}
                </p>

                <div className="mt-5 space-y-3">
                  {selectedDayPlan.items.map((item) => {
                    const isChecked = Boolean(checkedIds[item.id]);
                    return (
                      <div
                        key={item.id}
                        onClick={() => toggleChecklistItem(item.id)}
                        role="checkbox"
                        aria-checked={isChecked}
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === ' ' || e.key === 'Enter') {
                            e.preventDefault();
                            toggleChecklistItem(item.id);
                          }
                        }}
                        className={`cursor-pointer rounded-xl border p-4 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] ${
                          isChecked
                            ? 'border-blue-300 bg-[#eff6ff]/60'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 text-[#1d4ed8]">
                            {isChecked ? (
                              <CheckSquare className="h-5 w-5" aria-hidden="true" />
                            ) : (
                              <Square className="h-5 w-5 text-slate-400" aria-hidden="true" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p className="text-sm font-semibold text-[#0f172a]">
                                {item.task}
                              </p>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-[#1e293b]">
                                  {item.method}
                                </span>
                                <span className="rounded bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#1d4ed8]">
                                  {item.owner}
                                </span>
                              </div>
                            </div>
                            <p className="mt-1.5 text-xs text-slate-600">
                              <strong className="text-slate-700">Verification Standard:</strong>{' '}
                              {item.readinessStandard}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 rounded-lg border border-blue-200 bg-white px-4 py-3 text-xs font-semibold text-[#0f172a] sm:text-sm">
                  <span className="text-[#1d4ed8]">Milestone Gate: </span>
                  {selectedDayPlan.milestoneSignOff}
                </div>
              </div>
                </div>
              </div>
            )}

            {/* Print-Complete 3-Day Onboarding Packet (visible when printing) */}
            <div className="print-only-block hidden p-6">
              <div className="mb-4 grid grid-cols-3 gap-4 rounded border border-slate-300 bg-slate-50 p-3 text-xs">
                <div>
                  <strong>Team Member Name:</strong> _______________________
                </div>
                <div>
                  <strong>Assigned Trainer:</strong> _______________________
                </div>
                <div>
                  <strong>Start Date:</strong> _______________________
                </div>
              </div>

              <div className="space-y-5">
                {onboardingRoadmap.days.map((day) => (
                  <div
                    key={`print-${day.id}`}
                    className="print-avoid-break rounded-lg border border-slate-300 p-4"
                  >
                    <div className="border-b border-slate-200 pb-2">
                      <p className="font-mono text-xs font-bold uppercase text-[#1d4ed8]">
                        {day.dayLabel} ({day.windowLabel}) — {day.theme}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">{day.objective}</p>
                    </div>
                    <div className="mt-2.5 space-y-2">
                      {day.items.map((item) => (
                        <div
                          key={`print-${item.id}`}
                          className="flex items-start gap-2.5 border-b border-slate-100 pb-2 text-xs last:border-b-0"
                        >
                          <span className="mt-0.5 inline-block h-3.5 w-3.5 shrink-0 border border-slate-600 text-center font-mono text-[10px] leading-3">
                            {checkedIds[item.id] ? '✓' : ''}
                          </span>
                          <div className="flex-1">
                            <p className="font-semibold text-[#0f172a]">
                              {item.task}{' '}
                              <span className="font-mono text-[10px] font-normal text-slate-600">
                                [{item.method} · {item.owner}]
                              </span>
                            </p>
                            <p className="text-[11px] text-slate-600">
                              Standard: {item.readinessStandard}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="mt-2 border-t border-slate-200 pt-2 text-[11px] font-bold text-[#0f172a]">
                      {day.milestoneSignOff}
                    </p>
                  </div>
                ))}
              </div>

              <div className="print-avoid-break mt-5 grid grid-cols-2 gap-6 rounded border border-slate-300 p-3.5 text-xs">
                <div>
                  <p className="font-bold text-[#0f172a]">72-Hour Trainee Readiness Sign-Off</p>
                  <p className="mt-4">Signature: _________________________ Date: __________</p>
                </div>
                <div>
                  <p className="font-bold text-[#0f172a]">Trainer / Property Lead Verification</p>
                  <p className="mt-4">Signature: _________________________ Date: __________</p>
                </div>
              </div>
            </div>
          </div>

          {/* =====================================================================
              ARTIFACT 3: COMMUNITY GOVERNANCE & DE-ESCALATION CALIBRATION GUIDE
             ===================================================================== */}
          <div
            id={moderationCalibration.id}
            data-artifact-card="moderation-calibration"
            className={`artifact-print-surface scroll-mt-4 overflow-hidden rounded-2xl border bg-white shadow-editorial transition-all ${
              focusedArtifact === 'moderation-calibration'
                ? 'border-[#1d4ed8] ring-2 ring-[#1d4ed8]/20'
                : openArtifacts['moderation-calibration']
                  ? 'border-[#1d4ed8]/40'
                  : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            {/* Clickable Banner Header */}
            <button
              type="button"
              onClick={() => toggleArtifact('moderation-calibration')}
              aria-expanded={openArtifacts['moderation-calibration']}
              aria-controls="moderation-calibration-panel"
              className="flex w-full flex-col gap-4 bg-white p-5 text-left transition-colors hover:bg-slate-50/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1d4ed8] sm:flex-row sm:items-center sm:justify-between sm:p-6"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-[#0f172a] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white">
                    {moderationCalibration.docCode}
                  </span>
                  <span className="rounded border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600">
                    2 Tracks · {moderationCalibration.scenarios.length} Scenarios
                  </span>
                  <span className="rounded border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#1d4ed8]">
                    Case Study 03
                  </span>
                  <span className="hidden rounded border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 print:inline-block">
                    Author: {authorName}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-lg font-bold text-[#0f172a] sm:text-xl">
                  {moderationCalibration.title}
                </h3>
                <p className="mt-1 max-w-2xl text-xs text-slate-600 sm:text-sm">
                  {moderationCalibration.subtitle}
                </p>
              </div>

              <span
                className={`print-hidden inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  openArtifacts['moderation-calibration']
                    ? 'border-blue-200 bg-[#eff6ff] text-[#1d4ed8]'
                    : 'border-slate-200 bg-slate-50 text-[#1e293b]'
                }`}
              >
                <span>
                  {openArtifacts['moderation-calibration'] ? 'Hide Sample' : 'Inspect Sample'}
                </span>
                {openArtifacts['moderation-calibration'] ? (
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                )}
              </span>
            </button>

            {/* Expandable Interactive Panel (screen only) */}
            {openArtifacts['moderation-calibration'] && (
              <div
                id="moderation-calibration-panel"
                className="print-hidden border-t border-slate-200"
              >
                <div className="border-b border-slate-200 bg-white px-5 py-5 sm:px-8 sm:py-6">
                  <p className="rounded-lg border border-slate-200 bg-[#f8fafc] px-4 py-2.5 text-xs leading-relaxed text-slate-600">
                    {moderationCalibration.contextNote}
                  </p>

                  {/* View Tabs + Print Button */}
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div
                      role="group"
                      aria-label="Select Governance Guide View"
                      className="flex flex-wrap items-center gap-2"
                    >
                      <button
                        type="button"
                        aria-pressed={modTab === 'framework'}
                        onClick={() => setModTab('framework')}
                        className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                          modTab === 'framework'
                            ? 'bg-[#1d4ed8] text-white shadow-sm'
                            : 'border border-slate-200 bg-slate-50 text-[#1e293b] hover:border-[#1d4ed8]/40'
                        }`}
                      >
                        <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Good-Faith vs. Bad-Faith Matrix</span>
                      </button>
                      <button
                        type="button"
                        aria-pressed={modTab === 'scenarios'}
                        onClick={() => setModTab('scenarios')}
                        className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                          modTab === 'scenarios'
                            ? 'bg-[#0f172a] text-white shadow-sm'
                            : 'border border-slate-200 bg-slate-50 text-[#1e293b] hover:border-[#1d4ed8]/40'
                        }`}
                      >
                        <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Calibration Scenarios ({moderationCalibration.scenarios.length})</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handlePrintArtifact('moderation-calibration')}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#1d4ed8] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#1e40af] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2 sm:text-sm"
                    >
                      <Printer className="h-4 w-4" aria-hidden="true" />
                      <span>Print / Save as PDF</span>
                    </button>
                  </div>
                </div>

                {/* Screen Interactive Content */}
                <div className="p-5 sm:p-8">
              {modTab === 'framework' ? (
                <div className="space-y-6">
                  {/* Side-by-Side Triage Tracks */}
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {moderationCalibration.tracks.map((track) => (
                      <div
                        key={track.id}
                        className={`rounded-xl border p-5 sm:p-6 ${
                          track.id === 'good-faith'
                            ? 'border-blue-200 bg-[#eff6ff]/30'
                            : 'border-slate-300 bg-[#f8fafc]'
                        }`}
                      >
                        <div className="border-b border-slate-200 pb-4">
                          <span
                            className={`inline-block rounded px-2.5 py-0.5 font-mono text-xs font-bold ${
                              track.id === 'good-faith'
                                ? 'bg-[#1d4ed8] text-white'
                                : 'bg-[#0f172a] text-white'
                            }`}
                          >
                            {track.badge}
                          </span>
                          <h4 className="mt-2 font-display text-lg font-bold text-[#0f172a]">
                            {track.title}
                          </h4>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                            {track.primaryGoal}
                          </p>
                        </div>

                        <div className="mt-4">
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                            Key Signals
                          </p>
                          <ul className="mt-2 space-y-1.5">
                            {track.signals.map((signal) => (
                              <li
                                key={signal}
                                className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-sm"
                              >
                                <span
                                  className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                                    track.id === 'good-faith' ? 'bg-[#1d4ed8]' : 'bg-[#0f172a]'
                                  }`}
                                />
                                <span>{signal}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                            Response Protocol
                          </p>
                          <ol className="mt-2.5 space-y-2">
                            {track.protocolSteps.map((step, idx) => (
                              <li
                                key={step}
                                className="flex items-start gap-2.5 text-xs leading-relaxed text-[#1e293b] sm:text-sm"
                              >
                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 font-mono text-[11px] font-bold text-[#1d4ed8]">
                                  {idx + 1}
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>

                          <div className="mt-3 flex items-start gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs text-[#0f172a]">
                            <FileCheck2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1d4ed8]"
                              aria-hidden="true"
                            />
                            <span>
                              <strong>Ready Check:</strong> {track.readinessCheck}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* 3-Point Impact Check + Preventive Guardrails */}
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <div className="rounded-xl border border-slate-200 bg-[#f8fafc] p-5 lg:col-span-5">
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#1d4ed8]">
                        Quick Impact Filter
                      </p>
                      <h4 className="mt-1 font-display text-base font-bold text-[#0f172a]">
                        3 Questions Before Leaving Content Up
                      </h4>
                      <ol className="mt-3 space-y-2.5">
                        {moderationCalibration.impactChecks.map((check, idx) => (
                          <li
                            key={check}
                            className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-[#1e293b] sm:text-sm"
                          >
                            <span className="font-mono text-xs font-bold text-[#1d4ed8]">
                              0{idx + 1}
                            </span>
                            <span>{check}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-[#f8fafc] p-5 lg:col-span-7">
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#1d4ed8]">
                        Preventive Standards
                      </p>
                      <h4 className="mt-1 font-display text-base font-bold text-[#0f172a]">
                        Guardrails &amp; De-escalation Habits
                      </h4>
                      <div className="mt-3 space-y-2.5">
                        {moderationCalibration.preventiveGuardrails.map((item) => (
                          <div
                            key={item.title}
                            className="rounded-lg border border-slate-200 bg-white p-3.5"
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
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs text-slate-600 sm:text-sm">
                    Select any scenario below to reveal the calibrated response call and rationale used during remote moderator workshops.
                  </p>
                  {moderationCalibration.scenarios.map((scenario) => {
                    const isOpen = Boolean(revealedScenarios[scenario.code]);
                    const badgeStyle =
                      scenario.classificationTone === 'good-faith'
                        ? 'bg-[#eff6ff] text-[#1d4ed8] border-blue-200'
                        : scenario.classificationTone === 'bad-faith'
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-amber-50 text-amber-800 border-amber-200';

                    return (
                      <div
                        key={scenario.code}
                        className="overflow-hidden rounded-xl border border-slate-200 bg-[#f8fafc]"
                      >
                        <div className="bg-white p-5">
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="flex items-start gap-2.5">
                              <span className="mt-0.5 shrink-0 rounded bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-[#0f172a]">
                                {scenario.code}
                              </span>
                              <div>
                                <h4 className="font-display text-base font-bold text-[#0f172a]">
                                  {scenario.title}
                                </h4>
                                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                                  {scenario.situation}
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              aria-expanded={isOpen}
                              onClick={() => toggleScenario(scenario.code)}
                              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#1e293b] transition-colors hover:border-[#1d4ed8]/40 hover:text-[#1d4ed8]"
                            >
                              <span>{isOpen ? 'Hide Calibration Call' : 'Reveal Calibration Call'}</span>
                              {isOpen ? (
                                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                              ) : (
                                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                        </div>

                        {isOpen && (
                          <div className="border-t border-slate-200 p-5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                Calibrated Call:
                              </span>
                              <span
                                className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeStyle}`}
                              >
                                {scenario.classification}
                              </span>
                            </div>

                            <ol className="mt-3 space-y-1.5">
                              {scenario.recommendedAction.map((step, idx) => (
                                <li
                                  key={step}
                                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#1e293b] sm:text-sm"
                                >
                                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 font-mono text-[11px] font-bold text-[#1d4ed8]">
                                    {idx + 1}
                                  </span>
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ol>

                            <div className="mt-3.5 flex items-start gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs leading-relaxed text-slate-700">
                              <FileCheck2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1d4ed8]"
                                aria-hidden="true"
                              />
                              <span>
                                <strong className="text-[#0f172a]">Why this holds the norm:</strong>{' '}
                                {scenario.toneAndNormNote}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/80 p-3.5 text-xs leading-relaxed text-slate-800">
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                  aria-hidden="true"
                />
                <span>{moderationCalibration.governanceNote}</span>
              </div>
                </div>
              </div>
            )}

            {/* Print-Complete Governance & Calibration Packet (visible when printing) */}
            <div className="print-only-block hidden p-6">
              <div className="space-y-5">
                {moderationCalibration.tracks.map((track) => (
                  <div
                    key={`print-${track.id}`}
                    className="print-avoid-break rounded-lg border border-slate-300 p-4"
                  >
                    <p className="font-mono text-xs font-bold uppercase text-[#1d4ed8]">
                      {track.badge} — {track.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">{track.primaryGoal}</p>
                    <p className="mt-2 text-[11px] font-bold uppercase text-slate-700">Signals:</p>
                    <ul className="mt-0.5 list-disc space-y-0.5 pl-5 text-xs text-[#1e293b]">
                      {track.signals.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                    <p className="mt-2 text-[11px] font-bold uppercase text-slate-700">Protocol:</p>
                    <ol className="mt-0.5 list-decimal space-y-0.5 pl-5 text-xs text-[#1e293b]">
                      {track.protocolSteps.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ol>
                    <p className="mt-1.5 text-[11px] font-semibold text-[#1d4ed8]">
                      Ready Check: {track.readinessCheck}
                    </p>
                  </div>
                ))}

                <div className="print-avoid-break rounded-lg border border-slate-300 p-4">
                  <p className="font-mono text-xs font-bold uppercase text-[#1d4ed8]">
                    3-Question Impact Filter &amp; Guardrails
                  </p>
                  <ol className="mt-1.5 list-decimal space-y-0.5 pl-5 text-xs text-[#1e293b]">
                    {moderationCalibration.impactChecks.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ol>
                  <div className="mt-2.5 space-y-1.5 border-t border-slate-200 pt-2">
                    {moderationCalibration.preventiveGuardrails.map((g) => (
                      <p key={g.title} className="text-xs text-[#1e293b]">
                        <strong>{g.title}:</strong> {g.detail}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="print-avoid-break rounded-lg border border-slate-300 p-4">
                  <p className="font-mono text-xs font-bold uppercase text-[#1d4ed8]">
                    Cohort Calibration Scenarios
                  </p>
                  <div className="mt-2 space-y-3">
                    {moderationCalibration.scenarios.map((sc) => (
                      <div
                        key={`print-${sc.code}`}
                        className="print-avoid-break border-b border-slate-100 pb-2.5 last:border-b-0"
                      >
                        <p className="text-xs font-bold text-[#0f172a]">
                          [{sc.code}] {sc.title} —{' '}
                          <span className="text-[#1d4ed8]">{sc.classification}</span>
                        </p>
                        <p className="mt-0.5 text-xs text-slate-600">{sc.situation}</p>
                        <ol className="mt-1 list-decimal space-y-0.5 pl-5 text-xs text-[#1e293b]">
                          {sc.recommendedAction.map((a) => (
                            <li key={a}>{a}</li>
                          ))}
                        </ol>
                        <p className="mt-1 text-[11px] text-slate-700">
                          <strong>Norm Note:</strong> {sc.toneAndNormNote}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="text-[11px] font-medium text-slate-700">
                  {moderationCalibration.governanceNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
