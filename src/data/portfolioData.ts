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

export interface CaseStudy {
  id: string;
  numberLabel: string;
  shortLabel: string;
  category: string;
  title: string;
  subtitle: string;
  organizations: CaseStudyOrganization[];
  keyMetrics: string[];
  linkedArtifactId?: 'pms-job-aid' | 'onboarding-roadmap';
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

export interface ExperienceEntry {
  organization: string;
  period: string;
  focusTag: string;
  teamScope: string;
  highlights: string[];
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
      'Turning complex systems rollouts and frontline SOPs into structured, day-one operational readiness.',
    heroSummary:
      'L&D and operational enablement practitioner specializing in enterprise software rollouts, tiered job aids, 48–72 hour new-hire and manager onboarding roadmaps, and cohort-based remote facilitation across hospitality, property operations, and large-scale online communities.',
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
      context: 'Sequenced onboarding & cross-training across 20+ hospitality staff and property leadership',
    },
    {
      value: '100+',
      label: 'Remote Moderators Onboarded',
      context: 'Facilitated in cohorts of 8–12 while sustaining a 20–30+ active moderator roster',
    },
    {
      value: 'Tier 1 & 2',
      label: 'Oracle Opera PMS Enablement',
      context: 'Role-based daily quick-starts & deep-reference job aids built for a 5-person core team',
    },
    {
      value: '20+ & 5-Person',
      label: 'Multi-Site & Core Team Scope',
      context: 'Frontline staff cross-training, 5-person core teams, and new property manager onboarding',
    },
  ],

  videoConfig: {
    embedUrl: null,
    durationBadge: '2–3 Min Facilitation Walkthrough',
    heading: 'Facilitation & Enablement Walkthrough',
    subheading:
      'A concise 2–3 minute tour of how I structure systems rollouts, design tiered job aids for live operational shifts, and verify 48–72 hour learner readiness.',
    previewStatusLabel: 'Walkthrough Slot Configured · Ready for Loom / YouTube Embed',
    previewSummary:
      'This walkthrough slot is wired directly to videoConfig.embedUrl in portfolioData.ts. In the meantime, explore the interactive case studies and live printable job aids directly below.',
    chapters: [
      {
        timestamp: '0:00 – 0:45',
        title: 'Diagnosing Shift-Level Friction',
        summary:
          'Separating high-frequency frontline tasks from edge-case troubleshooting before designing training.',
      },
      {
        timestamp: '0:45 – 1:45',
        title: 'Tier 1 vs. Tier 2 Job Aid Architecture',
        summary:
          'How dual-tier documentation supports live Oracle Opera PMS workflows without overwhelming staff.',
      },
      {
        timestamp: '1:45 – 2:30',
        title: '48–72 Hour Verification & Cohort Calibration',
        summary:
          'Using milestone sign-offs and scenario calibration (cohorts of 8–12) to confirm independent readiness.',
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
        'Transitioning a 5-person core hospitality operations team onto Oracle Opera PMS with zero-fluff, shift-ready documentation.',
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
          'Adopting an enterprise Property Management System (Oracle Opera PMS) during active resort operations created immediate cognitive load risks for front-desk workflows.',
        points: [
          'Vendor reference manuals were too dense for real-time guest check-in, folio routing, and shift handoff moments.',
          'A 5-person core team needed uniform execution across all shifts so errors in one shift did not cascade into audit discrepancies.',
          'Infrequent edge cases (split folios, mid-stay room moves, authorization mismatches) required clear guardrails without cluttering daily quick-reference sheets.',
        ],
      },
      approach: {
        summary:
          'Structured the rollout around workflow frequency and operational risk, splitting training and reference materials into a two-tier job aid architecture.',
        points: [
          'Mapped the highest-frequency daily PMS transactions first and paired hands-on workflow walkthroughs with concise visual checklists.',
          'Separated routine shift execution (Tier 1 Daily Quick-Start) from complex exception handling (Tier 2 Deep Reference) with explicit escalation triggers.',
          'Embedded verification checkpoints at shift opening, guest departure, and end-of-shift balancing to reinforce habits during live operations.',
        ],
      },
      artifacts: {
        summary:
          'Produced modular, desk-ready enablement assets tailored to live resort front-desk execution.',
        deliverables: [
          {
            title: 'Tier 1 Daily Quick-Start Job Aids',
            detail:
              'Single-page workflow cards covering shift opening, reservations, arrivals, folio settlement, and status verification.',
          },
          {
            title: 'Tier 2 Deep Reference Playbook',
            detail:
              'Step-by-step troubleshooting guides for split billing, room transfers, authorization discrepancies, and shift reconciliation.',
          },
          {
            title: 'Rollout Readiness Checklists',
            detail:
              'Guided practice scenarios ensuring every member of the 5-person core team could execute core workflows independently.',
          },
        ],
      },
      outcome: {
        summary:
          'Equipped the 5-person core team to operate Oracle Opera PMS consistently across shifts with self-serve reference support.',
        highlights: [
          'Standardized daily reservation, check-in/out, and folio settlement execution across the 5-person core team.',
          'Reduced dependence on ad-hoc verbal troubleshooting by giving staff an immediate Tier 1 lookup and a structured Tier 2 escalation path.',
          'Established reusable documentation standards for ongoing operational updates and cross-shift alignment.',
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
        'Replacing unstructured shadowing with a repeatable 48–72 hour ramp roadmap across frontline hospitality teams and incoming property leadership.',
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
          'In fast-moving hospitality and property operations, informal "follow-someone-around" onboarding leads to inconsistent habits, shift bottlenecks, and slow time-to-independence.',
        points: [
          "Across a 20+ person staff environment at Flanigan's Inn Inc., new hires needed to reach reliable shift readiness within their first 48–72 hours.",
          'At Equity LifeStyle Properties, operational continuity required both cross-training a 5-person team and structuring onboarding for a new property manager.',
          'Without explicit milestone sign-offs, critical operational nuances were easily missed between different shift leads.',
        ],
      },
      approach: {
        summary:
          'Engineered a sequenced 3-stage (48–72 hour) onboarding and cross-training SOP built around progressive ownership: Observe → Co-Execute → Verify.',
        points: [
          'Day 1 (0–24 hrs) anchors operational context, safety/compliance basics, and structured shadowing of core daily workflows.',
          'Day 2 (24–48 hrs) transitions the learner into co-execution—driving core tools and guest/resident interactions with real-time trainer coaching.',
          'Day 3 (48–72 hrs) validates independent execution, introduces cross-training across adjacent duties, and adapts into a leadership handoff playbook for new property manager onboarding.',
        ],
      },
      artifacts: {
        summary:
          'Created actionable checklists and cross-training frameworks adaptable from frontline associates to incoming property leadership.',
        deliverables: [
          {
            title: '48–72 Hour New-Hire Onboarding SOP',
            detail:
              'Sequenced Day 1, Day 2, and Day 3 milestone checklists with clear trainer demonstration and trainee verification criteria.',
          },
          {
            title: 'Multi-Role Cross-Training Matrix',
            detail:
              'Structured workflow guides enabling staff across 20+ team members and 5-person property teams to cover adjacent operational responsibilities.',
          },
          {
            title: 'New Property Manager Onboarding Guide',
            detail:
              'Operational handoff roadmap covering recurring property workflows, vendor/team rhythms, and local SOP standards at Equity LifeStyle Properties.',
          },
        ],
      },
      outcome: {
        summary:
          'Delivered a repeatable 48–72 hour ramp system proven across both a 20+ staff hospitality operation and a 5-person property management team.',
        highlights: [
          "Standardized new-hire readiness and cross-functional coverage across 20+ staff at Flanigan's Inn Inc.",
          'Applied and refined the onboarding framework at Equity LifeStyle Properties across a 5-person team and new property manager onboarding.',
          'Eliminated guesswork for trainers and incoming team members through transparent milestone sign-offs.',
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
        'Facilitating cohorts of 8–12 remote moderators and authoring Broken Window Theory governance guides aligned with Discord Moderator Academy / Safety Library standards.',
      organizations: [
        {
          name: 'Riot Games / Discord Communities',
          period: 'Jan 2019 – Jan 2021',
          scope: 'Cohorts of 8–12 · 20–30+ active · 100+ total moderators',
        },
      ],
      keyMetrics: ['Cohorts of 8–12', '20–30+ Active Roster', '100+ Total Onboarded'],
      challenge: {
        summary:
          'High-volume gaming communities run 24/7 across time zones, making policy drift and inconsistent volunteer enforcement a constant threat to community health.',
        points: [
          'Onboarding volunteers one-by-one did not scale and produced uneven judgment when moderators faced nuanced, real-time chat situations.',
          'Unchecked minor infractions rapidly normalized broader toxicity if moderators lacked a shared preventative framework.',
          'Distributed volunteer teams needed concise, self-contained written curricula and calibration exercises accessible asynchronously across time zones.',
        ],
      },
      approach: {
        summary:
          'Shifted from ad-hoc recruiting to structured remote cohorts of 8–12 learners anchored in the Broken Window Theory framework and scenario calibration.',
        points: [
          'Grounded moderator decision-making in the Broken Window Theory framework: addressing visible, low-level boundary testing early and calmly to preserve clear community norms and prevent severe escalation.',
          'Facilitated interactive cohorts of 8–12 trainees using real-world (sanitized) chat scenarios, escalation exercises, and shadow-moderation pairing.',
          'Authored comprehensive written moderation guides structured for Discord Moderator Academy / Safety Library community-safety learning paths.',
        ],
      },
      artifacts: {
        summary:
          'Developed self-contained curriculum modules, calibration scenarios, and operational moderation handbooks.',
        deliverables: [
          {
            title: 'Cohort Facilitation Curriculum (8–12 Learners)',
            detail:
              'Structured syllabus combining asynchronous pre-reading, live scenario calibration workshops, and mentored shadow shifts.',
          },
          {
            title: 'Broken Window Theory Governance Guide',
            detail:
              'Written instructional guide translating the Broken Window Theory framework into practical community norm-setting and de-escalation standards within Discord Moderator Academy / Safety Library initiatives.',
          },
          {
            title: 'Escalation & Policy Calibration Bank',
            detail:
              'Tiered case scenarios and response templates ensuring consistent moderation tone, documentation, and team handoffs.',
          },
        ],
      },
      outcome: {
        summary:
          'Scaled a resilient, policy-aligned volunteer moderation pipeline supporting high-activity Riot Games / Discord communities.',
        highlights: [
          'Recruited, trained, and onboarded 100+ total remote volunteer moderators through repeatable cohorts of 8–12.',
          'Sustained an aligned active roster of 20–30+ moderators executing consistent enforcement and de-escalation across time zones.',
          'Codified durable community governance documentation applying the Broken Window Theory framework for ongoing moderator education.',
        ],
      },
    },
  ],

  sampleArtifacts: {
    sectionHeading: 'Interactive Sample Artifacts',
    sectionSubheading:
      'Inspect how I structure operational documentation in the wild. Toggle tiers or onboarding days directly in-browser, or click "Print / Save as PDF" to generate a clean, print-formatted SOP packet.',
    sanitizationNotice:
      '100% Sanitized Illustrative Workflows — All proprietary system codes, internal account details, and property-specific identifiers have been replaced with generic instructional examples.',

    pmsJobAid: {
      id: 'pms-job-aid',
      docCode: 'SOP-PMS-101 · ILLUSTRATIVE',
      title: 'Tiered PMS Quick-Start & Exception Job Aid',
      subtitle:
        'Illustrative two-tier front-desk enablement model inspired by the Oracle Opera PMS rollout for a 5-person core team.',
      contextNote:
        'Design intent: Keep 90% of daily shift actions on a single scannable Tier 1 surface while giving staff an unambiguous Tier 2 playbook for non-routine billing and room exceptions.',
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
        'Illustrative three-day progressive ramp checklist (Observe → Co-Execute → Verify) interactive in-browser and printable for shift clipboard sign-off.',
      contextNote:
        'Design intent: Give both the trainer and incoming team member (frontline staff or incoming property lead) a transparent milestone map across the critical first 72 hours.',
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
  },

  philosophy: {
    heading: '"How I Train" — Facilitation & Enablement Philosophy',
    subheading:
      'Four practical principles built from rolling out operational software, ramping frontline teams in 48–72 hours, and coaching remote cohorts.',
    pillars: [
      {
        number: '01',
        title: 'Design for the Live Shift, Not the Classroom',
        principle: 'Tiered Information Architecture',
        practice:
          'Learners under real-time guest or community pressure cannot parse 40-page manuals. Separating Tier 1 daily quick-starts from Tier 2 exception playbooks keeps cognitive load low when seconds count.',
      },
      {
        number: '02',
        title: 'Progressive Ownership in 48–72 Hours',
        principle: 'Observe → Co-Execute → Verify',
        practice:
          'Passive shadowing breeds false confidence. Sequencing the first 72 hours around explicit demonstration, coached execution, and verified solo milestones turns onboarding into a predictable system.',
      },
      {
        number: '03',
        title: 'Calibrate Judgment in Small Cohorts',
        principle: 'Cohorts of 8–12 & Shared Mental Models',
        practice:
          'Rules alone never cover every edge case. Facilitating cohorts of 8–12 with shared frameworks—such as the Broken Window Theory framework—aligns how distributed people interpret gray-area scenarios.',
      },
      {
        number: '04',
        title: 'Eliminate Single Points of Failure',
        principle: 'Cross-Training & Role Continuity',
        practice:
          'Sustainable operations depend on multi-role fluency. Cross-training frontline staff and documenting manager onboarding handoffs ensure teams stay resilient across shift changes and leadership transitions.',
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
        'Structured and supported 48–72 hour onboarding and operational cross-training workflows across a 5-person property team.',
        'Facilitated new property manager onboarding, documenting recurring operational rhythms and local SOP continuity.',
      ],
    },
    {
      organization: "Flanigan's Resort Inc.",
      period: 'Feb 2022 – Dec 2024',
      focusTag: 'Systems Enablement & Tiered Documentation',
      teamScope: '5-person core team · Oracle Opera PMS',
      highlights: [
        'Led operational enablement for the Oracle Opera PMS rollout across a 5-person core team during active resort operations.',
        'Authored Tier 1 daily quick-start job aids and Tier 2 deep-reference exception guides to standardize reservations, folios, and shift handoffs.',
      ],
    },
    {
      organization: "Flanigan's Inn Inc.",
      period: 'Apr 2016 – Jan 2022',
      focusTag: 'Onboarding SOPs & Multi-Role Cross-Training',
      teamScope: '20+ hospitality operations staff',
      highlights: [
        'Built and executed a structured 48–72 hour new-hire onboarding SOP to accelerate shift readiness across 20+ hospitality staff.',
        'Led multi-role cross-training initiatives to strengthen shift coverage, service consistency, and operational resilience.',
      ],
    },
    {
      organization: 'Riot Games / Discord Communities',
      period: 'Jan 2019 – Jan 2021',
      focusTag: 'Remote Cohort Facilitation & Governance Guides',
      teamScope: 'Cohorts of 8–12 · 20–30+ active · 100+ total moderators',
      highlights: [
        'Scaled remote volunteer moderator onboarding in structured cohorts of 8–12, training 100+ total moderators while maintaining a 20–30+ active roster.',
        'Authored Discord Moderator Academy / Safety Library community governance guides applying the Broken Window Theory framework to proactive moderation.',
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
