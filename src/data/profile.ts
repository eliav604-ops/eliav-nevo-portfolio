/**
 * Single source of truth for personal copy, links and page content.
 * Edit values here. Components never hardcode text.
 */

// UPDATE BEFORE DEPLOY
const SITE_URL = "https://eliav-nevo-portfolio.vercel.app";
const EMAIL = "eliav604@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/eliav-nevo-2a48072b6";
const GITHUB_URL = "https://github.com/eliav604-ops";

/* ---------------------------------------------------------------------------
 * Flagship (SIP) tab content: explicitly typed so metrics and stats are safe.
 * ------------------------------------------------------------------------ */

export interface Stat {
  value: string;
  label: string;
}

export interface FlagshipTabsData {
  overview: {
    label: string;
    lead: string;
    highlights: { title: string; body: string }[];
  };
  methodology: {
    label: string;
    datasets: {
      tag: string;
      title: string;
      body: string;
      stats: Stat[];
    }[];
  };
  findings: {
    label: string;
    items: {
      title: string;
      body: string;
      metric: Stat;
    }[];
  };
}

const flagshipTabs: FlagshipTabsData = {
  overview: {
    label: "Overview",
    lead: "The question behind SIP: how much of an infant's sleep-state and arousal signal can be recovered from low-burden peripheral sensors, and where does that signal stop? The project answers both halves, and reports the limits as plainly as the wins.",
    highlights: [
      {
        title: "Two independent datasets",
        body: "Longitudinal home wearable recordings and a clinical polysomnography (PSG) benchmark from Nationwide Children's Hospital (NCH Sleep DataBank on PhysioNet), so conclusions are tested against a clinical reference.",
      },
      {
        title: "A negative result, stated plainly",
        body: "Pre-arousal prediction hits a physiological ceiling at chance level. Real-time separation of self-soothing from true awakening does not. The work reports both.",
      },
      {
        title: "Clear clinical boundaries",
        body: "Non-diagnostic by design. It characterizes autonomic and movement patterns; it does not claim to diagnose or to replace clinical monitoring.",
      },
    ],
  },
  methodology: {
    label: "Methodology",
    datasets: [
      {
        tag: "DATASET 01",
        title: "Longitudinal home wearable dataset",
        body: "Continuous overnight recordings of infants aged 12–16 months. Raw events and real-time parent labels were distilled into artifact-free autonomic alert events.",
        stats: [
          { value: "627", label: "raw events" },
          { value: "290", label: "real-time parent labels" },
          { value: "119", label: "artifact-free autonomic alert events" },
          { value: "62 / 57", label: "true awakenings / false alerts (self-soothing)" },
          { value: "94", label: "events with full leg accelerometer (ACC) telemetry" },
        ],
      },
      {
        tag: "DATASET 02",
        title: "Clinical PSG benchmark (NCH Sleep DataBank, PhysioNet)",
        body: "Technician-scored arousal events extracted from pediatric polysomnography studies at Nationwide Children's Hospital, split into two age cohorts.",
        stats: [
          { value: "500", label: "technician-scored arousal events" },
          { value: "67 / 3,984", label: "PSG studies used / studies available" },
          { value: "250 · 34", label: "events · studies, ages 3–5.5 months" },
          { value: "250 · 33", label: "events · studies, ages 6–14 months" },
        ],
      },
    ],
  },
  findings: {
    label: "Key Findings",
    items: [
      {
        title: "Two-stage autonomic lead time",
        body: "On home wearable data, the Yellow-to-Red arousal gate fired before full behavioral awakening, with a median of 2.26 minutes of warning.",
        metric: { value: "~2.1 min", label: "average lead time (2.26 min median)" },
      },
      {
        title: "A biological prediction ceiling, demonstrated",
        body: "400-tree Random Forest, XGBoost and Logistic Regression models with subject-level Z-score normalization could not predict arousal ahead of time (5–10 min before onset in clinical PSG, 3 min at home). Pre-onset HR, VLF and LF/HF distributions overlap completely.",
        metric: {
          value: "PR-AUC 0.169–0.282",
          label: "vs. ~0.16–0.19 random-chance baseline",
        },
      },
      {
        title: "Real-time separation of self-soothing from awakening",
        body: "Widening the window to capture post-onset recovery (−180 s to +150 s) lifted 5-fold CV Random Forest accuracy on accelerometer-equipped home events. The drivers were heart-rate recovery slope (bpm_recovery_slope), VLF elevation duration, and cumulative leg movement (acc_auc_from_onset: median 13.6 in true awakenings vs. 4.4 in false alerts).",
        metric: {
          value: "70.2% accuracy",
          label: "72.9% precision · 71.4% recall",
        },
      },
      {
        title: "Infant RSA breaks adult filters, and hardware is the real bottleneck",
        body: "Standard adult HRV artifact filters (rejecting >15% beat-to-beat PPI jumps) discarded ~75% of valid infant intervals and crippled VLF computation, because infants show strong, healthy respiratory sinus arrhythmia (RSA). Removing the filter restored valid HRV spectral calculation in 95% of epochs (1,160 / 1,220). At home, 244 sensor-contact drops and 119 Bluetooth disconnects outnumbered the 62 confirmed awakenings: physical contact stability mattered more than algorithmic threshold tuning.",
        metric: {
          value: "95% of epochs",
          label: "valid HRV spectra (1,160 / 1,220) once the adult filter was removed",
        },
      },
    ],
  },
};

