import React from 'react';
import { Clock, Layers, PlayCircle, Sparkles } from 'lucide-react';
import { VideoConfig } from '../data/portfolioData';

interface VideoWalkthroughProps {
  videoConfig: VideoConfig;
}

function resolveEmbedUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();

  // Loom share -> Loom embed
  const loomMatch = trimmed.match(/loom\.com\/share\/([a-zA-Z0-9]+)/);
  if (loomMatch?.[1]) {
    return `https://www.loom.com/embed/${loomMatch[1]}`;
  }

  // YouTube watch -> YouTube embed
  const ytWatchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (trimmed.includes('youtube.com/watch') && ytWatchMatch?.[1]) {
    return `https://www.youtube.com/embed/${ytWatchMatch[1]}`;
  }

  // youtu.be short link -> YouTube embed
  const ytShortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (ytShortMatch?.[1]) {
    return `https://www.youtube.com/embed/${ytShortMatch[1]}`;
  }

  return trimmed;
}

export const VideoWalkthrough: React.FC<VideoWalkthroughProps> = ({ videoConfig }) => {
  const normalizedEmbedUrl = videoConfig.embedUrl
    ? resolveEmbedUrl(videoConfig.embedUrl)
    : null;

  return (
    <section
      id="walkthrough"
      className="border-b border-slate-200 bg-[#f8fafc] py-14 sm:py-20 no-print-on-artifact"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1d4ed8]">
              {videoConfig.durationBadge}
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0f172a] sm:text-3xl">
              {videoConfig.heading}
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-slate-600">
            {videoConfig.subheading}
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left / Main Player or Preview Surface */}
            <div className="border-b border-slate-200 p-5 sm:p-7 lg:col-span-7 lg:border-b-0 lg:border-r">
              {normalizedEmbedUrl ? (
                <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-slate-200 bg-[#0f172a] shadow-inner">
                  <iframe
                    src={normalizedEmbedUrl}
                    title={videoConfig.heading}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="relative flex min-h-[250px] w-full flex-col justify-between gap-5 overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] p-5 text-white sm:min-h-[320px] sm:p-7">
                  {/* Top status bar inside preview frame */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] font-medium text-blue-200 ring-1 ring-white/15">
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-blue-300" aria-hidden="true" />
                      <span>{videoConfig.previewStatusLabel}</span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#1d4ed8] px-2.5 py-1 font-mono text-[11px] font-semibold text-white">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      2–3 MIN
                    </span>
                  </div>

                  {/* Center visual walkthrough preview diagram */}
                  <div className="flex flex-col items-start gap-4">
                    <div className="flex items-start gap-3 sm:items-center">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1d4ed8]/90 text-white ring-4 ring-blue-400/20 sm:h-12 sm:w-12">
                        <PlayCircle className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-display text-base font-bold leading-snug text-white sm:text-lg">
                          Facilitation Sample: Systems Rollout &amp; Tiered Job Aid Walkthrough
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">
                          Dylan Schaffer · Operational Enablement &amp; 48–72 Hr Ramp Methodology
                        </p>
                      </div>
                    </div>

                    <div className="grid w-full grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-2.5">
                      <div className="rounded-lg bg-white/5 p-2.5 ring-1 ring-white/10">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-blue-300">
                          01 · Context
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-slate-100">
                          Live Shift Friction Audit
                        </p>
                      </div>
                      <div className="rounded-lg bg-white/5 p-2.5 ring-1 ring-white/10">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-blue-300">
                          02 · Artifact
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-slate-100">
                          Tier 1 vs. Tier 2 Split
                        </p>
                      </div>
                      <div className="rounded-lg bg-white/5 p-2.5 ring-1 ring-white/10">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-blue-300">
                          03 · Readiness
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-slate-100">
                          72-Hr Milestone Sign-Off
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Bottom helper note */}
                  <div className="border-t border-white/10 pt-3 text-xs leading-relaxed text-slate-300">
                    <p>{videoConfig.previewSummary}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Right / Walkthrough Agenda Chapters */}
            <div className="flex flex-col justify-between bg-[#f8fafc]/60 p-5 sm:p-7 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1e293b]">
                  <Layers className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
                  <span>Walkthrough Structure</span>
                </div>

                <ol className="mt-4 space-y-4">
                  {videoConfig.chapters.map((chapter) => (
                    <li
                      key={chapter.timestamp}
                      className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-[#0f172a]">
                          {chapter.title}
                        </span>
                        <span className="shrink-0 rounded bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#1d4ed8]">
                          {chapter.timestamp}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {chapter.summary}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4">
                <a
                  href="#artifacts"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1d4ed8] hover:text-[#1e40af] hover:underline"
                >
                  <span>Jump to live interactive job aids ↓</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
