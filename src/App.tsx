import React, { useState } from 'react';
import { ArtifactId, portfolioData } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VideoWalkthrough } from './components/VideoWalkthrough';
import { CaseStudies } from './components/CaseStudies';
import { SampleArtifacts } from './components/SampleArtifacts';
import { PhilosophyAndSkills } from './components/PhilosophyAndSkills';
import { ExperienceAndCredentials } from './components/ExperienceAndCredentials';
import { ContactFooter } from './components/ContactFooter';

export const App: React.FC = () => {
  const [focusedArtifact, setFocusedArtifact] = useState<{
    id: ArtifactId;
    seq: number;
  } | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-[#0f172a]">
      <a
        href="#main-content"
        className="print-hidden sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#0f172a] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]"
      >
        Skip to main content
      </a>

      <Navbar
        fullName={portfolioData.profile.fullName}
        email={portfolioData.profile.email}
        linkedInUrl={portfolioData.profile.linkedInUrl}
        navigation={portfolioData.navigation}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Hero
          profile={portfolioData.profile}
          proofMetrics={portfolioData.proofMetrics}
        />

        <VideoWalkthrough videoConfig={portfolioData.videoConfig} />

        <CaseStudies
          caseStudies={portfolioData.caseStudies}
          onSelectArtifact={(artifactId) =>
            setFocusedArtifact((prev) => ({
              id: artifactId,
              seq: (prev?.seq ?? 0) + 1,
            }))
          }
        />

        <SampleArtifacts
          sampleArtifacts={portfolioData.sampleArtifacts}
          authorName={portfolioData.profile.fullName}
          focusedArtifact={focusedArtifact?.id ?? null}
          focusRequestSeq={focusedArtifact?.seq ?? 0}
        />

        <PhilosophyAndSkills
          philosophy={portfolioData.philosophy}
          skillsAndTools={portfolioData.skillsAndTools}
        />

        <ExperienceAndCredentials
          experienceTimeline={portfolioData.experienceTimeline}
          education={portfolioData.education}
          certifications={portfolioData.certifications}
          profile={portfolioData.profile}
        />
      </main>

      <ContactFooter profile={portfolioData.profile} />
    </div>
  );
};

export default App;
