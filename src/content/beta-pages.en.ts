import type { BetaPagesContent } from './beta-pages.types';

export const betaPagesEn: BetaPagesContent = {
  common: {
    breadcrumbHome: 'Home',
    versionBadge: 'Beta 0.1 · Windows x64',
    comingSoon: 'Coming soon',
    backHome: 'Back to home',
    docsLinkLabel: 'Read the docs',
    downloadLinkLabel: 'Download',
    feedbackLinkLabel: 'Feedback',
    privacyLinkLabel: 'Privacy & telemetry',
  },

  download: {
    metaTitle: 'Download Crane 0.1.0 — Beta 0.1',
    metaDescription:
      'Crane Beta 0.1 downloads: Windows x64 installer, SHA-256, signature status, install and upgrade notes, known issues.',
    eyebrow: 'DOWNLOAD · BETA 0.1',
    title: 'Download Crane Beta 0.1',
    lead: 'Crane is a local-first task execution and delivery verification layer for coding agents. The Windows x64 Beta 0.1 installer has passed real installation and launch verification; macOS opens after build and real-device install verification pass.',
    versionLabel: 'Version',
    releaseDateLabel: 'Release date',
    channelLabel: 'Channel',
    channelValue: 'Closed Beta (early access)',
    commitLabel: 'Build commit',
    windowsName: 'Windows x64 installer',
    windowsRequirement: 'Windows 10 / 11 (x64)',
    macosName: 'macOS ARM64 installer',
    macosRequirement: 'macOS 14+ (Apple Silicon)',
    verifiedBadge: 'Real install + launch verified',
    pendingBadge: 'Built, awaiting public release approval',
    comingSoonBadge: 'Coming soon',
    downloadLabel: 'Download Windows x64 installer',
    pendingLabel: 'Download not open yet',
    comingSoonLabel: 'macOS build coming soon',
    pendingHint:
      'The installer is built and verified, but public release approval is still pending, so no download link is exposed yet.',
    comingSoonHint: 'There is no Windows installer that has passed the release gate yet.',
    macosPendingHint:
      'The macOS build exists, but real-device install verification and release approval are still required.',
    macosComingSoonHint:
      'The macOS ARM64 build has not completed build and real-device install verification, so Beta 0.1 exposes no macOS download entry and no fake download button.',
    artifactTitle: 'Artifact verification',
    labelFilename: 'Filename',
    labelSize: 'Size',
    labelSha: 'SHA-256',
    labelSignature: 'Signature',
    labelNotarization: 'Notarization',
    labelVerification: 'Install verification',
    labelPublished: 'Public release',
    publishedNo: 'Not published (downloadUrl = null)',
    installTitle: 'Windows installation',
    installSteps: [
      'Download Crane-Setup-0.1.0-win-x64.exe from the official entry on this page once the button is enabled after public release approval.',
      'Verify the SHA-256 after download (PowerShell: Get-FileHash .\\Crane-Setup-0.1.0-win-x64.exe -Algorithm SHA256).',
      'The Beta installer is not code-signed. Windows SmartScreen may show “Windows protected your PC”; only choose “More info → Run anyway” when the source is trusted and the SHA-256 matches. Crane never bypasses OS security mechanisms.',
      'Complete the installer (per-user install, no administrator rights required). Launch Crane from the Start menu or desktop shortcut.',
      'The first launch walks through system checks and agent configuration — see Quick Start in the docs.',
    ],
    unsignedNote:
      'Signature note: Beta 0.1 is an unsigned controlled-test build. It is not a trusted release signature and has not been notarized by Apple.',
    verifyTitle: 'Verify the installer yourself',
    verifySteps: [
      'In PowerShell run Get-FileHash .\\Crane-Setup-0.1.0-win-x64.exe -Algorithm SHA256; it must exactly match the SHA-256 on this page.',
      'Run Get-AuthenticodeSignature .\\Crane-Setup-0.1.0-win-x64.exe to confirm the status is NotSigned.',
      'If your environment does not allow unsigned installers, do not disable security software or bypass organizational policy; wait for a signed build.',
    ],
    requirementsTitle: 'System requirements',
    requirements: {
      headers: ['OS', 'Architecture', 'Status', 'Notes'],
      rows: [
        [
          'Windows 10 / 11',
          'x64',
          'Supported in Beta 0.1',
          'Real install, first launch, Host/SQLite, overwrite upgrade and uninstall verified',
        ],
        [
          'macOS 14+',
          'ARM64 (Apple Silicon)',
          'Not available yet',
          'Opens only after build and real-device install verification pass',
        ],
        ['macOS', 'x64 (Intel)', 'Out of scope for Beta 0.1', 'Not built, not verified'],
        ['Linux', 'any', 'Not supported', 'No desktop build'],
      ],
      note: 'End users do not need Node.js, pnpm or Git installed just to install and launch Crane; using an agent still requires that agent CLI and its own runtime prerequisites.',
    },
    notesTitle: 'Release notes (0.1.0)',
    notes: [
      'First Controlled Beta: the Windows x64 installer now ships a flattened Host runtime, fixing the post-install failure where the Host could not resolve workspace dependencies.',
      'The Host is bundled in the installer; Electron main, renderer, Host and SQLite passed a launch smoke test from the real install directory.',
      'Removed the silent automatic --no-sandbox restart fallback; a compatibility restart only happens after an explicit user confirmation when the renderer fails to launch.',
      'Desktop usage analytics are off by default and require explicit opt-in in Settings; website analytics load only after explicit consent.',
    ],
    knownIssuesTitle: 'Known issues and limitations',
    knownIssues: [
      'Unsigned installer: SmartScreen will warn. Without a code-signing certificate and Apple Developer credentials we do not claim signed or notarized status.',
      'macOS ARM64 has not passed real-device install verification and is not downloadable yet.',
      'Reviewer isolation remains REVIEWER_SECURITY_PARTIAL: the independent Reviewer uses a Git blob snapshot and a read-only tool allowlist, but no OS-level sandbox, Windows NTFS ACL or container isolation is implemented yet.',
      'End-to-end task verification for Beta 0.1 is based on CodeBuddy CLI; other agent adapters provide discovery/configuration only and are not part of this acceptance.',
      'No auto-updater; upgrade by downloading a newer build and installing over it. User data is retained.',
      'Host crash recovery preserves the interrupted state and supports controlled resume; it never silently re-runs unconfirmed work.',
    ],
    historyTitle: 'Version history',
    historyNote:
      'This is the first Controlled Beta of Crane; there are no earlier public versions.',
    historyTable: {
      headers: ['Version', 'Release date', 'Platform', 'Channel', 'Status'],
      rows: [
        ['0.1.0', '2026-12-27', 'Windows x64', 'Closed Beta', 'Awaiting public release approval'],
      ],
    },
    macosTitle: 'macOS support status',
    macosBody:
      'macOS ARM64 (Apple Silicon) is planned. The download entry opens only after all gates below pass; until then the page shows “Coming soon” only.',
    macosGates: [
      'GitHub Actions builds and runs the install smoke test on a macOS ARM64 runner.',
      'A real macOS device mounts the DMG, copies the app into Applications, launches it, and verifies Host and SQLite.',
      'Signing and Gatekeeper policy is explicit: unsigned Beta builds disclose the limitation, signed/notarized builds require Apple Developer credentials.',
      'Release approval is complete and the Release Manifest provides a real downloadable macOS artifact URL.',
    ],
  },

  docs: {
    metaTitle: 'Crane Docs — Installation, Agent Setup and Task Lifecycle',
    metaDescription:
      'Crane Beta 0.1 documentation: installation, system requirements, agent setup and compatibility, creating your first task, Builder/Reviewer, Review/Fix/Re-review, diff and delivery, troubleshooting, privacy and telemetry.',
    eyebrow: 'Documentation · Beta 0.1',
    title: 'Get started with Crane',
    lead: 'Install Crane, connect the coding agent you already use, and complete your first verifiable delivery in minutes. This guide covers Beta 0.1 (Windows x64).',
    tocLabel: 'On this page',
    versionNote:
      'Applies to Beta 0.1 · Windows x64 verified; macOS ARM64 pending real-device verification. Unverified capabilities are marked explicitly.',
    sections: [
      {
        id: 'introduction',
        title: 'What Crane does for you',
        paragraphs: [
          'Describe your goal in one sentence. Crane runs the coding agents already installed on your machine inside an isolated workspace, then collects what happened, which files changed and what passed verification into one delivery you can inspect.',
          'You keep your existing agents and sessions. Crane handles task structure, preserves work across interruptions, and separates “the agent said it is done” from “it is actually verified”.',
        ],
        bullets: [
          'Task: holds your goal, acceptance criteria and full history.',
          'Run: one execution cycle in an isolated Git worktree; your main branch stays clean.',
          'Attempt: one concrete agent try, with inspectable state even on failure or cancellation.',
          'Four evidence layers: agent report → tool verification → policy check → human acceptance. An agent report is never verification.',
        ],
        links: [{ label: 'Go to your first task', href: '#create-your-first-task' }],
      },
      {
        id: 'installation',
        title: 'Install Crane on Windows x64',
        paragraphs: [
          'Before you start: Windows 10/11 x64 and the Beta 0.1 installer from your release channel.',
        ],
        steps: [
          'Open the Download page and check version 0.1.0, filename Crane-Setup-0.1.0-win-x64.exe and the published SHA-256. If no public download entry is available yet, do not use an installer from an unverified source.',
          'In PowerShell run Get-FileHash .\\Crane-Setup-0.1.0-win-x64.exe -Algorithm SHA256 and confirm it matches the published hash.',
          'Run the installer and follow the wizard. Beta 0.1 is unsigned; if SmartScreen warns about an unknown publisher, proceed only after the source and hash both match.',
          'Launch Crane. The bundled local Host comes online automatically; you do not need Node.js, pnpm or Git just to start the app.',
          'Open Agent environment in the sidebar and click Re-check environment to confirm your local agents.',
        ],
        note: 'Installing a newer version over an existing one keeps your local task data directory. Agent CLI prerequisites depend on how that agent is installed.',
      },
      {
        id: 'quick-start',
        title: 'Complete your first task in five steps',
        paragraphs: [
          'Prerequisites: Crane is running, local Host is online, and at least one agent shows Run ready.',
        ],
        steps: [
          'On first launch, wait for environment checks and confirm the Host is online.',
          'Open Agent environment, click Re-check environment, then select Set as preferred for a verified agent.',
          'Return to Workbench, pick a local Git repository and branch, write the goal and acceptance criteria, and click Confirm and launch.',
          'In Execution process follow the six-stage flow, timestamped events and the boundary panel on the right; resolve blocking findings when prompted.',
          'In Delivery & acceptance review changed files, verification results and evidence, then click Accept this delivery.',
        ],
        note: 'If the Host is offline, no agent is detected or sign-in fails, the UI shows the reason and a retry action. See Troubleshooting for symptom-by-symptom fixes.',
        links: [{ label: 'Jump to troubleshooting', href: '#troubleshooting' }],
      },
      {
        id: 'system-requirements',
        title: 'What your machine needs',
        table: {
          headers: ['Item', 'Minimum', 'Beta 0.1 status'],
          rows: [
            ['OS', 'Windows 10 / 11 x64', 'Verified'],
            ['macOS', 'macOS 14+ ARM64', 'Not available (pending real-device verification)'],
            [
              'Disk',
              '~650 MB installed, plus workspace and repository space',
              'Installed footprint verified',
            ],
            ['Runtime', 'Node/Host/SQLite bundled in the installer', 'Verified'],
            ['Network', 'Required for the agent and model you use', 'Depends on agent'],
            [
              'Git',
              'Local Git repository for the target task; Crane isolates runs with git worktree',
              'Required',
            ],
          ],
        },
      },
      {
        id: 'agent-setup',
        title: 'Connect your coding agent',
        paragraphs: [
          'Install and sign in to your coding agent CLI in a terminal first so Crane can detect and invoke it. The agent verified end to end on real development tasks in Beta 0.1 is CodeBuddy CLI.',
        ],
        steps: [
          'Install CodeBuddy CLI (or your preferred agent) and sign in to its service in a terminal.',
          'Confirm the command runs directly; if it is not found, add its directory to PATH and restart Crane.',
          'Open Agent environment in Crane, click Re-check environment, and confirm the card shows Run ready.',
          'Click Set as preferred before creating a task. Model usage and billing stay between you and that provider.',
        ],
        image: {
          src: '/images/product/en-agents-1440.webp',
          alt: 'Crane Desktop Agent environment: discovery counters and detected agent capability and permission states',
          caption:
            'Crane Desktop · Agent environment: locally detected agents and permission support.',
        },
        note: 'Crane does not bundle agent accounts or purchase model credits. A listed adapter does not mean end-to-end verification.',
      },
      {
        id: 'agent-compatibility',
        title: 'Which agents are verified',
        paragraphs: [
          'Check the status label, not just whether a name appears in the list. This matrix separates Beta 0.1 real-task verification from adapters that are present but unverified.',
        ],
        table: {
          headers: ['Agent', 'Beta 0.1 status', 'Notes'],
          rows: [
            [
              'CodeBuddy CLI',
              'Supported (Windows x64 verified)',
              'The agent used for Phase 6.6 real development tasks, review/fix, failover and Host crash recovery; requires local install and sign-in.',
            ],
            [
              'Codex CLI',
              'Experimental',
              'Adapter, detection and configuration exist; not part of Beta 0.1 real-task acceptance.',
            ],
            [
              'Claude Code / CodeArts / MiniMax Code / Qoder / Cursor / Qwen Code / Trae / WorkBuddy',
              'Adapter present, unverified',
              'Available for exploration and feedback, but must not be treated as supported in Beta 0.1.',
            ],
          ],
          note: 'Whether an agent supports independent review, Review→Fix→Re-review and recovery depends on its structured output, permission capabilities and account state; report failures with diagnostics through the feedback page.',
        },
      },
      {
        id: 'create-your-first-task',
        title: 'Create your first task',
        paragraphs: [
          'Prerequisites: a clean local Git repository and at least one agent showing Run ready.',
        ],
        steps: [
          'Open Workbench and select the repository and target branch in New task.',
          'Write a concrete goal and acceptance criteria, for example “fix add in src/calculator.js and add regression tests”.',
          'Confirm the permission scope and strategy such as Quality & cost balance, then click Confirm and launch.',
          'Crane creates an isolated Git worktree from the recorded baseline; follow status, events and changes in Execution process.',
        ],
        bullets: [
          'Specific acceptance criteria make the final decision much easier.',
          'Task titles, prompts, source code and paths are never collected by telemetry.',
          'Do not run Beta 0.1 on repositories with production secrets or personal data.',
        ],
      },
      {
        id: 'task-lifecycle',
        title: 'When execution stops or fails',
        paragraphs: [
          'Every task is recorded as Task → Run → Attempt. Runs use an isolated Git worktree and persist state and events to local SQLite, so an interruption never forces you to restate the brief from scratch.',
        ],
        bullets: [
          'While running: inspect the event timeline, stage durations and the boundary panel in Execution process.',
          'Cancel: click Cancel execution; Crane stops the run and keeps completed work without deleting your files.',
          'Host crash: relaunch Crane, inspect the interrupted state and use controlled resume; nothing is silently re-run.',
          'Failure or blocked review: inspect the failure classification and logs, then retry, switch executor or handle it manually.',
        ],
      },
      {
        id: 'builder-reviewer',
        title: 'How independent review stays separate',
        paragraphs: [
          'The Builder is the selected agent that executes the task and edits files in the isolated worktree. The independent Reviewer reads a read-only snapshot materialized from Git commit blobs, not the Builder’s writable workspace.',
          'Reviewer output is structurally validated and constrained by an allowlist; if the Reviewer fails or cannot satisfy the isolation policy, the flow fails closed and never treats unverified output as PASS.',
        ],
        note: 'Security limitation you must know: Reviewer isolation is REVIEWER_SECURITY_PARTIAL in Beta 0.1. OS-level sandboxing, Windows NTFS ACLs and container isolation are not implemented; Beta is limited to invited, controlled developers. Do not run it on repositories with highly sensitive secrets or untrusted content.',
      },
      {
        id: 'review-fix-re-review',
        title: 'Fix blocking review findings',
        steps: [
          'After the Builder finishes, the independent Reviewer examines the change and returns a verdict with blocking findings.',
          'If blocking findings exist, Crane runs a Fix round where the Builder repairs them in the isolated workspace.',
          'After the fix, Review runs again (Re-review) until it passes or reaches its boundary.',
          'If Fix or Re-review fails, delivery is blocked with the reason shown; you can retry, cancel or handle it manually.',
        ],
        note: 'A Reviewer PASS only means independent review passed; it does not mean you have accepted the delivery.',
      },
      {
        id: 'diff-delivery',
        title: 'Inspect and accept a delivery',
        paragraphs: [
          'In Delivery & acceptance, review changed files, tool verification results, review verdict and four evidence layers: agent report → tool verification → policy check → human acceptance.',
          'Only after you click Accept this delivery and confirm does the state become human_accepted; you can also reject, request changes or leave it open.',
        ],
        image: {
          src: '/images/product/en-light-delivery-1440.webp',
          alt: 'Crane Desktop delivery verification: changed files, tool verification, independent review and human acceptance shown as separate evidence layers',
          caption:
            'Crane Desktop · Delivery verification: changed files, tool verification and layered evidence.',
        },
        bullets: [
          'Open View Diff before accepting and confirm the changes stay within scope.',
          'If tool verification fails or a policy gate blocks the run, resolve the cause instead of bypassing the gate.',
          'Accepting a delivery does not automatically merge your main branch; use your own Git workflow.',
        ],
      },
      {
        id: 'troubleshooting',
        title: 'Troubleshoot by symptom',
        paragraphs: [
          'Find the symptom you see in the UI, then apply the matching fix. Checking the installer hash and PATH first resolves most setup issues.',
        ],
        table: {
          headers: ['Symptom', 'Likely cause', 'What to do'],
          rows: [
            [
              'SmartScreen blocks installation',
              'Unsigned installer (expected in Beta 0.1)',
              'Verify SHA-256 first; only choose “More info → Run anyway” for a trusted source with a matching hash. Do not disable security software.',
            ],
            [
              'Host shows offline',
              'Local port conflict, unwritable data dir or process killed by security software',
              'Restart Crane, check app logs and data-directory permissions; if it persists, file feedback with version, OS and symptoms.',
            ],
            [
              'Agent not detected',
              'CLI not installed, not on PATH, or Crane not restarted after install',
              'Confirm the command runs in a terminal; fix PATH, restart Crane and detect again on the Agents page.',
            ],
            [
              'Agent not signed in / 401 / 429',
              'Expired agent session, exhausted quota or model service outage',
              'Sign in again in a terminal or check account quota, then retry the task in Crane. Crane does not buy quota for you.',
            ],
            [
              'Reviewer fails or delivery blocked',
              'Invalid structured review output, fail-closed isolation policy or failed Fix rounds',
              'Read the blocking reason and logs; retry Fix/Review or cancel and handle manually.',
            ],
            [
              'Task interrupted after Host crash',
              'Process crash, system restart or power loss',
              'Relaunch Crane, inspect the interrupted state and use controlled resume; do not delete the database to “fix” it.',
            ],
            [
              'SQLite / data directory error',
              'Low disk space, permission issue or concurrent lock',
              'Quit Crane, back up the data directory, then check disk and permissions; restore from a backup copy without overwriting your only copy.',
            ],
          ],
        },
        bullets: [
          'The data directory lives under the per-user Crane application data folder; logs and task history stay local and are not uploaded by default.',
          'Diagnostics in feedback are pasted manually as plain text; no logs or attachments upload automatically. Remove secrets, prompts, source code and absolute paths before pasting.',
        ],
        links: [{ label: 'Go to feedback', href: '/feedback' }],
      },
      {
        id: 'privacy-telemetry',
        title: 'How analytics is off by default',
        paragraphs: [
          'Everything is off by default. Desktop telemetry requires explicit opt-in in Settings; website analytics requires clicking Allow anonymous statistics in the bottom-docked bar. Declining never affects core functionality.',
          'Even when enabled, only allowlisted events and constrained properties are sent. Source code, prompts, task descriptions, terminal output, diffs, absolute paths, repository names/URLs, API keys, environment variables, credentials and model context are never collected.',
        ],
        bullets: [
          'Desktop events: app_first_launch, onboarding_completed, task_created, run_started, strategy_selected, agent_execution_finished, review_completed, verification_completed, delivery_created, delivery_human_accepted, run_finished.',
          'Website events: page_view, hero_download_click, download_page_view, download_click, docs_view, github_click, feedback_start, feedback_submit, language_switch.',
          'You can disable desktop telemetry or withdraw website consent at any time; no further events are sent afterwards.',
        ],
        links: [
          { label: 'Read the full privacy policy and telemetry disclosure', href: '/privacy' },
        ],
      },
      {
        id: 'faq',
        title: 'Questions before you begin',
        paragraphs: [
          'Is Crane a new coding agent? No. Crane sits above the coding agents you already use and owns task execution, coordination, review, verification and delivery gates.',
          'Do I need Node.js to install Crane? No. The Host runtime is bundled in the installer; your agent CLI may need its own runtime.',
          'Can I use Claude Code, Codex or other agents? Beta 0.1 completed end-to-end acceptance only on CodeBuddy CLI; Codex CLI is Experimental and the remaining adapters are not Beta-accepted.',
          'Why does Windows warn about an unknown publisher? The Beta 0.1 installer is not code-signed; verify the SHA-256 before deciding to run it.',
          'Is macOS supported? macOS ARM64 is under construction and opens on the download page only after build and real-device install verification pass.',
          'Does Crane auto-merge to main or auto-update? No. Accepting a delivery does not auto-merge; Beta 0.1 has no auto-updater, and upgrades install over the previous version while keeping user data.',
        ],
        links: [{ label: 'Tell us what happened', href: '/feedback' }],
      },
    ],
  },

  feedback: {
    metaTitle: 'Feedback — Crane Beta 0.1',
    metaDescription:
      'Report a bug, request a feature or agent integration, or send general feedback for Crane Beta 0.1. The form submits through public GitHub Issues; diagnostics are never uploaded automatically.',
    eyebrow: 'FEEDBACK · BETA 0.1',
    title: 'Send feedback',
    lead: 'Beta 0.1 is driven by real usage feedback. This static page collects nothing in the background: when you finish the form it opens a prefilled GitHub Issue in a new tab for you to confirm and submit.',
    intakeTitle: 'How feedback is received',
    intakeBody:
      'All feedback goes to Issues in the public GitHub repository crane-website, where it is triaged as classify → reproduce → prioritize → fix → regression test → release → notify reporter. Filing an Issue requires a GitHub account; make sure it contains no secrets, source code or private data.',
    intakeIssuesLinkLabel: 'Browse existing issues',
    form: {
      typeLabel: 'Feedback type',
      types: [
        {
          value: 'bug',
          label: 'Bug Report',
          hint: 'Install, launch, task run or delivery failure',
        },
        {
          value: 'feature',
          label: 'Feature Request',
          hint: 'Product experience or capability idea',
        },
        {
          value: 'agent-integration',
          label: 'Agent Integration Request',
          hint: 'An agent you want supported or fixed',
        },
        { value: 'general', label: 'General Feedback', hint: 'Anything else about using Crane' },
      ],
      titleLabel: 'Title',
      titlePlaceholder: 'Summarize the problem or idea in one line',
      descriptionLabel: 'Details',
      descriptionPlaceholder:
        'What happened? What did you expect? Include reproduction steps, error messages and what you already tried. Do not paste secrets or full source code.',
      versionLabel: 'Crane version',
      osLabel: 'Operating system',
      osOptions: [
        { value: 'Windows 10', label: 'Windows 10' },
        { value: 'Windows 11', label: 'Windows 11' },
        { value: 'macOS', label: 'macOS' },
        { value: 'Other', label: 'Other' },
      ],
      archLabel: 'Architecture',
      archOptions: [
        { value: 'x64', label: 'x64' },
        { value: 'arm64', label: 'arm64' },
        { value: 'other', label: 'Other' },
      ],
      contactLabel: 'Contact (optional)',
      contactPlaceholder: 'GitHub username or email; optional — we can also reply in the Issue',
      diagnosticsLabel: 'Diagnostics / logs (optional, not uploaded by default)',
      diagnosticsHint:
        'This is a plain-text paste box. It never reads or uploads local files automatically; paste only a small, redacted excerpt.',
      diagnosticsPlaceholder:
        'Paste redacted error logs or environment details; leave blank to omit.',
      diagnosticsDefaultOff: 'No diagnostics or attachments are uploaded by default.',
      redactList: [
        'API keys, tokens, cookies and login credentials',
        'Prompts, model context and sensitive task descriptions',
        'Source snippets, private repository names or internal URLs',
        'Usernames in absolute paths, internal hostnames and environment variables',
      ],
      previewShow: 'Preview the Issue content',
      previewHide: 'Hide preview',
      previewTitle: 'Issue preview',
      submitLabel: 'Open GitHub Issue form',
      requiredNote:
        'Fields marked * are required. You confirm the content again on GitHub before submitting.',
      errors: {
        type: 'Choose a feedback type.',
        title: 'Enter a title (3–120 characters).',
        description: 'Enter details (at least 10 characters).',
        os: 'Choose an operating system.',
        arch: 'Choose an architecture.',
      },
    },
    successTitle: 'GitHub Issue form opened',
    successBody:
      'We opened the prefilled Issue in a new tab. Click “Submit new issue” on GitHub to finish; maintainers will triage, reproduce and track the fix in that Issue.',
    successIssueLinkLabel: 'If the new tab did not open, click here to open the Issue form',
    successBlockedHint: 'If your browser blocked the popup, allow popups or use the link above.',
    previewIssueTitleLabel: 'Issue title',
    privacyNote: 'This form never collects or uploads any local data automatically.',
    privacyLinkLabel: 'Read the privacy and telemetry notice',
  },

  privacy: {
    metaTitle: 'Privacy Policy & Telemetry Disclosure — Crane',
    metaDescription:
      'Crane privacy policy, telemetry disclosure, third-party services, data retention and deletion: local-first by default, with explicit consent for website and desktop analytics.',
    eyebrow: 'PRIVACY & TELEMETRY',
    title: 'Privacy policy & telemetry disclosure',
    lead: 'Crane is a local-first desktop tool. This page explains what the website and desktop app process, when anything is sent, where it goes, and how you view, disable or delete it.',
    updatedLabel: 'Last updated',
    updatedValue: '2026-12-27',
    consentTitle: 'Website analytics choice',
    consentBody:
      'Website analytics are off by default and no event is sent to any analytics platform before you explicitly allow it. This release uses PostHog Cloud EU as its only website analytics platform. You can change this choice at any time here; declining or withdrawing clears the anonymous id and attribution stored in your browser.',
    consentStateLabel: 'Current state',
    consentStateAllowed: 'Analytics allowed',
    consentStateDenied: 'Analytics declined',
    consentStateUnset: 'Not chosen yet (analytics off by default)',
    consentAllow: 'Allow anonymous analytics',
    consentDeny: 'Decline / withdraw',
    sections: [
      {
        id: 'privacy-policy',
        title: '1. Privacy Policy',
        paragraphs: [
          'Crane keeps its core data on your device: tasks, Runs, Attempts, review and delivery records, the SQLite database and Git worktrees stay local. We do not receive your task content unless you voluntarily submit feedback or opt in to desktop telemetry in Settings.',
          'We do not sell personal data, run ad profiles or train models on your source code, prompts or repositories. Third-party agents and model services apply their own privacy policies to content you send them.',
        ],
        bullets: [
          'Website: static site with no login and no advertising cookies; analytics only after explicit consent, through PostHog Cloud EU (the only platform in this release).',
          'Desktop: usage analytics off by default and require explicit opt-in in Settings.',
          'Feedback: received through public GitHub Issues; Issues are publicly visible, so redact before submitting.',
        ],
      },
      {
        id: 'telemetry-disclosure',
        title: '2. Telemetry Disclosure',
        paragraphs: [
          'Website analytics (consent required): a shared adapter sends allowlisted anonymous events to PostHog Cloud EU (host: https://eu.i.posthog.com), only when a project key is configured and enabled at build time. Session Replay, heatmaps and advertising tracking are not enabled. Without consent or configured credentials the adapter loads nothing and sends nothing.',
          'Baidu Analytics: the adapter code is retained in the repository but is not enabled in this release. The site does not load its script, does not create an `_hmt` queue and sends no data to Baidu Analytics.',
          'Desktop analytics (off by default, explicit opt-in in Settings): a local queue batches events to PostHog EU when a token is configured. Delivery failures never block the product; the queue has a size cap and retry backoff.',
        ],
        table: {
          headers: ['Scope', 'Events', 'Allowed properties'],
          rows: [
            [
              'Website',
              'page_view, hero_download_click, download_page_view, download_click, docs_view, github_click, feedback_start, feedback_submit, language_switch',
              'page, locale, platform, app_version, campaign, referrer, placement, feedback_type, artifact',
            ],
            [
              'Desktop',
              'app_first_launch, onboarding_completed, task_created, run_started, strategy_selected, agent_execution_finished, review_completed, verification_completed, delivery_created, delivery_human_accepted, run_finished',
              'app_version, platform, priority, strategy_mode/level, role, outcome, adapter_id, duration_bucket, review_verdict, blocking_findings_bucket, review_round, verification_status, changed_files_bucket, acceptance_kind, multi_agent, agent_executions, distinct_agents, has_reviewer',
            ],
          ],
          note: 'Only allowlisted event names and constrained properties are accepted; free-form text is never passed through.',
        },
      },
      {
        id: 'never-collected',
        title: '3. What We Never Collect by Default',
        bullets: [
          'Source code, diffs, prompts, task descriptions, model context and agent conversations',
          'Terminal output, test output, file contents and absolute file paths',
          'Repository names, repository URLs, branch names and commit contents',
          'API keys, tokens, cookies, environment variables, login credentials and user secrets',
          'Contact details and diagnostics from the feedback form (only public after you confirm and submit the GitHub Issue)',
        ],
      },
      {
        id: 'third-party-services',
        title: '4. Third-Party Services Disclosure',
        table: {
          headers: ['Service', 'Purpose', 'Trigger', 'Data location'],
          rows: [
            [
              'PostHog EU',
              'Website / desktop event analytics',
              'Website: consent + build-time key enabled; desktop: opt-in + token',
              'EU region',
            ],
            [
              'GitHub Issues',
              'Public feedback intake',
              'User submits an Issue',
              'Public GitHub repository',
            ],
            [
              'Your chosen agent / model service',
              'Actual development task execution',
              'You configure and run the agent',
              'Governed by that provider’s policy',
            ],
          ],
        },
        paragraphs: [
          'Website analytics in this release uses PostHog Cloud EU only; the Baidu Analytics adapter is retained but not enabled and receives no data. Beta 0.1 has no other third-party analytics SDKs, ad services or data brokers.',
        ],
      },
      {
        id: 'data-retention',
        title: '5. Data Retention Policy',
        bullets: [
          'Local data: tasks, logs, SQLite and worktree metadata stay in your data directory until you delete them; uninstalling Crane keeps the user data directory by default for upgrades and recovery.',
          'Website anonymous id and attribution: stored only in your browser localStorage; attribution expires after 90 days and is cleared immediately when consent is withdrawn.',
          'Server-side analytics events: retained according to your PostHog project settings; if no project is configured there is no server-side data.',
          'GitHub Issues: publicly visible on the repository unless deleted by you or a maintainer.',
        ],
      },
      {
        id: 'your-controls',
        title: '6. Your Controls: View, Disable, Delete',
        bullets: [
          'Disable desktop telemetry: open Crane → Settings → Usage Analytics and turn the toggle off; no further events are produced or sent.',
          'Withdraw website consent: use “Decline / withdraw” at the top of this page to clear the anonymous id and attribution.',
          'View local data: inspect task history, logs and the SQLite database in the Crane data directory.',
          'Delete local data: fully quit Crane, back up if needed, then delete the Crane data directory. This removes task history, settings and the local telemetry queue and cannot be undone.',
          'Uninstall behavior: the Windows uninstaller keeps the user data directory by default; delete it manually after uninstalling if you want it gone.',
        ],
      },
      {
        id: 'feedback-data',
        title: '7. Feedback Attachments & Diagnostics',
        paragraphs: [
          'The feedback form has no automatic log upload. Any diagnostics are pasted manually into a plain-text box and can be previewed before the GitHub Issue opens. Never paste keys, prompts, source code, private paths or environment variables. Once submitted, a GitHub Issue is publicly visible; request deletion in the Issue or via a maintainer if needed.',
        ],
      },
    ],
    feedbackLinkLabel: 'Submit feedback or a privacy question',
  },
};