export const profile = {
  name: "Eliav Nevo",
  siteUrl: SITE_URL,
  metaTitle: "Eliav Nevo — Economist, MedTech Operator & AI Builder",
  metaDescription:
    "Economist and MedTech operator who ships production AI systems. $10M+ raised in MedTech advisory, ex-LeumiTech credit risk, building data-driven AI products from 0 to 1.",

  links: {
    email: EMAIL,
    linkedin: LINKEDIN_URL,
    github: GITHUB_URL,
    // Served from public/Eliav-Nevo-CV.pdf (exported from "Eliav Nevo cv_2026 np")
    cv: "/Eliav-Nevo-CV.pdf",
    cvFileName: "Eliav-Nevo-CV.pdf",
  },

  nav: [
    { label: "Flagship", href: "#flagship" },
    { label: "Systems", href: "#systems" },
    { label: "Track Record", href: "#track-record" },
  ],
  headerCta: { label: "Get in Touch", href: "#contact" },

  // Text for the generated social-share image (src/app/opengraph-image.tsx)
  og: {
    subtitle: "Economist · MedTech Operator · AI Builder",
    proof: "$10M+ MedTech Funding · Ex-LeumiTech · Clinical ML & AI Systems",
    alt: "Eliav Nevo: Economist, MedTech Operator and AI Builder",
  },

  hero: {
    eyebrow: "ECONOMIST · MEDTECH OPERATOR · AI BUILDER",
    headline: "Bridging financial rigor and shipped AI systems.",
    subheadline:
      "Economics and MBA background, $10M+ raised in MedTech advisory, and credit risk and financial modeling at LeumiTech. Now building data-driven AI products and operational software from 0 to 1.",
    portrait: {
      enabled: true,
      src: "/images/eliav.jpg",
      alt: "Eliav Nevo",
    },
    primaryCta: { label: "Explore Flagship Case Study", href: "#flagship" },
    secondaryCta: { label: "LinkedIn ↗" }, // href resolves to links.linkedin (opens in a new tab)
    cvCta: { label: "Download CV" },
    credibility: [
      {
        metric: "$10M+",
        label: "Combined equity and debt funding raised across early-stage MedTech ventures",
      },
      {
        metric: "Ex-LeumiTech",
        label:
          "Credit risk analysis and complex financial modeling for growth startups",
      },
      {
        metric: "0 → 1",
        label:
          "AI apps, clinical ML validation, and production billing automations",
      },
    ],
  },

  intersection: {
    eyebrow: "THE INTERSECTION",
    title: "Why a hybrid profile beats a siloed specialist.",
    intro:
      "Most teams hire for the model, the model's business case, or the operations around it, and then pay for the translation between them. This profile carries all three in one head.",
    cards: [
      {
        icon: "landmark",
        title: "Business & Financial Core",
        body: "Deep fluency in unit economics, 5-year cash-flow models, cap tables and commercial viability. I build what moves the P&L, not just what looks cool.",
      },
      {
        icon: "flask",
        title: "Scientific & Data Rigor",
        body: "Testing hypotheses against real-world and clinical benchmarks, uncovering edge cases, and being brutally honest about where signal ends and noise begins.",
      },
      {
        icon: "rocket",
        title: "Rapid End-to-End Execution",
        body: "From an operational bottleneck or clinical hypothesis to a deployed, tested software product in days, not quarters.",
      },
    ],
  },

  flagship: {
    id: "flagship",
    eyebrow: "FLAGSHIP CASE STUDY",
    title: "SIP — Sleep Insight for Parents",
    framing:
      "A clinical-benchmark ML and wearable prototype that characterizes infant sleep states and separates self-soothing from full awakening in real time, using Polar peripheral PPG and a leg accelerometer. Built as a non-diagnostic proof of concept with explicit clinical boundaries.",
    facts: [
      { label: "Sensors", value: "Polar PPG · Leg accelerometer" },
      {
        label: "Task",
        value: "Sleep-state characterization · Self-soothing vs. awakening",
      },
      {
        label: "Validation",
        value: "Home wearable data + clinical PSG",
      },
      {
        label: "Clinical source",
        value: "NCH Sleep DataBank via PhysioNet",
      },
      { label: "Scope", value: "Non-diagnostic proof of concept" },
    ],
    keyNumbers: [
      {
        value: "n=250",
        label:
          "labeled clinical events · NCH Sleep DataBank · ages 6–14 months",
      },
      {
        value: "n=119",
        label: "labeled home Polar alerts · 62 true awakenings, 57 false",
      },
    ],
    tabs: flagshipTabs,
    chartSlot: {
      // Set to false to hide the validation charts.
      enabled: true,
      heading: "Validation evidence",
      charts: [
        {
          src: "/images/sip/pre-arousal-vlf-psg.jpg",
          width: 2400,
          height: 1792,
          alt: "Density plot of the subject-normalized VLF ratio in the 10 minutes before arousal, from NCH Sleep DataBank infants aged 6 to 14 months. The micro-arousal curve (n=205) and the full-awakening curve (n=45) overlap almost completely; the medians are -0.33 and -0.34.",
          caption:
            "Clinical PSG benchmark (NCH Sleep DataBank, n=250 events): pre-arousal VLF ratio distributions overlap completely (medians -0.33 vs. -0.34), confirming the physiological ceiling before onset.",
        },
        {
          src: "/images/sip/polar-feature-importance.jpg",
          width: 2400,
          height: 1792,
          alt: "Horizontal bar chart of random forest Gini feature importance for home Polar alerts (n=119, window -180 s to +150 s). Leg-movement burden (AUC) ranks highest at 0.147, followed by VLF power versus own baseline 0.129, cumulative movement time 0.116, heart-rate recovery time 0.110, heart-rate recovery slope 0.108, time VLF stays elevated 0.103 and peak heart-rate rise 0.102.",
          caption:
            "Home Polar wearable data (n=119 labeled alerts, -180s to +150s): post-onset separation distributes across leg-movement integral (AUC) and autonomic recovery features rather than a single signal.",
        },
      ],
    },
  },

  systems: {
    id: "systems",
    eyebrow: "SELECTED SYSTEMS",
    title: "Systems I have built, framed as business problems.",
    intro:
      "Each entry leads with the problem and the outcome. Technical depth is one click away.",
  },

  trackRecord: {
    id: "track-record",
    eyebrow: "TRACK RECORD",
    title: "Capital, credit and code, in that order.",
    timeline: [
      {
        period: "2026 – Present",
        role: "Independent AI Builder & Consultant",
        org: "Self-employed",
        body: "Building custom AI workflows, SaaS platforms, billing automations, and the SIP infant sleep ML prototype.",
      },
      {
        period: "2025",
        role: "Startup & Credit Risk Analyst",
        org: "LeumiTech, Bank Leumi",
        body: "Performed credit risk underwriting, evaluated high-growth technology companies, and constructed complex financial models.",
      },
      {
        period: "2023 – 2025",
        role: "MedTech Startup Advisory & Capital Raising",
        org: "With veteran angel investor Yigal Tamir",
        body: "Partnered with veteran angel investor Yigal Tamir to advise early-stage medical technology ventures at critical inflection points: building 5-year cash flow models, cap tables, and investor decks that helped raise over $10M.",
      },
    ],
    education: {
      period: "Education",
      items: [
        {
          degree: "MBA Candidate, Innovation & High-Tech",
          school: "Ben-Gurion University of the Negev",
          years: "2025 – Present",
        },
        {
          degree: "B.A. in Economics & Philosophy",
          school: "Hebrew University of Jerusalem",
          years: "2020 – 2023",
        },
      ],
    },
  },

  contact: {
    id: "contact",
    eyebrow: "CONTACT & AVAILABILITY",
    title: "Looking for my next high-impact challenge.",
    intro:
      "I'm open to two kinds of work. If either fits, a short note with the problem and the stakes is the best way to start.",
    tracks: [
      {
        title: "Key roles",
        items: [
          "Forward Deployed Engineering",
          "AI / Product Strategy",
          "Business Operations in HealthTech and Fintech",
        ],
      },
      {
        title: "Select engagements",
        items: [
          "High-leverage advisory for early-stage founders",
          "Automation and internal-tool builds with a clear ROI",
        ],
      },
    ],
  },
} as const;

export type Profile = typeof profile;
