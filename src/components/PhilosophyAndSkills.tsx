import React from 'react';
import { BookOpen, Wrench } from 'lucide-react';
import { PortfolioData } from '../data/portfolioData';

interface PhilosophyAndSkillsProps {
  philosophy: PortfolioData['philosophy'];
  skillsAndTools: PortfolioData['skillsAndTools'];
}

export const PhilosophyAndSkills: React.FC<PhilosophyAndSkillsProps> = ({
  philosophy,
  skillsAndTools,
}) => {
  return (
    <section
      id="philosophy"
      className="border-b border-slate-200 bg-white py-14 sm:py-20 no-print-on-artifact"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* "How I Train" 4 Pillars */}
        <div>
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1d4ed8]">
              Instructional Methodology
            </span>
          </div>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0f172a] sm:text-3xl">
            {philosophy.heading}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {philosophy.subheading}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {philosophy.pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 shadow-editorial transition-shadow hover:shadow-editorialHover"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-md bg-[#eff6ff] px-2.5 py-1 font-mono text-xs font-semibold text-[#1d4ed8]">
                    {pillar.principle}
                  </span>
                  <span className="font-mono text-sm font-bold text-slate-400">
                    Pillar {pillar.number}
                  </span>
                </div>
                <h3 className="mt-3.5 font-display text-lg font-bold text-[#0f172a]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {pillar.practice}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Categorized Skills & Tools */}
        <div className="mt-16 border-t border-slate-200 pt-14">
          <div className="flex items-center gap-2">
            <Wrench className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1d4ed8]">
              Tools, Systems &amp; Domains
            </span>
          </div>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0f172a] sm:text-3xl">
            {skillsAndTools.heading}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {skillsAndTools.subheading}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {skillsAndTools.categories.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-editorial"
              >
                <h3 className="font-display text-base font-bold text-[#0f172a] sm:text-lg">
                  {group.category}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{group.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-200 bg-[#f8fafc] px-3 py-1.5 text-xs font-medium text-[#1e293b]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
