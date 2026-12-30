import type { BetaPagesContent } from './beta-pages.types';

export const betaPagesEn: BetaPagesContent = {
  common: {
    breadcrumbHome: 'Home',
    versionBadge: '0.1.0 · Windows · macOS · Linux',
    comingSoon: 'Coming soon',
    backHome: 'Back to home',
    docsLinkLabel: 'Read the docs',
    downloadLinkLabel: 'Download',
    feedbackLinkLabel: 'Feedback',
    privacyLinkLabel: 'Privacy & telemetry',
  },

  download: {
    metaTitle: 'Download Crane 0.1.0 — Windows, macOS and Linux',
    metaDescription:
      'Download Crane 0.1.0 desktop app for Windows x64, macOS Apple Silicon (ARM64) and Linux x64 (AppImage and DEB). Installation guides, SHA-256 checksums, release notes and FAQ.',
    eyebrow: 'DOWNLOAD · VERSION 0.1.0',
    brandLine: 'Put your agents to work as one.',
    lead: 'Crane brings coding agents together into one coordinated workflow, with independent review, fixes, verification, and delivery.',
    versionLabel: 'Version 0.1.0 · Released 2026-12-28',
    recommendationLabel: 'Recommended for this device',
    chooseLabel: 'Choose a platform',
    currentDevice: 'This device',
    detectionPending: 'Detecting your device…',
    tabs: {
      windows: 'Windows',
      macos: 'macOS',
      linux: 'Linux',
    },
    requirements: {
      windows: 'Windows 10 / 11 · x64',
      macos: 'macOS 14+ · Apple Silicon (ARM64)',
      linux: 'Linux x64 · AppImage or DEB (Debian / Ubuntu)',
    },
    status: {
      windowsPending: 'Windows build complete · Awaiting public release',
      windowsPendingSub: '0.1.0 · Windows 10/11 · x64 · Build complete, awaiting public release',
      windowsComingSoon:
        'The Windows desktop build is being prepared for public release and is not downloadable yet. This page will open the download entry once published.',
      macosPending: 'macOS build complete · Awaiting public release',
      macosPendingSub: '0.1.0 · macOS · Apple Silicon · Build complete, awaiting publication',
      macosComingSoon:
        'The macOS ARM64 build is being prepared for public release and is not downloadable yet. This page will open the download entry once published.',
      linuxPending: 'Linux build complete · Awaiting public release',
      linuxPendingSub: '0.1.0 · Linux · x64 · AppImage and DEB',
      linuxComingSoon:
        'The Linux x64 build is being prepared for public release and is not downloadable yet.',
      linuxUnsupported:
        'No Linux build is available for this architecture. Switch to Windows or macOS to see the status for those platforms.',
      mobileDesktopOnly: 'Crane is a desktop app. Please open this page on a computer to download.',
      unknownChoose: 'Select your operating system to see the available build and download status.',
      downloadWindows: 'Download Windows x64 installer',
      downloadMacos: 'Download macOS Apple Silicon DMG',
      downloadLinuxAppImage: 'Download Linux x64 AppImage',
      downloadLinuxDeb: 'Download Linux x64 DEB package',
      windowsAvailable: 'Published and ready to install.',
      macosAvailable: 'Published and ready to install.',
      linuxAvailable: 'Published and ready to install.',
      blocked:
        'Downloads are temporarily unavailable. Check back here for the latest release status.',
      architectureMismatch:
        'Your device reports ARM64, while the Windows build ships an x64 installer only. Check compatibility before installing.',
      releaseNotesLink: 'View release notes',
      verifyLink: 'Verify the installer',
    },
    install: {
      windows: {
        title: 'Install on Windows',
        intro: 'Follow these steps to install Crane on Windows 10/11 x64.',
        steps: [
          'Download Crane-Setup-0.1.0-win-x64.exe from the button above and compare its SHA-256 with the value in the verification section below.',
          'Run the installer and follow the setup wizard (per-user install, no admin rights needed by default).',
          'Launch Crane from the Start menu or desktop shortcut.',
          'Open Agent environment in the sidebar and check that your local coding agent is detected.',
        ],
        unsignedNotice:
          'This Windows build is not signed with a Windows code-signing certificate. SmartScreen may show “Windows protected your PC” or an unknown publisher warning. Confirm the file source and SHA-256 first; if you trust it, choose “More info → Run anyway”. Do not turn off security protections or bypass organizational policy.',
        signedNotice:
          'This Windows installer is signed with a publisher code-signing certificate. Only download Crane from the official website and check the published checksum.',
      },
      macos: {
        title: 'Install on macOS (Apple Silicon)',
        intro:
          'Crane 0.1.0 ships an ARM64 DMG for Apple Silicon Macs only. Intel Macs are not supported in this release.',
        steps: [
          'Download Crane-0.1.0-macos-arm64.dmg from the button above and compare its SHA-256 with the value in the verification section below.',
          'Open the disk image and drag Crane into the Applications folder.',
          'The first launch may be blocked by Gatekeeper because this build is not signed or notarized: open System Settings → Privacy & Security, find the Crane notice and choose “Open Anyway”, then confirm.',
          'Launch Crane from Applications and open Agent environment in the sidebar.',
        ],
        unsignedNotice:
          'This macOS build is not signed with an Apple Developer ID and has not been notarized by Apple, so macOS Gatekeeper may block the first launch. Confirm the file source and SHA-256 first, and only allow this single app via System Settings → Privacy & Security → Open Anyway. Do not disable Gatekeeper or other system security protections.',
        signedNotice:
          'This macOS installer is developer-signed and notarized by Apple. Only download Crane from the official website and check the published checksum.',
      },
      linux: {
        title: 'Install on Linux (x64)',
        intro:
          'Two packages are available for Linux x64: a portable AppImage and a DEB package for Debian / Ubuntu. Only x64 is built and verified (on Ubuntu x64 CI); other distributions and desktop environments were not individually verified.',
        steps: [
          'AppImage: download Crane-0.1.0-linux-x64.AppImage, make it executable and run it.',
          'DEB: download Crane-0.1.0-linux-x64.deb and install it with apt (or dpkg -i).',
          'After installing the DEB, start Crane from the application menu or run crane.',
          'Uninstall the DEB package with sudo apt remove crane when you no longer need it.',
        ],
        commands: [
          {
            label: 'AppImage · make executable and run',
            value: 'chmod +x Crane-0.1.0-linux-x64.AppImage\n./Crane-0.1.0-linux-x64.AppImage',
          },
          { label: 'DEB · install', value: 'sudo apt install ./Crane-0.1.0-linux-x64.deb' },
          { label: 'DEB · uninstall', value: 'sudo apt remove crane' },
        ],
        unsignedNotice:
          'The Linux packages are not distribution-signed. Some desktops need FUSE (libfuse2) to run an AppImage; if FUSE is unavailable, run ./Crane-0.1.0-linux-x64.AppImage --appimage-extract-and-run. The DEB declares its Electron runtime dependencies (GTK 3, NSS, X11 utilities and others) and installs them through apt. Only download Crane from this official page and check the SHA-256.',
        signedNotice:
          'This Linux package is distribution-signed. Only download Crane from the official website and check the published checksum.',
      },
    },
    releaseNotes: {
      title: 'Release notes',
      versionTitle: 'Crane 0.1.0',
      items: [
        'Coordinates the coding agents already on your machine inside an isolated Git worktree and preserves the full execution trail.',
        'Separates what the agent reports from tool verification, policy checks and your own acceptance.',
        'Windows x64, macOS Apple Silicon (ARM64) and Linux x64 (AppImage + DEB) builds are published together in this GitHub Release. All builds are unsigned; the macOS DMG is not notarized.',
        'Desktop usage analytics stay off by default and require explicit opt-in in Settings.',
      ],
      releaseLinkLabel: 'Open the GitHub Release',
    },
    verify: {
      title: 'Verify the downloaded file',
      body: 'Compare the file size and SHA-256 of the file you downloaded with the values published here. Each installer in this release has its own hash; SHA256SUMS.txt on the Release page lists all of them.',
      shaLabel: 'SHA-256',
      sizeLabel: 'File size',
      fileLabel: 'File',
      windowsCommand: 'Get-FileHash .\\Crane-Setup-0.1.0-win-x64.exe -Algorithm SHA256',
      macosCommand: 'shasum -a 256 Crane-0.1.0-macos-arm64.dmg',
      linuxCommand: 'sha256sum Crane-0.1.0-linux-x64.AppImage Crane-0.1.0-linux-x64.deb',
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        {
          question: 'What is Crane?',
          answer:
            'Crane is a local-first desktop workspace for coding agents. It runs the agents already installed on your machine inside an isolated Git worktree, recommends an agent for the task, keeps a visible execution record, runs an independent review, verifies the result and hands the delivery back to you for acceptance.',
        },
        {
          question: 'Which platforms are supported?',
          answer:
            'Crane 0.1.0 is published for Windows 10/11 x64 (EXE installer), macOS 14+ on Apple Silicon / ARM64 (DMG) and Linux x64 (AppImage and DEB for Debian / Ubuntu). Linux was built and smoke-verified on Ubuntu x64 CI; other distributions were not individually verified.',
        },
        {
          question: 'Does Crane support Intel Macs?',
          answer:
            'No. The 0.1.0 macOS build is ARM64 only (Apple Silicon). There is no Intel (x64) macOS build in this release, so do not install the ARM64 DMG on an Intel Mac.',
        },
        {
          question: 'How do I install Crane on Windows?',
          answer:
            'Download Crane-Setup-0.1.0-win-x64.exe, check its SHA-256, run the installer and follow the wizard. The installer is unsigned, so SmartScreen may warn about an unknown publisher; verify the hash and source first, then choose “More info → Run anyway” if you trust it.',
        },
        {
          question: 'How do I install Crane on macOS?',
          answer:
            'Download Crane-0.1.0-macos-arm64.dmg, check its SHA-256, open the disk image and drag Crane into Applications. Because the build is unsigned and not notarized, the first launch may be blocked by Gatekeeper: open System Settings → Privacy & Security and choose “Open Anyway” for Crane.',
        },
        {
          question: 'Why does macOS show a security warning?',
          answer:
            'The 0.1.0 macOS build is not signed with an Apple Developer ID and has not been notarized by Apple. macOS therefore cannot verify the developer automatically and may block the first launch. Confirm the SHA-256 and that the file came from this page; only allow this single app in System Settings → Privacy & Security. Do not disable Gatekeeper globally.',
        },
        {
          question: 'How do I run the Linux AppImage?',
          answer:
            'Make the file executable with chmod +x Crane-0.1.0-linux-x64.AppImage, then run ./Crane-0.1.0-linux-x64.AppImage. Some desktops require FUSE (libfuse2); if FUSE is missing, run ./Crane-0.1.0-linux-x64.AppImage --appimage-extract-and-run instead.',
        },
        {
          question: 'How do I install the DEB package?',
          answer:
            'Run sudo apt install ./Crane-0.1.0-linux-x64.deb (or sudo dpkg -i followed by sudo apt-get -f install if dependencies are missing). Start Crane from the application menu or run crane. Remove it with sudo apt remove crane.',
        },
        {
          question: 'How do I update Crane?',
          answer:
            'Crane 0.1.0 has no auto-updater. When a new version is published on this page, download the new installer for your platform, verify its SHA-256 and install it over the existing version. On Windows the installer keeps your local task data; on macOS replace the app in Applications.',
        },
        {
          question: 'How do I uninstall Crane?',
          answer:
            'Windows: uninstall Crane from Settings → Apps (or the Start menu). macOS: quit Crane and move it from Applications to the Trash. Linux DEB: run sudo apt remove crane. Uninstalling keeps your local task data directory by default; delete the Crane data directory manually if you also want to remove tasks, logs and settings.',
        },
        {
          question: 'Does Crane collect analytics?',
          answer:
            'Desktop analytics are off by default. Nothing is collected until you explicitly enable “Usage analytics” in Crane Settings; only allowlisted anonymous usage events are sent to PostHog EU, and you can turn it off at any time, which stops collection and clears the unsent local queue. Website analytics are also off until you allow them on this site.',
        },
        {
          question: 'Does Crane upload my prompts or source code?',
          answer:
            'Crane analytics never include prompts, task titles or descriptions, source code, diffs, file paths, repository URLs, agent output or credentials. Task data stays local in the Crane data directory. Code and task context only leave your machine when the coding agent or model service you configured sends them to its provider.',
        },
        {
          question: 'Where can I report bugs?',
          answer:
            'Use the feedback page on this site, which opens a prefilled GitHub Issue in the public crane-website repository, or open an Issue directly on GitHub. Do not paste secrets, private source code or full logs; redact them first.',
        },
      ],
    },
  },

  docs: {
    metaTitle: 'Crane Docs — Installation, Agent Setup and Task Lifecycle',
    metaDescription:
      'Crane 0.1.0 documentation: installation, system requirements, agent setup and compatibility, creating your first task, Builder/Reviewer, Review/Fix/Re-review, diff and delivery, troubleshooting, privacy and telemetry.',
    eyebrow: 'Documentation · 0.1.0',
    title: 'Get started with Crane',
    lead: 'Install Crane, connect the coding agent you already use, and complete your first verifiable delivery in minutes. This guide covers Crane 0.1.0 for Windows x64, macOS Apple Silicon (ARM64) and Linux x64.',
    tocLabel: 'On this page',
    versionNote:
      'Applies to Crane 0.1.0 · Windows x64, macOS Apple Silicon (ARM64) and Linux x64 builds are published in the GitHub Release. All builds are unsigned and the macOS DMG is not notarized; check the Download page for checksums and installation notes.',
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
        title: 'Install Crane on Windows, macOS or Linux',
        paragraphs: [
          'Crane 0.1.0 is published in one GitHub Release with installers for Windows 10/11 x64, macOS 14+ on Apple Silicon (ARM64) and Linux x64 (AppImage and DEB). All builds are unsigned and the macOS DMG is not notarized.',
          'Always download from the official Download page or GitHub Release, and verify the SHA-256 shown on the Download page before installing.',
        ],
        steps: [
          'Windows x64: download Crane-Setup-0.1.0-win-x64.exe, verify its SHA-256, then run the installer and follow the wizard. SmartScreen may warn about an unknown publisher because the build is unsigned; confirm the hash first and choose “More info → Run anyway” only if you trust it.',
          'macOS Apple Silicon: download Crane-0.1.0-macos-arm64.dmg, verify its SHA-256, open the disk image and drag Crane to Applications. If Gatekeeper blocks the first launch, open System Settings → Privacy & Security and choose “Open Anyway” for Crane. Intel Macs are not supported.',
          'Linux AppImage: download Crane-0.1.0-linux-x64.AppImage, make it executable and start it directly.',
          'Linux DEB: download Crane-0.1.0-linux-x64.deb and install it with apt; start Crane from the application menu or run crane.',
          'Launch Crane. The bundled local Host comes online automatically; you do not need Node.js, pnpm or Git just to start the app.',
          'Open Agent environment in the sidebar and click Re-check environment to confirm your local agents.',
        ],
        code: [
          {
            label: 'Windows PowerShell · SHA-256',
            value: 'Get-FileHash .\\Crane-Setup-0.1.0-win-x64.exe -Algorithm SHA256',
          },
          {
            label: 'macOS · SHA-256',
            value: 'shasum -a 256 Crane-0.1.0-macos-arm64.dmg',
          },
          {
            label: 'Linux · AppImage',
            value: 'chmod +x Crane-0.1.0-linux-x64.AppImage\n./Crane-0.1.0-linux-x64.AppImage',
          },
          {
            label: 'Linux · DEB',
            value: 'sudo apt install ./Crane-0.1.0-linux-x64.deb',
          },
        ],
        note: 'Installing a newer version over an existing one keeps your local task data directory. Uninstalling keeps user data by default. Do not disable system security protections or bypass organizational policy to run an unsigned build.',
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
          headers: ['Item', 'Minimum', '0.1.0 status'],
          rows: [
            ['OS', 'Windows 10 / 11 x64', 'Available — EXE installer'],
            [
              'macOS',
              'macOS 14+ ARM64 (Apple Silicon)',
              'Available — DMG (unsigned, not notarized; no Intel build)',
            ],
            [
              'Linux',
              'Linux x64 (Debian / Ubuntu)',
              'Available — AppImage + DEB (Ubuntu x64 CI verified)',
            ],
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
          'Install and sign in to your coding agent CLI in a terminal first so Crane can detect and invoke it. The agents verified end to end on real tasks for 0.1.0 are CodeBuddy CLI and Claude Code (scope in the compatibility table below).',
        ],
        steps: [
          'Install CodeBuddy CLI, Claude Code or another agent CLI you want to use, and sign in to its service in a terminal.',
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
          'Check the status label, not just whether a name appears in the list. This matrix separates 0.1.0 real-task verification from adapters that are present but unverified.',
        ],
        table: {
          headers: ['Agent', '0.1.0 status', 'Notes'],
          rows: [
            [
              'CodeBuddy CLI',
              'Verified (Windows x64)',
              'Used for the Phase 6.6 real development tasks (T1–T5) and the task-012 real execution, retry after failure and Host interruption recovery; requires local install and sign-in.',
            ],
            [
              'Claude Code',
              'Verified (Windows x64, selection & execution)',
              'Real end-to-end run on 2026-12-22 (WP-3A-05A): automatic recommendation → user confirmation → real execution fixed the bug and passed verification, delivery tool_verified; manual selection and persistence across Host restart also passed. Also served as reviewer and failover implementer in Phase 6.6 real tasks. Not re-run in the 0.1.0 packaged acceptance.',
            ],
            [
              'Codex CLI',
              'Experimental',
              'Adapter, detection and configuration exist; not part of 0.1.0 real-task acceptance.',
            ],
            [
              'CodeArts / MiniMax Code / Qoder / Cursor / Qwen Code / Trae / WorkBuddy',
              'Adapter present, unverified',
              'Available for exploration and feedback, but must not be treated as supported in 0.1.0.',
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
          'Do not run 0.1.0 on repositories with production secrets or personal data.',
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
        note: 'Security limitation you must know: Reviewer isolation is REVIEWER_SECURITY_PARTIAL in 0.1.0. OS-level sandboxing, Windows NTFS ACLs and container isolation are not implemented; the 0.1.0 build is intended for developers who review every delivery. Do not run it on repositories with highly sensitive secrets or untrusted content.',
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
              'Unsigned installer (possible in 0.1.0)',
              'Verify the source and any published SHA-256 first. If your environment does not allow unsigned installers, do not disable security software or bypass organizational policy; wait for a signed build.',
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
          'Website events: page_view, $pageview, hero_download_click, download_page_view, platform_recommended, platform_selected, download_click, docs_view, github_click, feedback_start, feedback_submit, language_switch. Platform events record only OS, architecture when reliably detected, version and availability status — never the full User-Agent or a device fingerprint.',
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
          'Can I use Claude Code, Codex or other agents? The agents verified end to end on real tasks are CodeBuddy CLI and Claude Code (Claude Code was verified on the agent selection and execution path and not re-run in the 0.1.0 packaged acceptance); Codex CLI is Experimental and the remaining adapters are unverified.',
          'Why does Windows warn about an unknown publisher? An unsigned 0.1.0 installer has no publisher code-signing certificate; verify the source and the published SHA-256 before deciding to run it.',
          'Is macOS supported? Yes, for Apple Silicon (ARM64) Macs only, as an unsigned and not-notarized DMG; Intel Macs are not supported. Check the Download page for the Gatekeeper notice and installation steps.',
          'Does Crane auto-merge to main or auto-update? No. Accepting a delivery does not auto-merge; 0.1.0 has no auto-updater, and upgrades install over the previous version while keeping user data.',
        ],
        links: [{ label: 'Tell us what happened', href: '/feedback' }],
      },
    ],
  },

  feedback: {
    metaTitle: 'Feedback — Crane 0.1.0',
    metaDescription:
      'Report a bug, request a feature or agent integration, or send general feedback for Crane 0.1.0. The form submits through public GitHub Issues; diagnostics are never uploaded automatically.',
    eyebrow: 'FEEDBACK · BETA 0.1',
    title: 'Send feedback',
    lead: '0.1.0 is driven by real usage feedback. This static page collects nothing in the background: when you finish the form it opens a prefilled GitHub Issue in a new tab for you to confirm and submit.',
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
    updatedValue: '2026-12-30',
    consentTitle: 'Website analytics choice',
    consentBody:
      'Website analytics are off by default and no event is sent to any analytics platform before you explicitly allow it. This release uses PostHog Cloud EU as its only website analytics platform. You can change this choice at any time here; declining or withdrawing clears the anonymous id, session id and attribution stored in your browser.',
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
              'page_view, $pageview, hero_download_click, download_page_view, platform_recommended, platform_selected, download_click, docs_view, github_click, feedback_start, feedback_submit, language_switch',
              'page, locale, platform, architecture, availability_status, version, app_version, campaign, referrer, placement, feedback_type, artifact, event_id, $session_id, $pathname, $host',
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
          'Website analytics in this release uses PostHog Cloud EU only; the Baidu Analytics adapter is retained but not enabled and receives no data. 0.1.0 has no other third-party analytics SDKs, ad services or data brokers.',
        ],
      },
      {
        id: 'data-retention',
        title: '5. Data Retention Policy',
        bullets: [
          'Local data: tasks, logs, SQLite and worktree metadata stay in your data directory until you delete them; uninstalling Crane keeps the user data directory by default for upgrades and recovery.',
          'Website anonymous id and attribution: anonymous id and attribution are stored only in your browser localStorage, attribution expires after 90 days; the anonymous session id is stored only in sessionStorage and ends when the tab closes; all are cleared immediately when consent is withdrawn.',
          'Server-side analytics events: retained according to your PostHog project settings; if no project is configured there is no server-side data.',
          'GitHub Issues: publicly visible on the repository unless deleted by you or a maintainer.',
        ],
      },
      {
        id: 'your-controls',
        title: '6. Your Controls: View, Disable, Delete',
        bullets: [
          'Disable desktop telemetry: open Crane → Settings → Usage Analytics and turn the toggle off; no further events are produced or sent.',
          'Withdraw website consent: use “Decline / withdraw” at the top of this page to clear the anonymous id, session id and attribution.',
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
