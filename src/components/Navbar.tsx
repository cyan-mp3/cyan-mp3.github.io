import React, { useEffect, useState } from 'react';
import { ExternalLink, Menu, X } from 'lucide-react';
import { NavItem } from '../data/portfolioData';
import { CopyEmailButton } from './CopyEmailButton';

interface NavbarProps {
  fullName: string;
  email: string;
  linkedInUrl: string;
  navigation: NavItem[];
}

export const Navbar: React.FC<NavbarProps> = ({
  fullName,
  email,
  linkedInUrl,
  navigation,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md no-print-on-artifact print-hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] rounded-md"
        >
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center motion-safe:animate-float-subtle">
            <img
              src="/burning_spellbook_logo.svg"
              alt=""
              aria-hidden="true"
              className="h-9 w-9 object-contain transition-transform group-hover:scale-[1.03]"
            />
          </span>
          <div className="flex flex-col">
            <span className="whitespace-nowrap font-display text-base font-bold leading-tight text-[#0f172a]">
              {fullName}
            </span>
            <span className="whitespace-nowrap text-[11px] font-medium tracking-wide text-slate-500">
              L&amp;D &amp; Enablement Portfolio
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-[#1e293b] transition-colors hover:text-[#1d4ed8]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <div className="hidden sm:flex shrink-0 items-center gap-2.5">
            <a
              href={linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#1e293b] transition-colors hover:border-[#1d4ed8]/40 hover:bg-blue-50 hover:text-[#1d4ed8]"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <CopyEmailButton email={email} variant="subtle" showAddress={false} className="shrink-0 whitespace-nowrap" />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-[#0f172a] hover:bg-slate-100 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-panel"
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#1e293b] hover:bg-slate-50 hover:text-[#1d4ed8]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
            <CopyEmailButton email={email} variant="outline" showAddress={true} className="w-full justify-center" />
            <a
              href={linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0f172a] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1e293b]"
            >
              <span>Connect on LinkedIn</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
