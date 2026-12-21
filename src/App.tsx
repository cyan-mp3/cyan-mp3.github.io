import React, { useState } from 'react';
import { portfolioData } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VideoWalkthrough } from './components/VideoWalkthrough';
import { CaseStudies } from './components/CaseStudies';
import { SampleArtifacts } from './components/SampleArtifacts';
import { PhilosophyAndSkills } from './components/PhilosophyAndSkills';
import { ExperienceAndCredentials } from './components/ExperienceAndCredentials';
import { ContactFooter } from './components/ContactFooter';

export const App: React.FC = () => {
  const [focusedArtifact, setFocusedArtifact] = useState<
    'pms-job-aid' | 'onboarding-roadmap' | null
  >(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-[#0f172a]">
      <Navbar
        fullName={portfolioData.profile.fullName}
        email={portfolioData.profile.email}
        linkedInUrl={portfolioData.profile.linkedInUrl}
        navigation={portfolioData.navigation}
      />

      <main className="flex-1">
        <Hero
          profile={portfolioData.profile}
          proofMetrics={portfolioData.proofMetrics}
        />

        <VideoWalkthrough videoConfig={portfolioData.videoConfig} />

        <CaseStudies
          caseStudies={portfolioData.caseStudies}
          onSelectArtifact={(artifactId) => setFocusedArtifact(artifactId)}
        />

        <SampleArtifacts
          sampleArtifacts={portfolioData.sampleArtifacts}
          authorName={portfolioData.profile.fullName}
          focusedArtifact={focusedArtifact}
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
