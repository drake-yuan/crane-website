/**
 * Content contract for both locales.
 *
 * Rules that the types encode:
 * - Headlines are arrays of semantic lines, never strings with `<br>`.
 * - Every visible string, alt text and aria label lives here, not in JSX.
 * - Links are objects so a label can be translated independently of its href.
 */

export type CtaLink = {
  label: string;
  href: string;
};

export type MetaContent = {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  keywords: string[];
};

export type NavContent = {
  skipToContent: string;
  mainNavLabel: string;
  languageLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  links: CtaLink[];
  cta: CtaLink;
};

export type HeroVisualStage = {
  index: string;
  meta: string;
  tag: string;
  title: string;
  detail: string;
};

export type HeroProductTab = {
  id: string;
  label: string;
  source: string;
  alt: string;
  src: string;
  srcSet: string;
  width: number;
  height: number;
};

export type HeroContent = {
  eyebrow: string;
  titleLines: string[];
  accentLine: number;
  category: string;
  description: string;
  statusLine: string;
  windowsLabel: string;
  macosLabel: string;
  macosPendingLabel: string;
  linuxLabel: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
  tabs: HeroProductTab[];
  realShot: {
    src: string;
    srcSet: string;
    width: number;
    height: number;
    alt: string;
    caption: string;
  };
  proofPoints: string[];
  visual: {
    title: string;
    badge: string;
    note: string;
    goal: { label: string; text: string };
    stages: HeroVisualStage[];
    footer: { title: string; items: string[] };
  };
};

export type ProofItem = {
  title: string;
  detail: string;
  icon: 'task' | 'handoff' | 'trace' | 'evidence';
};

export type ShowcaseScreen = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  body: string;
  source: string;
  image: {
    src: string;
    srcSet: string;
    width: number;
    height: number;
    alt: string;
  };
};

export type ProductContent = {
  kicker: string;
  titleLines: string[];
  lead: string;
  previewBadge: string;
  previewNote: string;
  screens: ShowcaseScreen[];
};

export type Advantage = {
  index: string;
  tag: string;
  title: string;
  pain: { label: string; text: string };
  approach: { label: string; text: string };
  mechanism: { label: string; items: string[] };
  outcome: { label: string; text: string };
  visual: 'task-model' | 'handoff' | 'recovery' | 'evidence';
};

export type AdvantageVisualLabels = {
  task: string;
  run: string;
  attempt: string;
  taskNote: string;
  handoffNote: string;
  recoveryNote: string;
  states: {
    recorded: string;
    verified: string;
    policy: string;
    human: string;
  };
};

export type AdvantagesContent = {
  kicker: string;
  titleLines: string[];
  lead: string;
  visualLabels: AdvantageVisualLabels;
  items: Advantage[];
};

export type WorkflowStatus = 'implemented' | 'partial' | 'direction';

export type WorkflowStep = {
  index: string;
  title: string;
  body: string;
  status: WorkflowStatus;
  statusLabel: string;
};

export type WorkflowContent = {
  kicker: string;
  titleLines: string[];
  lead: string;
  steps: WorkflowStep[];
  statusLegend: { label: string; implemented: string; partial: string; direction: string };
  disclaimer: string;
  screenshotAlt: string;
  screenshotCaption: string;
};

export type EvidenceLayer = {
  key: string;
  label: string;
  detail: string;
  state: 'recorded' | 'verified' | 'partial' | 'pending';
  stateLabel: string;
};

export type TrustContent = {
  kicker: string;
  titleLines: string[];
  lead: string;
  guards: {
    title: string;
    lead: string;
    items: { title: string; detail: string }[];
  };
  layers: {
    title: string;
    lead: string;
    headers: [string, string];
    items: EvidenceLayer[];
    footer: string;
    securityNotice: string;
  };
  localFirst: {
    title: string;
    body: string;
    keepsLocal: string;
    leavesService: string;
    keepsItems: string[];
    leavesItems: string[];
  };
  realEvidence: {
    badge: string;
    title: string;
    body: string;
    items: {
      eyebrow: string;
      caption: string;
      alt: string;
      src: string;
      srcSet: string;
      width: number;
      height: number;
    }[];
  };
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqContent = {
  kicker: string;
  titleLines: string[];
  lead: string;
  items: FaqItem[];
};

export type ClosingContent = {
  kicker: string;
  titleLines: string[];
  body: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
  note: string;
};

export type FooterContent = {
  tagline: string;
  categoryLines: string[];
  comingSoon: string;
  columns: { title: string; links: { label: string; href: string | null }[] }[];
  copyright: string;
  boundary: string;
  socialLabel: string;
};

export type ProblemContent = {
  titleLines: string[];
  lead: string;
  todayLabel: string;
  todayItems: string[];
  withCraneLabel: string;
  withCraneItems: string[];
};

export type AgentRow = {
  name: string;
  state: string;
  tone: 'ok' | 'pending' | 'muted';
  detail: string;
};

export type AgentsContent = {
  titleLines: string[];
  lead: string;
  tableCaption: string;
  headers: [string, string, string];
  rows: AgentRow[];
  guardsTitle: string;
  guards: { title: string; detail: string }[];
};

export type SiteContent = {
  meta: MetaContent;
  nav: NavContent;
  hero: HeroContent;
  proof: { label: string; items: ProofItem[] };
  problem: ProblemContent;
  agents: AgentsContent;
  product: ProductContent;
  advantages: AdvantagesContent;
  workflow: WorkflowContent;
  trust: TrustContent;
  faq: FaqContent;
  closing: ClosingContent;
  footer: FooterContent;
};
