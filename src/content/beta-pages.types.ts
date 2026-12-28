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

export type DownloadFaqItem = {
  question: string;
  answer: string;
};

export type DownloadInstallCopy = {
  title: string;
  intro: string;
  steps: string[];
  /** Copy-paste commands shown under the steps (Linux package install/uninstall). */
  commands?: { label: string; value: string }[];
  unsignedNotice: string;
  signedNotice: string;
};

export type DownloadPageContent = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  brandLine: string;
  lead: string;
  versionLabel: string;
  recommendationLabel: string;
  chooseLabel: string;
  currentDevice: string;
  detectionPending: string;
  tabs: {
    windows: string;
    macos: string;
    linux: string;
  };
  requirements: {
    windows: string;
    macos: string;
    linux: string;
  };
  status: {
    windowsPending: string;
    windowsPendingSub: string;
    windowsComingSoon: string;
    macosPending: string;
    macosPendingSub: string;
    macosComingSoon: string;
    linuxPending: string;
    linuxPendingSub: string;
    linuxComingSoon: string;
    linuxUnsupported: string;
    mobileDesktopOnly: string;
    unknownChoose: string;
    downloadWindows: string;
    downloadMacos: string;
    downloadLinuxAppImage: string;
    downloadLinuxDeb: string;
    windowsAvailable: string;
    macosAvailable: string;
    linuxAvailable: string;
    blocked: string;
    architectureMismatch: string;
    releaseNotesLink: string;
    verifyLink: string;
  };
  install: {
    windows: DownloadInstallCopy;
    macos: DownloadInstallCopy;
    linux: DownloadInstallCopy;
  };
  releaseNotes: {
    title: string;
    versionTitle: string;
    items: string[];
    releaseLinkLabel: string;
  };
  verify: {
    title: string;
    body: string;
    shaLabel: string;
    sizeLabel: string;
    fileLabel: string;
    windowsCommand: string;
    macosCommand: string;
    linuxCommand: string;
  };
  faq: {
    title: string;
    items: DownloadFaqItem[];
  };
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
