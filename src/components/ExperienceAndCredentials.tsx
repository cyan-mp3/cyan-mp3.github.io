import React from 'react';
import { Award, Briefcase, ExternalLink, GraduationCap, Users } from 'lucide-react';
import { PortfolioData } from '../data/portfolioData';
import { CopyEmailButton } from './CopyEmailButton';

interface ExperienceAndCredentialsProps {
  experienceTimeline: PortfolioData['experienceTimeline'];
  education: PortfolioData['education'];
  certifications: PortfolioData['certifications'];
  profile: PortfolioData['profile'];
}

export const ExperienceAndCredentials: React.FC<ExperienceAndCredentialsProps> = ({
  experienceTimeline,
  education,
  certifications,
  profile,
}) => {
  return (
    <section
      id="experience"
      className="border-b border-slate-200 bg-[#f8fafc] py-14 sm:py-20 no-print-on-artifact"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Experience Timeline */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1d4ed8]">
                Operational Track Record
              </span>
            </div>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0f172a] sm:text-3xl">
              Experience Timeline
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Enablement, onboarding architecture, systems rollouts, and remote cohort leadership.
            </p>

            <div className="relative mt-8 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-0.5 before:bg-slate-200">
              {experienceTimeline.map((entry) => (
                <div key={`${entry.organization}-${entry.period}`} className="relative pl-9">
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 left-0 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#1d4ed8] bg-white"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#1d4ed8]" />
                  </span>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-editorial sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-[#0f172a]">
                        {entry.organization}
                      </h3>
                      <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-[#1e293b]">
                        {entry.period}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="rounded bg-[#eff6ff] px-2.5 py-0.5 text-xs font-semibold text-[#1d4ed8]">
                        {entry.focusTag}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {entry.teamScope}
                      </span>
                    </div>

                    <ul className="mt-3.5 space-y-2">
                      {entry.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1d4ed8]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {entry.communityLeadership && (
                      <div className="mt-4 rounded-xl border border-slate-200/90 bg-[#f8fafc] p-3.5 sm:p-4">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1d4ed8]">
                            <Users className="h-3.5 w-3.5" aria-hidden="true" />
                            {entry.communityLeadership.label}
                          </span>
                          <span className="text-slate-300" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-xs font-semibold text-[#0f172a]">
                            {entry.communityLeadership.role}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs font-semibold text-[#0f172a] sm:text-sm">
                          {entry.communityLeadership.organization}
                          {entry.communityLeadership.formerName && (
                            <span className="font-normal text-slate-500">
                              {' '}
                              ({entry.communityLeadership.formerName})
                            </span>
                          )}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                          {entry.communityLeadership.summary}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Certifications, Education, and LinkedIn Profile Card */}
          <div className="space-y-6 lg:col-span-5">
            {/* Certifications */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-editorial">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1d4ed8]">
                  Credentials &amp; Training
                </span>
              </div>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#0f172a]">
                Certifications &amp; Workshops
              </h3>

              <div className="mt-5 space-y-3.5">
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-xl border border-slate-200 bg-[#f8fafc] p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display text-sm font-bold text-[#0f172a]">
                        {cert.title}
                      </p>
                      {cert.dateLabel && (
                        <span className="shrink-0 rounded bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#1d4ed8]">
                          {cert.dateLabel}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{cert.issuerOrType}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-editorial">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1d4ed8]">
                  Academic Background
                </span>
              </div>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#0f172a]">
                Education
              </h3>

              <div className="mt-5 space-y-3.5">
                {education.map((edu) => (
                  <div
                    key={edu.institution}
                    className="rounded-xl border border-slate-200 bg-[#f8fafc] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-display text-sm font-bold text-[#0f172a]">
                        {edu.institution}
                      </p>
                      <span className="rounded bg-slate-200/70 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#1e293b]">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#1e293b]">
                      {edu.program} · {edu.field}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct LinkedIn & Contact Card (No PDF Resume Button by design) */}
            <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-white to-[#eff6ff]/70 p-6 shadow-editorial">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1d4ed8]">
                Full Career Profile
              </p>
              <h3 className="mt-1.5 font-display text-lg font-bold text-[#0f172a]">
                Connect via LinkedIn or Direct Email
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                View complete role history and endorsements on LinkedIn, or reach out directly to discuss L&amp;D, systems enablement, and operational training roles.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href={profile.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0f172a] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1e293b] sm:text-sm"
                >
                  <span>View LinkedIn Profile</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <CopyEmailButton
                  email={profile.email}
                  variant="outline"
                  showAddress={false}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
