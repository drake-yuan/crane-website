import type { BetaPagesContent } from './beta-pages.types';

export const betaPagesEn: BetaPagesContent = {
  common: {
    breadcrumbHome: 'Home',
    versionBadge: 'Controlled Beta 0.1',
    comingSoon: 'Coming soon',
    backHome: 'Back to home',
    docsLinkLabel: 'Read the docs',
    downloadLinkLabel: 'Download',
    feedbackLinkLabel: 'Feedback',
    privacyLinkLabel: 'Privacy & telemetry',
  },

  download: {
    metaTitle: 'Download Crane 0.1.0 — Controlled Beta',
    metaDescription:
      'Crane Controlled Beta 0.1 downloads: Windows x64 installer, SHA-256, signature status, install and upgrade notes, known issues.',
    eyebrow: 'DOWNLOAD · CONTROLLED BETA 0.1',
    title: 'Download Crane Beta 0.1',
    lead: 'Crane is a local-first agent task execution and coordination platform. Beta 0.1 prioritizes controlled-test users on Windows x64; the macOS build opens only after build and real-device install verification pass.',
    versionLabel: 'Version',
    releaseDateLabel: 'Release date',
    channelLabel: 'Channel',
    channelValue: 'Closed Beta (controlled test)',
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
    eyebrow: 'DOCUMENTATION · BETA 0.1',
    title: 'Crane documentation',
    lead: 'From installation and configuring the coding agent you already use, to completing a task, inspecting an independent review, verifying the diff and accepting delivery. This page covers Controlled Beta 0.1 (Windows x64).',
    tocLabel: 'On this page',
    versionNote:
      'Doc version: Beta 0.1 (Windows x64 verified; macOS ARM64 pending real-device verification). Unverified capabilities are marked explicitly and never described as supported.',
    sections: [
      {
        id: 'introduction',
        title: '1. Introduction',
        paragraphs: [
          'Crane is a local-first agent task execution and coordination platform that sits above the coding agents you already use. It organizes task goals, isolated workspaces, execution handoffs, independent review, verification evidence and human delivery into one traceable flow.',
          'Crane is not a new underlying coding agent and does not claim to replace developers autonomously. You still choose and sign in to your own agent and model; Crane owns deterministic scheduling, permission boundaries, evidence and delivery gates.',
        ],
        bullets: [
          'Task: goal, acceptance criteria and task state.',
          'Run: one execution and recovery cycle in an isolated Git worktree; your main branch is not modified directly.',
          'Attempt: one agent try; failures, cancellations and interruptions leave inspectable state.',
          'Evidence layers: Agent Reported → Tool Verified → Policy Passed → Human Accepted. An agent’s own report is never treated as verification.',
        ],
      },
      {
        id: 'installation',
        title: '2. Installation',
        steps: [
          'Open /download, confirm the Windows x64 installer is publicly released, and record the SHA-256 shown on the page.',
          'Download Crane-Setup-0.1.0-win-x64.exe and verify it in PowerShell with Get-FileHash .\\Crane-Setup-0.1.0-win-x64.exe -Algorithm SHA256.',
          'Run the installer and follow the wizard (per-user install, usually no administrator rights). Beta 0.1 is unsigned; verify the source and hash if SmartScreen warns.',
          'Launch Crane. The app starts its bundled Host service and opens the local data directory.',
          'Open the Agents page, detect and configure your coding agent, then create your first task.',
        ],
        note: 'Node.js, pnpm and Git are not required just to launch Crane; agent CLI prerequisites depend on how that agent is installed. Installing a newer version over an existing one keeps the user data directory.',
      },
      {
        id: 'quick-start',
        title: '3. Quick Start',
        steps: [
          'First launch: wait for system checks and confirm Host status is online.',
          'Open Agents: detect an installed agent and follow the prompts to sign in or configure it.',
          'Go to the task composer: pick a local Git repository as the workspace, enter the goal and acceptance criteria.',
          'Create the task and start a Run: watch the Builder work inside the isolated worktree.',
          'Inspect the independent Reviewer result; if blocking findings exist, trigger Fix and re-review.',
          'On the Delivery page inspect the real diff and verification evidence, then accept or reject the delivery yourself.',
        ],
        note: 'If Host is offline, no agent is detected or sign-in fails, the UI explains why and offers a retry entry; see Troubleshooting for the full list.',
      },
      {
        id: 'system-requirements',
        title: '4. System Requirements',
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
        title: '5. Agent Setup',
        steps: [
          'Install and sign in to the coding agent CLI you already use in a terminal (the end-to-end verified agent for Beta 0.1 is CodeBuddy CLI).',
          'Confirm the agent command works and is signed in; if it is not on PATH, follow the hint on Crane’s Agents page or restart the app after fixing PATH.',
          'Open Crane’s Agents page, click detect/refresh, and confirm the agent is ready.',
          'Choose a controlled permission scope and create a task. Model usage and account billing are settled between you and that agent provider.',
        ],
        image: {
          src: '/images/product/real/agents-real-1600.webp',
          alt: 'Real Crane Host screenshot of the Agents page showing detected agents and capability verification states',
          caption:
            'Real Host screenshot: Agents page (archived Electron run evidence; the demo repository was run by the mock executor, consuming no model quota).',
        },
        note: 'Crane does not bundle agent accounts or purchase model credits for you.',
      },
      {
        id: 'agent-compatibility',
        title: '6. Agent Compatibility',
        paragraphs: [
          '“Detected in the list” is not the same as “fully supported”. The matrix below separates the Beta 0.1 acceptance scope from agents that only have an adapter.',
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
        title: '7. Create Your First Task',
        steps: [
          'Prepare a local Git repository with a clean working tree or committed current changes.',
          'Create a task in Crane with a clear goal and acceptance criteria (for example: fix a module defect and add a regression test).',
          'Choose the workspace, permission scope and configured agent.',
          'Create the task. Crane creates an isolated worktree for the Run; inspect status, logs and changes on the Run page.',
        ],
        bullets: [
          'Specific task descriptions and verifiable acceptance criteria make delivery easier to judge.',
          'Task titles, prompts, source code and paths are never collected by telemetry.',
          'Do not put production secrets or personal data into task descriptions.',
        ],
      },
      {
        id: 'task-lifecycle',
        title: '8. Task Lifecycle',
        paragraphs: [
          'The lifecycle is Task → Run → Attempt. Each Run is one execution and recovery cycle in an isolated Git worktree; an Attempt is one agent try.',
        ],
        bullets: [
          'While a Run is active, status, agent output and verification progress are persisted to the local SQLite event store.',
          'Cancel: Crane stops the current execution and keeps state without deleting your files.',
          'Host crash: after relaunching Crane, interrupted Runs show an interrupted state and support controlled resume; nothing is silently re-run.',
          'Failure or blockage: failure classification, logs and a retry entry remain available for you to retry or abandon.',
        ],
      },
      {
        id: 'builder-reviewer',
        title: '9. Builder / Reviewer',
        paragraphs: [
          'The Builder is the selected agent that executes the task and edits files in the isolated worktree. The independent Reviewer reads a read-only snapshot materialized from Git commit blobs, not the Builder’s writable workspace.',
          'Reviewer output is structurally validated and constrained by an allowlist; if the Reviewer fails or cannot satisfy the isolation policy, the flow fails closed and never treats unverified output as PASS.',
        ],
        note: 'Security limitation you must know: Reviewer isolation is REVIEWER_SECURITY_PARTIAL in Beta 0.1. OS-level sandboxing, Windows NTFS ACLs and container isolation are not implemented; Beta is limited to invited, controlled developers. Do not run it on repositories with highly sensitive secrets or untrusted content.',
      },
      {
        id: 'review-fix-re-review',
        title: '10. Review / Fix / Re-review',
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
        title: '11. Diff & Delivery',
        paragraphs: [
          'The Delivery page shows the real Git diff, tool verification results, review results and the four evidence layers: Agent Reported → Tool Verified → Policy Passed → Human Accepted.',
          'Only after you explicitly accept does delivery move to human_accepted; you can reject, request changes or leave it as is.',
        ],
        image: {
          src: '/images/product/real/delivery-real-1600.webp',
          alt: 'Real Crane Host screenshot of the Delivery page showing verification evidence, diff and manual acceptance',
          caption:
            'Real Host screenshot: Delivery page (archived Electron run evidence; the demo repository was run by the mock executor).',
        },
        bullets: [
          'Before accepting, check that the actual diff matches the expected scope.',
          'If tool verification fails or a Policy Gate blocks the run, do not bypass the gate to force acceptance.',
          'Accepting a delivery does not automatically merge your main branch; handle it with your own Git workflow.',
        ],
      },
      {
        id: 'troubleshooting',
        title: '12. Troubleshooting',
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
        title: '13. Privacy & Telemetry',
        paragraphs: [
          'Crane has usage analytics off by default. Desktop telemetry requires explicit opt-in in Settings; website analytics requires explicit consent in the banner. Declining never affects core functionality.',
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
        title: '14. FAQ',
        paragraphs: [
          'Q: Is Crane a new coding agent? A: No. Crane sits above the coding agents you already use and owns task execution, coordination, review, verification and delivery gates.',
          'Q: Do I need Node.js to install Crane? A: No. The Host runtime is bundled in the installer; your agent CLI may need its own runtime.',
          'Q: Can I use Claude Code, Codex or other agents? A: Beta 0.1 completed end-to-end acceptance only on CodeBuddy CLI; Codex CLI is Experimental and the remaining adapters are not Beta-accepted.',
          'Q: Why does Windows warn about an unknown publisher? A: The Beta 0.1 installer is not code-signed; verify the SHA-256 before deciding to run it.',
          'Q: Is macOS supported? A: macOS ARM64 is under construction and opens on the download page only after build and real-device install verification pass.',
          'Q: Does Crane auto-merge to main or auto-update? A: No. Accepting a delivery does not auto-merge; Beta 0.1 has no auto-updater, and upgrades install over the previous version while keeping user data.',
        ],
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
      'Website analytics are off by default. No analytics script loads and no event is sent before you explicitly allow it. You can change this choice at any time here; declining or withdrawing clears the anonymous id and attribution stored in your browser.',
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
          'Website: static site with no login and no advertising cookies; analytics only after explicit consent.',
          'Desktop: usage analytics off by default and require explicit opt-in in Settings.',
          'Feedback: received through public GitHub Issues; Issues are publicly visible, so redact before submitting.',
        ],
      },
      {
        id: 'telemetry-disclosure',
        title: '2. Telemetry Disclosure',
        paragraphs: [
          'Website analytics (consent required): a shared adapter sends events to PostHog EU when a project key is configured at build time, and optionally to Baidu Analytics for page views in China when a site id is configured at build time. Without configured ids the adapter loads nothing and sends nothing.',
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
              'Website: consent + build key; desktop: opt-in + token',
              'EU region',
            ],
            [
              'Baidu Analytics (optional)',
              'Website page views',
              'Consent + build site id; not loaded when unset',
              'Mainland China',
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
          'Beta 0.1 has no other third-party analytics SDKs, ad services or data brokers.',
        ],
      },
      {
        id: 'data-retention',
        title: '5. Data Retention Policy',
        bullets: [
          'Local data: tasks, logs, SQLite and worktree metadata stay in your data directory until you delete them; uninstalling Crane keeps the user data directory by default for upgrades and recovery.',
          'Website anonymous id and attribution: stored only in your browser localStorage; attribution expires after 90 days and is cleared immediately when consent is withdrawn.',
          'Server-side analytics events: retained according to your PostHog / Baidu project settings; if no project is configured there is no server-side data.',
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
