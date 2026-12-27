export type PageTable = {
  headers: string[];
  rows: string[][];
  note?: string;
};

export type DocSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: string[];
  code?: { label: string; value: string }[];
  table?: PageTable;
  image?: { src: string; alt: string; caption: string };
  links?: { label: string; href: string }[];
  note?: string;
};

export type DownloadPageContent = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  versionLabel: string;
  releaseDateLabel: string;
  channelLabel: string;
  channelValue: string;
  commitLabel: string;
  windowsName: string;
  windowsRequirement: string;
  macosName: string;
  macosRequirement: string;
  verifiedBadge: string;
  pendingBadge: string;
  comingSoonBadge: string;
  downloadLabel: string;
  pendingLabel: string;
  comingSoonLabel: string;
  pendingHint: string;
  comingSoonHint: string;
  macosPendingHint: string;
  macosComingSoonHint: string;
  artifactTitle: string;
  labelFilename: string;
  labelSize: string;
  labelSha: string;
  labelSignature: string;
  labelNotarization: string;
  labelVerification: string;
  labelPublished: string;
  publishedNo: string;
  installTitle: string;
  installSteps: string[];
  unsignedNote: string;
  verifyTitle: string;
  verifySteps: string[];
  requirementsTitle: string;
  requirements: PageTable;
  notesTitle: string;
  notes: string[];
  knownIssuesTitle: string;
  knownIssues: string[];
  historyTitle: string;
  historyNote: string;
  historyTable: PageTable;
  macosTitle: string;
  macosBody: string;
  macosGates: string[];
};

export type FeedbackTypeOption = {
  value: string;
  label: string;
  hint: string;
};

export type FeedbackPageContent = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  intakeTitle: string;
  intakeBody: string;
  intakeIssuesLinkLabel: string;
  form: {
    typeLabel: string;
    types: FeedbackTypeOption[];
    titleLabel: string;
    titlePlaceholder: string;
    descriptionLabel: string;
    descriptionPlaceholder: string;
    versionLabel: string;
    osLabel: string;
    osOptions: { value: string; label: string }[];
    archLabel: string;
    archOptions: { value: string; label: string }[];
    contactLabel: string;
    contactPlaceholder: string;
    diagnosticsLabel: string;
    diagnosticsHint: string;
    diagnosticsPlaceholder: string;
    diagnosticsDefaultOff: string;
    redactList: string[];
    previewShow: string;
    previewHide: string;
    previewTitle: string;
    submitLabel: string;
    requiredNote: string;
    errors: {
      title: string;
      description: string;
      type: string;
      os: string;
      arch: string;
    };
  };
  successTitle: string;
  successBody: string;
  successIssueLinkLabel: string;
  successBlockedHint: string;
  previewIssueTitleLabel: string;
  privacyNote: string;
  privacyLinkLabel: string;
};

export type PrivacySection = {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: PageTable;
};

export type PrivacyPageContent = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  updatedLabel: string;
  updatedValue: string;
  consentTitle: string;
  consentBody: string;
  consentStateLabel: string;
  consentStateAllowed: string;
  consentStateDenied: string;
  consentStateUnset: string;
  consentAllow: string;
  consentDeny: string;
  sections: PrivacySection[];
  feedbackLinkLabel: string;
};

export type BetaPagesContent = {
  common: {
    breadcrumbHome: string;
    versionBadge: string;
    comingSoon: string;
    backHome: string;
    docsLinkLabel: string;
    downloadLinkLabel: string;
    feedbackLinkLabel: string;
    privacyLinkLabel: string;
  };
  download: DownloadPageContent;
  docs: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    lead: string;
    tocLabel: string;
    versionNote: string;
    sections: DocSection[];
  };
  feedback: FeedbackPageContent;
  privacy: PrivacyPageContent;
};
