export interface NavItem {
  label: string;
  href: string;
}

export interface ProofMetric {
  value: string;
  label: string;
  context: string;
}

export interface VideoAgendaChapter {
  timestamp: string;
  title: string;
  summary: string;
}

export interface VideoConfig {
  embedUrl: string | null;
  durationBadge: string;
  heading: string;
  subheading: string;
  previewStatusLabel: string;
  previewSummary: string;
  chapters: VideoAgendaChapter[];
}

export interface CaseStudyOrganization {
  name: string;
  period: string;
  scope: string;
}

export type ArtifactId = 'pms-job-aid' | 'onboarding-roadmap' | 'moderation-calibration';

export interface CaseStudy {
  id: string;
  numberLabel: string;
  shortLabel: string;
  category: string;
  title: string;
  subtitle: string;
  organizations: CaseStudyOrganization[];
  keyMetrics: string[];
  linkedArtifactId?: ArtifactId;
  linkedArtifactLabel?: string;
  challenge: {
    summary: string;
    points: string[];
  };
  approach: {
    summary: string;
    points: string[];
  };
  artifacts: {
    summary: string;
    deliverables: {
      title: string;
      detail: string;
    }[];
  };
  outcome: {
    summary: string;
    highlights: string[];
  };
}

export interface PmsWorkflowBlock {
  code: string;
  title: string;
  trigger: string;
  steps: string[];
  verificationCheck: string;
}

export interface PmsTierData {
  id: 'tier-1' | 'tier-2';
  badge: string;
  name: string;
  audience: string;
  usageRule: string;
  purpose: string;
  workflows: PmsWorkflowBlock[];
  escalationOrGovernanceNote: string;
}

export interface OnboardingChecklistItem {
  id: string;
  task: string;
  method: 'Guided Walkthrough' | 'Shadow & Co-Execute' | 'Solo Verification' | 'Cross-Training Drill';
  owner: string;
  readinessStandard: string;
}

export interface OnboardingDayPlan {
  id: 'day-1' | 'day-2' | 'day-3';
  dayLabel: string;
  windowLabel: string;
  theme: string;
  objective: string;
  items: OnboardingChecklistItem[];
  milestoneSignOff: string;
}

export interface GovernanceTrack {
  id: 'good-faith' | 'bad-faith';
  badge: string;
  title: string;
  primaryGoal: string;
  signals: string[];
  protocolSteps: string[];
  readinessCheck: string;
}

export interface CalibrationScenario {
  code: string;
  title: string;
  situation: string;
  classification:
    | 'Good-Faith · Coach & Redirect'
    | 'Bad-Faith · Remove & Escalate'
    | 'De-escalation · Calm Reset';
  classificationTone: 'good-faith' | 'bad-faith' | 'de-escalation';
  recommendedAction: string[];
  toneAndNormNote: string;
}

export interface PhilosophyPillar {
  number: string;
  title: string;
  principle: string;
  practice: string;
}

export interface SkillCategory {
  category: string;
  description: string;
  items: string[];
}

export interface ExperienceLeadershipNote {
  label: string;
  organization: string;
  formerName?: string;
  role: string;
  summary: string;
}

export interface ExperienceEntry {
  organization: string;
  period: string;
  focusTag: string;
  teamScope: string;
  highlights: string[];
  communityLeadership?: ExperienceLeadershipNote;
}

export interface EducationEntry {
  institution: string;
  program: string;
  field: string;
  period: string;
}

export interface CertificationEntry {
  title: string;
  issuerOrType: string;
  dateLabel?: string;
}

export interface PortfolioData {
  profile: {
    fullName: string;
    roleHeadline: string;
    location: string;
    email: string;
    linkedInUrl: string;
    linkedInDisplay: string;
    heroTagline: string;
    heroSummary: string;
  };
  navigation: NavItem[];
  proofMetrics: ProofMetric[];
  videoConfig: VideoConfig;
  caseStudies: CaseStudy[];
  sampleArtifacts: {
    sectionHeading: string;
    sectionSubheading: string;
    sanitizationNotice: string;
    pmsJobAid: {
      id: 'pms-job-aid';
      docCode: string;
      title: string;
      subtitle: string;
      contextNote: string;
      tiers: PmsTierData[];
    };
    onboardingRoadmap: {
      id: 'onboarding-roadmap';
      docCode: string;
      title: string;
      subtitle: string;
      contextNote: string;
      days: OnboardingDayPlan[];
    };
    moderationCalibration: {
      id: 'moderation-calibration';
      docCode: string;
      title: string;
      subtitle: string;
      contextNote: string;
      tracks: GovernanceTrack[];
      impactChecks: string[];
      preventiveGuardrails: {
        title: string;
        detail: string;
      }[];
      scenarios: CalibrationScenario[];
      governanceNote: string;
    };
  };
  philosophy: {
    heading: string;
    subheading: string;
    pillars: PhilosophyPillar[];
  };
  skillsAndTools: {
    heading: string;
    subheading: string;
    categories: SkillCategory[];
  };
  experienceTimeline: ExperienceEntry[];
  education: EducationEntry[];
  certifications: CertificationEntry[];
}

