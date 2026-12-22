import React from 'react';
import { ExternalLink, MapPin, Send } from 'lucide-react';
import { PortfolioData } from '../data/portfolioData';
import { CopyEmailButton } from './CopyEmailButton';

interface ContactFooterProps {
  profile: PortfolioData['profile'];
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ profile }) => {
  return (
    <footer id="contact" className="bg-white no-print-on-artifact">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="rounded-2xl border border-slate-200 border-t-4 border-t-[#1d4ed8] bg-[#f8fafc] p-7 shadow-editorial sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1d4ed8]">
                Get in Touch
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0f172a] sm:text-3xl">
                Let&apos;s talk about onboarding, enablement, or operations training.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                I&apos;m open to remote roles across the US—and local opportunities around St. George, UT—in Learning &amp; Development, operational enablement, customer or staff training, and change readiness.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-slate-600 sm:text-sm">
                <MapPin className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
                <span>{profile.location}</span>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <CopyEmailButton
                email={profile.email}
                variant="primary"
                showAddress={true}
                className="w-full justify-center"
              />

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0f172a] transition-colors hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
                >
                  <Send className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
                  <span>Open Email Client</span>
                </a>

                <a
                  href={profile.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0f172a] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e293b]"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slim Slate Colophon Bar */}
      <div className="border-t border-slate-200 bg-[#0f172a] py-5 text-slate-300">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="font-display font-semibold text-white">{profile.fullName}</span>
            <span className="text-slate-500">·</span>
            <span>{profile.location}</span>
          </div>
          <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:flex-wrap sm:gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="transition-colors hover:text-white"
            >
              {profile.email}
            </a>
            <span className="hidden text-slate-600 sm:inline">·</span>
            <a
              href={profile.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              {profile.linkedInDisplay}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
