/**
 * Selected systems & production builds.
 * Replace or extend entries freely. The UI renders whatever is in this array.
 */

export type ProjectCategory =
  | "AI & ML"
  | "Automation"
  | "Consumer Product"
  | "Advisory"
  | "Systems";

export interface CaseStudySection {
  heading: string;
  points: string[];
}

export interface CaseStudyDetails {
  summary?: string;
  sections: CaseStudySection[];
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  /** The pain, in business terms. Leads the card. */
  businessProblem: string;
  /** What was actually built. */
  solutionBuilt: string;
  /** Measured result or honest current status. Leads the card, second. */
  impactOrStatus: string;
  techStack: string[];
  liveUrl?: string;
  caseStudyDetails?: CaseStudyDetails;
}

export const projects: Project[] = [
  {
    id: "boostapp-takbul-invoicing",
    title: "Boostapp–Takbul Automated Invoicing Middleware",
    tagline:
      "On-demand batch invoice generation engine bridging attendance exports and accounting APIs.",
    category: "Automation",
    businessProblem:
      "Service businesses managing hundreds of recurring students faced hours of manual administrative overhead and billing errors every cycle when converting Boostapp attendance spreadsheets into compliant tax invoices.",
    solutionBuilt:
      "Built and deployed a Python and Streamlit billing automation service that ingests raw Boostapp Excel attendance exports, validates per-student line items, and executes batch invoice generation via the Takbul API on demand.",
    impactOrStatus:
      "Live in production for an active client. Compresses hours of manual monthly invoicing into a single upload workflow, generating hundreds of compliant per-student tax invoices in minutes and saving hundreds of minutes every billing cycle.",
    techStack: [
      "Python",
      "Streamlit",
      "Pandas",
      "REST APIs",
      "FinOps Automation",
    ],
    caseStudyDetails: {
      sections: [
        {
          heading: "Workflow",
          points: [
            "Upload the raw Boostapp Excel attendance export.",
            "Validate per-student line items prior to invoice issuance.",
            "Generate invoices in batch through the Takbul API on demand.",
          ],
        },
        {
          heading: "Operational impact",
          points: [
            "Replaces a manual, error-prone monthly spreadsheet-to-invoice routine.",
            "One upload produces hundreds of per-student invoices in minutes.",
          ],
        },
      ],
    },
  },
  {
    id: "papa-parle",
    title: "Papa Parle — AI Language Coach for Bilingual Parents",
    tagline:
      "Context-aware mobile app helping non-native parents speak natural, idiomatic French with their children.",
    category: "Consumer Product",
    businessProblem:
      "Parents raising bilingual children at home struggle with real-time vocabulary gaps in everyday parenting routines, while generic language apps teach textbook phrases irrelevant to childcare.",
    solutionBuilt:
      "Architected and built a full-stack mobile application with 5 production Supabase Edge Functions (ai-tutor, situation-sentences, phrase-playground, nightly-expand, generate-story), featuring an on-demand contextual sentence generator, persistent family context memory, swipe-based spaced repetition, and a 5,000-word frequency progress tracker.",
    impactOrStatus:
      "In active development (React Native & Expo) with live LLM-backed Supabase Edge Functions, contextual sentence generation, and personalized vocabulary retention tracking.",
    techStack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Supabase Edge Functions",
      "LLM Orchestration",
    ],
    caseStudyDetails: {
      sections: [
        {
          heading: "Supabase Edge Functions",
          points: [
            "ai-tutor",
            "situation-sentences",
            "phrase-playground",
            "nightly-expand",
            "generate-story",
          ],
        },
        {
          heading: "Product features",
          points: [
            "On-demand contextual sentence generator tailored to daily childcare routines.",
            "Persistent family context memory.",
            "Swipe-based spaced repetition for active recall.",
            "5,000-word frequency progress tracker.",
          ],
        },
      ],
    },
  },
  {
    id: "multilingual-event-platform",
    title: "High-Concurrency Multilingual Event Platform",
    tagline:
      "Real-time interactive trivia and audience engagement web application engineered for live scale.",
    category: "Systems",
    businessProblem:
      "Live multi-language events require sub-second state synchronization across hundreds of simultaneous mobile devices without connection drops or scoring race conditions.",
    solutionBuilt:
      "Built, load-tested, and delivered a multilingual real-time interactive trivia web application with synchronized game state, live leaderboards, and localized UI flows.",
    impactOrStatus:
      "Load-tested for 300 concurrent participants and successfully delivered for a live event with zero downtime.",
    techStack: [
      "TypeScript",
      "Real-Time State",
      "Load Testing",
      "Localization",
      "Web App",
    ],
    caseStudyDetails: {
      sections: [
        {
          heading: "What was delivered",
          points: [
            "Synchronized game state across all participant devices.",
            "Live leaderboards.",
            "Localized UI flows for a multilingual audience.",
          ],
        },
        {
          heading: "Validation",
          points: [
            "Load-tested for 300 concurrent participants.",
            "Delivered for a live event with zero downtime.",
          ],
        },
      ],
    },
  },
];