export const portfolioData: PortfolioData = {
  profile: {
    fullName: 'Dylan Schaffer',
    roleHeadline: 'Learning & Development · Systems Enablement · Operations Training',
    location: 'St. George, UT · Remote US',
    email: 'schaffer.dylan.dba@gmail.com',
    linkedInUrl: 'https://www.linkedin.com/in/dylanschaffer',
    linkedInDisplay: 'linkedin.com/in/dylanschaffer',
    heroTagline:
      'I build training and documentation that hold up on a live shift.',
    heroSummary:
      "I've led training across busy hotels, property management teams, and large remote volunteer groups. Most of that work starts the same way—taking complicated software rollouts and everyday SOPs and turning them into clear job aids and hands-on practice people can use without guessing.",
  },

  navigation: [
    { label: 'Walkthrough', href: '#walkthrough' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Sample Artifacts', href: '#artifacts' },
    { label: 'How I Train', href: '#philosophy' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ],

  proofMetrics: [
    {
      value: '48–72 hr',
      label: 'Structured New-Hire Ramp SOP',
      context: 'Day-by-day onboarding that moves new hires from watching a shift to running it solo.',
    },
    {
      value: '100+',
      label: 'Remote Moderators Onboarded',
      context: 'Trained in remote cohorts of 8–12 to sustain an active roster of 20–30+ volunteers across time zones.',
    },
    {
      value: 'Tier 1 & 2',
      label: 'Oracle Opera PMS Enablement',
      context: 'Quick-start sheets for routine desk work paired with deeper reference guides for rare billing and room snags.',
    },
    {
      value: '20+ & 5-Person',
      label: 'Multi-Site & Core Team Scope',
      context: 'Hands-on training spanning larger hotel crews, compact property teams, and incoming property managers.',
    },
  ],

  videoConfig: {
    embedUrl: null,
    durationBadge: '2–3 Min Facilitation Walkthrough',
    heading: 'A Quick Tour of How I Build Training',
    subheading:
      'In 2–3 minutes, I walk through a real workflow from start to finish—how I decide what goes on the page and how I test whether it works.',
    previewStatusLabel: 'Walkthrough Slot Configured · Ready for Loom / YouTube Embed',
    previewSummary:
      "I'll be posting a short walkthrough video here soon. Until then, you can scroll down to read the full case studies and click through the live sample job aids.",
    chapters: [
      {
        timestamp: '0:00 – 0:45',
        title: 'Finding Where Shifts Stall',
        summary:
          'How I watch a busy shift to pinpoint which errors happen often and which ones cause the biggest downstream headaches.',
      },
      {
        timestamp: '0:45 – 1:45',
        title: 'Splitting Quick-Starts from Deep Reference',
        summary:
          'Why I keep everyday steps on one clean sheet and move complex exceptions into a separate playbook.',
      },
      {
        timestamp: '1:45 – 2:30',
        title: 'Checking Readiness Before Going Solo',
        summary:
          'How I use live practice and shift sign-offs to make sure people can handle the work on their own.',
      },
    ],
  },

  caseStudies: [
    {
      id: 'opera-pms-rollout',
      numberLabel: 'Case Study 01',
      shortLabel: 'Oracle Opera PMS',
      category: 'Systems Enablement & Change Management',
      title: 'Oracle Opera PMS Rollout & Tiered Job Aids',
      subtitle:
        'Rolling out Oracle Opera PMS to a 5-person resort team with reference guides built for the front desk.',
      organizations: [
        {
          name: "Flanigan's Resort Inc.",
          period: 'Feb 2022 – Dec 2024',
          scope: '5-person core team · Oracle Opera PMS rollout',
        },
      ],
      keyMetrics: ['Oracle Opera PMS', '5-Person Core Team', 'Tier 1 & Tier 2 Job Aids'],
      linkedArtifactId: 'pms-job-aid',
      linkedArtifactLabel: 'Inspect Interactive Tiered PMS Job Aid',
      challenge: {
        summary:
          "We had to make the switch while the resort stayed open and busy. Learning Opera through shadowing alone typically took 1–3 weeks, and the front desk couldn't stop to dig through dense vendor manuals.",
        points: [
          'Standard vendor documentation was too long and buried the exact steps staff needed during guest check-in and folio routing.',
          'Everyone across shifts had to enter transactions the same way, because one small mistake earlier in the day could throw off evening balancing and audits.',
          'Rare edge cases like split folios or mid-stay room moves needed clear rules without crowding the everyday reference sheets.',
        ],
      },
      approach: {
        summary:
          'I organized the rollout around how often a task actually happens and how much damage a mistake can cause, splitting our documentation into two tiers.',
        points: [
          'I started with the highest-frequency desk tasks, pairing hands-on walkthroughs with short checklists staff could keep open right at the counter.',
          'Routine daily workflows went into a Tier 1 Quick-Start sheet, while rare troubleshooting moved to a Tier 2 Deep Reference guide with clear rules on when to stop and escalate.',
          'To make sure the habits stuck during real work, I built verification checks directly into shift opening, guest departure, and end-of-shift balancing.',
        ],
      },
      artifacts: {
        summary:
          'I put together desk-ready guides and practice scenarios tailored to how the resort actually ran.',
        deliverables: [
          {
            title: 'Tier 1 Daily Quick-Start Job Aids',
            detail:
              'One-page workflow cards covering shift opening, reservations, arrivals, folio settlement, and room status checks.',
          },
          {
            title: 'Tier 2 Deep Reference Playbook',
            detail:
              'Step-by-step exception guides for split billing, room transfers, authorization mismatches, and shift reconciliation.',
          },
          {
            title: 'Rollout Practice Checklists',
            detail:
              'Guided shift scenarios I used to confirm each team member could run core desk workflows on their own.',
          },
        ],
      },
      outcome: {
        summary:
          'Hands-on training was still necessary, but turning the system into a digestible desk guide got staff comfortable running everyday workflows within a week, outside of rare edge cases.',
        highlights: [
          'Rolling out Opera with consistent desk workflows prevented double bookings and manual data entry errors.',
          'Clear everyday steps sped up booking, check-in, and check-out for the 5-person core team.',
          'When an unusual billing or room issue came up, staff had a direct lookup and escalation path instead of guessing or asking around for a workaround.',
        ],
      },
    },
    {
      id: 'onboarding-sop-cross-training',
      numberLabel: 'Case Study 02',
      shortLabel: '48–72 Hr Onboarding',
      category: 'Onboarding Architecture & Cross-Training',
      title: '48–72 Hour New-Hire Onboarding SOP & Cross-Training',
      subtitle:
        'Replacing informal shadowing with a repeatable three-day onboarding and cross-training plan for frontline teams and new property managers.',
      organizations: [
        {
          name: "Flanigan's Inn Inc.",
          period: 'Apr 2016 – Jan 2022',
          scope: '20+ staff · 48–72 hr onboarding SOP & cross-training',
        },
        {
          name: 'Equity LifeStyle Properties',
          period: 'May 2025 – Present',
          scope: '5-person team & new property manager onboarding',
        },
      ],
      keyMetrics: ['48–72 Hr Ramp SOP', '20+ Staff Cross-Trained', '5-Person Team & New Manager Onboarding'],
      linkedArtifactId: 'onboarding-roadmap',
      linkedArtifactLabel: 'Inspect Interactive 48–72 Hr Onboarding Roadmap',
      challenge: {
        summary:
          'When a property relies on informal shadowing, new hires pick up the habits of whoever happens to be working that shift, and important details slip through the cracks.',
        points: [
          "At Flanigan's Inn Inc., I needed a reliable way to get new hires across a 20+ person staff shift-ready within their first 48–72 hours.",
          'Later, at Equity LifeStyle Properties, keeping operations steady meant cross-training a 5-person team while also building a structured handoff for an incoming property manager.',
          'Without written sign-offs, different shift leads covered different parts of the job, leaving gaps that only showed up during busy periods.',
        ],
      },
      approach: {
        summary:
          'I built a three-day SOP around progressive ownership—Observe, Co-Execute, then Verify—so every new hire hit the same milestones.',
        points: [
          'Day 1 (0–24 hours) focuses on property context, safety and compliance basics, and structured shadowing of core daily routines.',
          "Day 2 (24–48 hours) puts the new hire in the driver's seat to run core tools and guest or resident interactions with live coaching.",
          'Day 3 (48–72 hours) checks solo execution, starts cross-training on neighboring duties, and shifts into a leadership handoff track when onboarding a new property manager.',
        ],
      },
      artifacts: {
        summary:
          'I built printable checklists and cross-training guides that work for both frontline associates and incoming property leadership.',
        deliverables: [
          {
            title: '48–72 Hour New-Hire Onboarding SOP',
            detail:
              'Day 1, Day 2, and Day 3 milestone checklists pairing trainer demonstrations with clear sign-off criteria.',
          },
          {
            title: 'Multi-Role Cross-Training Matrix',
            detail:
              'Workflow guides that let staff step into neighboring roles smoothly across both larger hotel crews and small property teams.',
          },
          {
            title: 'New Property Manager Onboarding Guide',
            detail:
              'A handoff roadmap documenting recurring property workflows, vendor and team rhythms, and local SOPs at Equity LifeStyle Properties.',
          },
        ],
      },
      outcome: {
        summary:
          'Both operations moved from informal shadowing to a repeatable ramp that trainers and incoming team members could follow without guessing.',
        highlights: [
          'Trainers and new hires worked from the same written sign-offs, so nobody had to guess what had been covered before solo shifts began.',
          "Multi-role cross-training across the 20+ person staff at Flanigan's Inn Inc. gave departments broader shift coverage.",
          'At Equity LifeStyle Properties, the same framework supported cross-training for a 5-person team and gave the incoming property manager a documented transition.',
        ],
      },
    },
    {
      id: 'remote-moderator-cohorts',
      numberLabel: 'Case Study 03',
      shortLabel: 'Moderator Cohorts',
      category: 'Remote Cohort Facilitation & Governance Curriculum',
      title: 'Scaling Remote Volunteer Moderator Cohorts & Safety Guides',
      subtitle:
        'Moving remote volunteer moderation from one-off onboarding to small training cohorts backed by clear governance guides.',
      organizations: [
        {
          name: 'Riot Games / Discord Communities',
          period: 'Jan 2019 – Jan 2021',
          scope: 'Cohorts of 8–12 · 20–30+ active · 100+ total moderators',
        },
      ],
      keyMetrics: ['Cohorts of 8–12', '20–30+ Active Roster', '100+ Total Onboarded'],
      linkedArtifactId: 'moderation-calibration',
      linkedArtifactLabel: 'Inspect Interactive Moderation Calibration Guide',
      challenge: {
        summary:
          'High-volume gaming communities run around the clock across time zones, so uneven volunteer judgment can quickly turn minor friction into wider chat problems.',
        points: [
          "Bringing volunteers on one at a time couldn't keep up with community activity and led to inconsistent calls during fast-moving chats.",
          "When small rule-testing went ignored, broader toxicity spread quickly because moderators didn't share a clear preventative standard.",
          'Volunteers worked across time zones, so they needed short, self-contained guides and practice exercises they could finish on their own before going live.',
        ],
      },
      approach: {
        summary:
          'I replaced one-off training with remote cohorts of 8–12 learners anchored in the Broken Window Theory framework and live scenario practice.',
        points: [
          'Our moderation standard centered on addressing small, visible rule-testing early and calmly so community norms held before behavior escalated.',
          'Each cohort worked through sanitized real-world chat logs, escalation drills, and mentored shadow shifts so new volunteers practiced making consistent calls together.',
          'I also wrote structured reference guides aligned with Discord Moderator Academy / Safety Library learning paths so volunteers had a dependable playbook across time zones.',
        ],
      },
      artifacts: {
        summary:
          'I created cohort syllabi, practice scenario banks, and written handbooks tailored for distributed volunteer teams.',
        deliverables: [
          {
            title: 'Remote Cohort Curriculum (8–12 Learners)',
            detail:
              'A repeatable track combining self-paced pre-reading, live calibration workshops, and mentored shadow shifts.',
          },
          {
            title: 'Broken Window Theory Governance Guide',
            detail:
              'A written handbook turning proactive norm-setting and calm de-escalation into everyday standards for Discord Moderator Academy / Safety Library initiatives.',
          },
          {
            title: 'Escalation & Calibration Scenario Bank',
            detail:
              'Tiered chat examples and response templates to keep moderation tone, documentation, and shift handoffs consistent.',
          },
        ],
      },
      outcome: {
        summary:
          'The cohort model gave these Riot Games and Discord communities a steady pipeline of trained moderators working from the same playbook.',
        highlights: [
          'I recruited, trained, and onboarded 100+ remote volunteer moderators across repeatable cohorts.',
          'The program sustained an active roster of 20–30+ volunteers applying consistent enforcement and de-escalation across time zones.',
          'Volunteer leads walked away with reusable governance guides they could keep using for future moderator classes.',
        ],
      },
    },
  ],

  sampleArtifacts: {
    sectionHeading: 'Interactive Sample Artifacts',
    sectionSubheading:
      'Take a closer look at how I put operational documentation together. You can toggle between tiers, onboarding days, and calibration scenarios right here, or hit "Print / Save as PDF" for a clean copy.',
    sanitizationNotice:
      'Sanitized Examples Only — All proprietary system codes, internal account details, and property-specific names have been replaced with generic instructional placeholders.',

    pmsJobAid: {
      id: 'pms-job-aid',
      docCode: 'SOP-PMS-101 · ILLUSTRATIVE',
      title: 'Tiered PMS Quick-Start & Exception Job Aid',
      subtitle:
        'A sample two-tier front-desk job aid modeled on the daily workflows and exception handling from my resort PMS rollout.',
      contextNote:
        'Design intent: Keep routine daily actions on one quick-scan Tier 1 sheet, and put unusual billing snags and room changes into a separate Tier 2 playbook.',
      tiers: [
        {
          id: 'tier-1',
          badge: 'Tier 1 · Daily Quick-Start',
          name: 'High-Frequency Shift Execution',
          audience: 'All Front-Desk & Core Operations Staff (Live Shift Desk Card)',
          usageRule: 'Use during live guest interactions and routine shift openings, arrivals, and departures.',
          purpose:
            'Provides rapid, zero-ambiguity verification steps for the core daily PMS cycle so staff never hunt through dense manuals at the desk.',
          workflows: [
            {
              code: 'T1-01',
              title: 'Shift Opening & Cashier Readiness',
              trigger: 'Start of shift prior to accepting payments or modifying folios.',
              steps: [
                'Sign in with individual operator ID and open assigned cashier session.',
                'Verify Arrivals, Stayovers, and Due-Outs dashboard counts match housekeeping status board.',
                'Review Shift Handoff Log for pending folio notes, late check-outs, or room blocks.',
              ],
              verificationCheck: 'Cashier ID active + Arrivals room-status discrepancies resolved before peak check-in.',
            },
            {
              code: 'T1-02',
              title: 'Standard Guest Arrival & Check-In',
              trigger: 'Guest arrives at desk with confirmed reservation.',
              steps: [
                'Locate reservation by last name or confirmation number; confirm stay dates and room type.',
                'Verify room status reads Inspected/Clean, confirm government ID, and capture chip payment authorization.',
                'Confirm contact email/folio preference, issue room keys, and mark reservation Checked In.',
              ],
              verificationCheck: 'Authorization approved indicator visible + room status updated to Occupied.',
            },
            {
              code: 'T1-03',
              title: 'Standard Departure & Folio Settlement',
              trigger: 'Guest checks out at end of stay with single payment method.',
              steps: [
                'Open active guest folio and review nightly room/tax postings and any incidental charges with guest.',
                'Settle balance to verified payment method on file (or process requested tender) until balance reads zero.',
                'Deliver itemized receipt (print or email) and update PMS reservation status to Checked Out.',
              ],
              verificationCheck: 'Folio balance = 0.00 + room automatically queued to Housekeeping Dirty status.',
            },
          ],
          escalationOrGovernanceNote:
            'Escalation Rule: If a folio has split routing, third-party virtual card billing, mid-stay room transfer, or an authorization mismatch, pause and switch immediately to Tier 2 Deep Reference.',
        },
        {
          id: 'tier-2',
          badge: 'Tier 2 · Deep Reference',
          name: 'Exception Handling & Folio Troubleshooting',
          audience: 'Core Operations Team & Shift Leads (Back-Office / Binder Reference)',
          usageRule: 'Consult when a transaction deviates from standard single-folio arrival/departure.',
          purpose:
            'Protects audit accuracy by walking staff step-by-step through multi-window billing, mid-stay room changes, and end-of-shift variance resolution.',
          workflows: [
            {
              code: 'T2-01',
              title: 'Split Folio & Third-Party Virtual Card Routing',
              trigger: 'Reservation requires room/tax billed to Window B (Virtual Card) and incidentals to Guest Card.',
              steps: [
                'Open Folio Routing instructions BEFORE check-in completion; confirm Window A (Guest) and Window B (Routing/Virtual Card) exist.',
                'Verify Room & Tax transaction codes route exclusively to Window B; capture Guest personal card on Window A for incidentals only.',
                'At check-out, settle Window B strictly against the virtual card exact authorized amount—never overwrite Window B with Guest personal card.',
              ],
              verificationCheck: 'Window A balance = 0.00 and Window B balance = 0.00 prior to Checked Out status.',
            },
            {
              code: 'T2-02',
              title: 'Mid-Stay Room Move & Housekeeping Sync',
              trigger: 'Occupied guest transfers to a different room after keys were issued.',
              steps: [
                'Confirm destination room status is Inspected/Clean and matches rate category (or document complimentary upgrade reason code).',
                'Execute Room Move inside active reservation record and select accurate Housekeeping status for the vacated room (Dirty vs. Out-of-Order).',
                'Re-encode guest keys for new room number and notify Housekeeping lead of both room status updates.',
              ],
              verificationCheck: 'Active folio reflects new room number + vacated room flagged for inspection/service.',
            },
            {
              code: 'T2-03',
              title: 'End-of-Shift Cashier Variance Audit',
              trigger: 'Cashier closure report does not match terminal batch or cash/check drop.',
              steps: [
                'Run Cashier Transaction Journal filtered to current operator ID and compare line-by-line against payment terminal totals.',
                'Identify duplicate postings, unclosed folio windows, or misclassified tender types; apply documented adjustment code with mandatory comment.',
                'If variance remains unresolved after journal audit, log ticket number and full folio details in Shift Audit Log for manager review.',
              ],
              verificationCheck: 'Cashier Journal matches terminal totals OR documented variance log signed prior to shift close.',
            },
          ],
          escalationOrGovernanceNote:
            'Audit Governance: Never delete or force-balance an unexplained variance. Every manual adjustment code requires a descriptive note citing reservation ID and reason.',
        },
      ],
    },

    onboardingRoadmap: {
      id: 'onboarding-roadmap',
      docCode: 'SOP-ONB-4872 · ILLUSTRATIVE',
      title: '48–72 Hour New-Hire Onboarding & Cross-Training Roadmap',
      subtitle:
        'A sample three-day ramp checklist you can click through in-browser or print for shift sign-offs.',
      contextNote:
        'Design intent: Give both the trainer and the incoming hire—whether frontline staff or a new property manager—a clear map of the first three days so nothing depends on memory.',
      days: [
        {
          id: 'day-1',
          dayLabel: 'Day 1',
          windowLabel: 'Hours 0–24',
          theme: 'Operational Context, Safety & Structured Shadowing',
          objective:
            'Orient the new hire to property layout, communication channels, and Tier 1 shift rhythms before touching live transactions solo.',
          items: [
            {
              id: 'd1-1',
              task: 'Complete property tour, emergency/safety procedures, and shift communication channel setup.',
              method: 'Guided Walkthrough',
              owner: 'Trainer / Lead',
              readinessStandard: 'Trainee can locate safety equipment, key storage, and escalation contacts.',
            },
            {
              id: 'd1-2',
              task: 'Review Tier 1 Daily Quick-Start Job Aid and observe 3+ live arrivals/resident inquiries end-to-end.',
              method: 'Shadow & Co-Execute',
              owner: 'Assigned Trainer',
              readinessStandard: 'Trainee accurately explains each step of the arrival checklist back to trainer.',
            },
            {
              id: 'd1-3',
              task: 'Shadow inter-departmental handoff (Front Desk ↔ Housekeeping / Maintenance status sync).',
              method: 'Guided Walkthrough',
              owner: 'Assigned Trainer',
              readinessStandard: 'Trainee identifies how room/unit readiness updates flow across the team.',
            },
            {
              id: 'd1-4',
              task: 'Verify individual system credentials and navigate sandbox/read-only dashboard views.',
              method: 'Solo Verification',
              owner: 'New Hire',
              readinessStandard: 'Logins confirmed working; trainee locates daily arrivals, logs, and SOP binder.',
            },
          ],
          milestoneSignOff:
            'Day 1 Gate: System access active, property safety verified, and Tier 1 workflow sequence understood.',
        },
        {
          id: 'day-2',
          dayLabel: 'Day 2',
          windowLabel: 'Hours 24–48',
          theme: 'Guided Execution & Core Systems Practice',
          objective:
            'Transition the learner into the driver seat on core systems and guest/resident touchpoints with side-by-side trainer coaching.',
          items: [
            {
              id: 'd2-1',
              task: 'Co-execute shift opening checklist and daily status reconciliation using Tier 1 Job Aid.',
              method: 'Shadow & Co-Execute',
              owner: 'New Hire (Trainer Coaching)',
              readinessStandard: 'Opening checklist completed accurately with zero skipped verification steps.',
            },
            {
              id: 'd2-2',
              task: 'Lead 5+ standard arrivals, departures, or resident service requests while trainer observes.',
              method: 'Shadow & Co-Execute',
              owner: 'New Hire (Trainer Coaching)',
              readinessStandard: 'Clean payment/record verification and warm, accurate communication.',
            },
            {
              id: 'd2-3',
              task: 'Walk through Tier 2 Deep Reference triggers and practice escalating 2 simulated exception scenarios.',
              method: 'Cross-Training Drill',
              owner: 'Trainer & New Hire',
              readinessStandard: 'Trainee recognizes when to pause Tier 1 and pull the exact Tier 2 procedure.',
            },
            {
              id: 'd2-4',
              task: 'Draft clear end-of-shift handoff notes summarizing pending items for the incoming shift.',
              method: 'Solo Verification',
              owner: 'New Hire',
              readinessStandard: 'Handoff log entry is concise, actionable, and verified by trainer.',
            },
          ],
          milestoneSignOff:
            'Day 2 Gate: Learner executes routine Tier 1 workflows accurately with minimal verbal prompting.',
        },
        {
          id: 'day-3',
          dayLabel: 'Day 3',
          windowLabel: 'Hours 48–72',
          theme: 'Independent Shift Readiness & Cross-Training Sign-Off',
          objective:
            'Confirm independent execution of core shift duties and establish cross-functional awareness across adjacent team roles.',
          items: [
            {
              id: 'd3-1',
              task: 'Execute full opening-to-midshift or midshift-to-closing core workflow cycle independently (trainer on standby).',
              method: 'Solo Verification',
              owner: 'New Hire',
              readinessStandard: 'Zero critical errors across live transactions and cashier/log checkpoints.',
            },
            {
              id: 'd3-2',
              task: 'Complete 90-minute cross-training rotation with adjacent operational function (housekeeping/maintenance coordination or back-office admin).',
              method: 'Cross-Training Drill',
              owner: 'Cross-Functional Lead',
              readinessStandard: 'Trainee can triage cross-team requests and cover essential backup duties.',
            },
            {
              id: 'd3-3',
              task: 'Complete scenario calibration check (3 routine + 2 exception situations) using Tier 1 & Tier 2 guides.',
              method: 'Solo Verification',
              owner: 'Trainer & New Hire',
              readinessStandard: '100% accurate routing between self-serve resolution and manager escalation.',
            },
            {
              id: 'd3-4',
              task: 'Conduct 72-hour readiness debrief, sign off onboarding checklist, and set 30-day cross-training goals.',
              method: 'Guided Walkthrough',
              owner: 'Manager / Trainer & New Hire',
              readinessStandard: 'Signed readiness verification + scheduled 2-week check-in on calendar.',
            },
          ],
          milestoneSignOff:
            '72-Hour Readiness Sign-Off: Cleared for independent core shift execution with Tier 1/Tier 2 reference support.',
        },
      ],
    },

    moderationCalibration: {
      id: 'moderation-calibration',
      docCode: 'SOP-MOD-201 · ILLUSTRATIVE',
      title: 'Community Governance & De-escalation Calibration Guide',
      subtitle:
        'An original training guide for consistent judgment calls and calm de-escalation on live shifts.',
      contextNote:
        'Written rules alone leave too much room for guesswork between shifts. I use a two-track rubric like this so moderators have a shared way to judge intent and step in at the right level.',
      tracks: [
        {
          id: 'good-faith',
          badge: 'Track A · Good-Faith Friction',
          title: 'Coach & Reset Norms',
          primaryGoal:
            'Address an honest mistake early so the channel stays welcoming without losing a helpful member.',
          signals: [
            'The member has a steady history in the channel or is genuinely engaged in the discussion.',
            'Rough phrasing or an off-topic comment looks accidental rather than aimed at anyone.',
            'The member accepts a quiet nudge and adjusts without pushing back.',
          ],
          protocolSteps: [
            'Remove or hide the message if leaving it up would lower the bar for the channel.',
            'Send a short, private note stating the rule and why it matters. Skip the lecture and keep it out of public chat.',
            'Log a brief coaching note so the next shift can tell if the issue repeats.',
          ],
          readinessCheck:
            'The channel standard holds, and a fixable mistake does not turn into a public argument.',
        },
        {
          id: 'bad-faith',
          badge: 'Track B · Bad-Faith Disruption',
          title: 'Direct Removal & Escalation',
          primaryGoal:
            'Stop deliberate baiting or harassment before it derails a thread and drives regular members out.',
          signals: [
            'Deliberate filter evasion (altered spelling, symbol swaps) or insults aimed at specific people.',
            'Repeated rule-testing after an earlier reminder, or pulling staff into public arguments over policy.',
            'Posts meant to provoke a reaction rather than take part in the channel.',
          ],
          protocolSteps: [
            'Remove the message right away without debating intent in public chat.',
            'Apply the timeout, mute, or removal step that matches the account history.',
            'Save the message context in the log, add any bypassed spelling variants to the filter, and flag the shift lead.',
          ],
          readinessCheck:
            'The thread settles quickly, and incoming moderators have the context they need if the user returns.',
        },
      ],
      impactChecks: [
        'Does leaving this message up make the space feel hostile or single out a group of members?',
        'Will regular members hesitate to chime in if this stays up?',
        'If we let this slide, will everyone else reading along assume the rules do not really apply?',
      ],
      preventiveGuardrails: [
        {
          title: 'Clear Channel Scope & Opt-In Norms',
          detail:
            'Spell out what each channel is for up front and give new members simple opt-in profile tags, like roles or pronouns. When those expectations are built into setup, moderators spend less time policing basics later.',
        },
        {
          title: 'Automated Filter Maintenance',
          detail:
            'Back up human judgment with keyword filters that get updated as new workarounds show up. Reliable filters catch severe slurs before they ever hit live chat.',
        },
        {
          title: 'Calm, Low-Emotion De-escalation',
          detail:
            'Keep every mod response short and matter-of-fact. Matching an angry tone or arguing policy line by line in public almost always makes the thread harder to recover.',
        },
      ],
      scenarios: [
        {
          code: 'CAL-01',
          title: 'Derogatory Slang From an Active Regular',
          situation:
            'During a busy game-night thread, a usually helpful regular uses outdated derogatory slang as a casual joke. It is not aimed at anyone in particular, but two newer members go quiet right afterward.',
          classification: 'Good-Faith · Coach & Redirect',
          classificationTone: 'good-faith',
          recommendedAction: [
            'Remove the message right away so everyone sees the rule applies to regulars too.',
            'Send a short private note explaining that the term is off-limits here while recognizing they are normally a solid member of the channel.',
            'Log the reminder so it is on record, without handing out a harsh penalty on a first slip.',
          ],
          toneAndNormNote:
            'Handling it privately lets a regular fix the mistake without feeling put on blast in front of the channel, while the quick removal shows newer members the line still holds.',
        },
        {
          code: 'CAL-02',
          title: 'Filter Bypass & Public Rule-Baiting',
          situation:
            'A newer account swaps letters to get a banned slur past the keyword filter. After a warning, they reply in general chat demanding that moderators justify why the rule exists.',
          classification: 'Bad-Faith · Remove & Escalate',
          classificationTone: 'bad-faith',
          recommendedAction: [
            'Delete the bypassed message immediately. Deliberate filter evasion points to bad-faith intent, not an accidental slip.',
            'Apply the documented timeout or removal directly instead of debating the rule in general chat.',
            'Add the spelling workaround to the filter list and log the ticket for the incoming shift lead.',
          ],
          toneAndNormNote:
            'Debating someone who is looking for a fight only gives them an audience. Taking action without engaging removes the payoff and keeps the thread focused.',
        },
        {
          code: 'CAL-03',
          title: 'Heated Disagreement Turning Personal',
          situation:
            'Two long-time members start debating a change to the community. The exchange quickly shifts from the proposal to personal jabs, and bystanders begin jumping in to take sides.',
          classification: 'De-escalation · Calm Reset',
          classificationTone: 'de-escalation',
          recommendedAction: [
            'Step into the thread early using plain, neutral language aimed at the whole channel rather than singling one person out.',
            'Ask both members to stick to the topic instead of each other, or pause the thread briefly so the room can cool off.',
            'If either person keeps taking jabs after the reset, move to Track B enforcement and leave a clear handoff note.',
          ],
          toneAndNormNote:
            'A steady, low-key reset usually cools a thread down faster than a stern warning, and stating the boundary clearly makes the next step obvious if the argument keeps going.',
        },
      ],
      governanceNote:
        'How I run this in training: new moderators review each scenario on their own first and commit to a call, then we compare notes as a group so everyone handles borderline cases the same way.',
    },
  },

  philosophy: {
    heading: '"How I Train" — Facilitation & Enablement Philosophy',
    subheading:
      "Four habits I come back to whenever I'm building training or fixing a messy workflow.",
    pillars: [
      {
        number: '01',
        title: 'Design for the Live Shift, Not the Classroom',
        principle: 'Tiered Reference Over Long Manuals',
        practice:
          'Nobody with a line forming in front of them has time to flip through a 40-page binder. I keep everyday steps on one scannable page and separate out rare edge cases so people can find the right answer mid-task without losing their place.',
      },
      {
        number: '02',
        title: 'Move Quickly From Watching to Doing',
        principle: 'Observe → Co-Execute → Verify',
        practice:
          'Standing behind someone for three days creates a false sense of confidence. I build onboarding around real checkpoints—watching once, taking the controls with live coaching, and confirming solo readiness before anyone signs off.',
      },
      {
        number: '03',
        title: 'Practice Gray Areas Together',
        principle: 'Small-Group Scenario Calibration',
        practice:
          "Written rules never cover every unusual interaction. Walking a small group through realistic edge cases with a shared framework gets everyone reading ambiguous situations the same way before they're on their own.",
      },
      {
        number: '04',
        title: 'Remove Single Points of Failure',
        principle: 'Cross-Training & Clean Handoffs',
        practice:
          "An operation shouldn't stall just because one person takes a day off or changes roles. I cross-train adjacent duties and document manager routines so shifts stay steady through turnover and schedule changes.",
      },
    ],
  },

  skillsAndTools: {
    heading: 'Capabilities, Frameworks & Systems',
    subheading: 'Grounded in hands-on systems rollouts, SOP authorship, and operational facilitation.',
    categories: [
      {
        category: 'Instructional Design & SOP Architecture',
        description: 'Structured documentation built for rapid lookup and shift consistency.',
        items: [
          'Tiered Job Aids (Tier 1 Quick-Start / Tier 2 Deep Reference)',
          '48–72 Hour New-Hire Onboarding SOPs',
          'New Property Manager Onboarding Playbooks',
          'Role-Based Cross-Training Matrices',
          'Scenario & Policy Calibration Guides',
        ],
      },
      {
        category: 'Facilitation & Change Enablement',
        description: 'Guiding distributed and on-site teams through process and tool transitions.',
        items: [
          'Systems Rollout & User Adoption',
          'Remote Small-Cohort Facilitation (Cohorts of 8–12)',
          'CS Change Management Principles',
          'Shadow-to-Solo Readiness Verification',
          'Asynchronous Curriculum Delivery',
        ],
      },
      {
        category: 'Operational Platforms & Ecosystems',
        description: 'Enterprise hospitality, service, and community management environments.',
        items: [
          'Oracle Opera PMS',
          'HubSpot Service Hub',
          'Gainsight CS Change Management',
          'Discord Community & Moderation Systems',
          'Discord Moderator Academy / Safety Library Standards',
        ],
      },
      {
        category: 'Governance & Communication Frameworks',
        description: 'Behavioral and operational mental models for consistent team execution.',
        items: [
          'Broken Window Theory Framework (Community Governance)',
          'Escalation & Exception Routing',
          'Guest & Resident Experience Operations',
          'Cross-Cultural Communication',
        ],
      },
    ],
  },

  experienceTimeline: [
    {
      organization: 'Equity LifeStyle Properties',
      period: 'May 2025 – Present',
      focusTag: 'Property Operations & Leadership Onboarding',
      teamScope: '5-person team & new property manager onboarding',
      highlights: [
        'Built cross-training workflows so members of the property team could step into neighboring daily duties without disrupting operations.',
        'Put together a structured onboarding handoff for an incoming property manager covering day-to-day property routines, vendor schedules, and local SOPs.',
      ],
    },
    {
      organization: "Flanigan's Resort Inc.",
      period: 'Feb 2022 – Dec 2024',
      focusTag: 'Systems Enablement & Tiered Documentation',
      teamScope: '5-person core team · Oracle Opera PMS',
      highlights: [
        'Led front-desk training through the Oracle Opera PMS transition without pausing daily resort operations.',
        'Wrote tiered desk guides separating everyday reservation and folio steps from rare billing exceptions and shift-closing issues.',
      ],
      communityLeadership: {
        label: 'Civic & Board Leadership',
        organization: 'Zion Canyon Visitors Bureau',
        formerName: 'formerly Chamber of Commerce',
        role: 'Board Member & Chair',
        summary:
          'Conducted B2B outreach with local businesses, coordinated and ran community events and parades, recorded board minutes, and managed event posters and mailing lists.',
      },
    },
    {
      organization: "Flanigan's Inn Inc.",
      period: 'Apr 2016 – Jan 2022',
      focusTag: 'Onboarding SOPs & Multi-Role Cross-Training',
      teamScope: '20+ hospitality operations staff',
      highlights: [
        'Built a 48–72 hour onboarding SOP with written sign-offs so new hires moved cleanly from shadowing into solo shifts.',
        'Ran multi-role cross-training across hotel departments to keep shift coverage steady and service standards consistent.',
      ],
    },
    {
      organization: 'Riot Games / Discord Communities',
      period: 'Jan 2019 – Jan 2021',
      focusTag: 'Remote Cohort Facilitation & Governance Guides',
      teamScope: 'Cohorts of 8–12 · 20–30+ active · 100+ total moderators',
      highlights: [
        'Moved volunteer recruiting from one-off onboarding into small remote cohorts built around scenario practice and mentored shadow shifts.',
        'Wrote moderation guides for Discord Moderator Academy / Safety Library initiatives rooted in the Broken Window Theory framework.',
      ],
    },
  ],

  education: [
    {
      institution: 'Tel Aviv University',
      program: 'Study Abroad Program',
      field: 'Communication',
      period: '2019 – 2020',
    },
  ],

  certifications: [
    {
      title: 'Gainsight CS Change Management',
      issuerOrType: 'Gainsight Certification',
      dateLabel: 'Dec 2026',
    },
    {
      title: 'HubSpot Service Hub Certified',
      issuerOrType: 'HubSpot Academy Certification',
      dateLabel: 'Dec 2026',
    },
    {
      title: 'Advanced Hospitality Marketing & Guest Experience Workshop',
      issuerOrType: 'Professional Workshop',
    },
  ],
};
