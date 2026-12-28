import type { SiteContent } from './types';

const productImage = (name: string, width = 1440, height = 900) => ({
  src: `/images/product/en-${name}-1440.webp`,
  srcSet: `/images/product/en-${name}-800.webp 800w, /images/product/en-${name}-1440.webp 1440w`,
  width,
  height,
});

export const en: SiteContent = {
  meta: {
    title: 'Crane — Put your agents to work as one',
    description:
      'Crane is a local-first task execution and delivery verification layer for coding agents. Start with one verified agent and keep task intent, execution, recovery and evidence connected.',
    ogTitle: 'Crane — Put your agents to work as one',
    ogDescription:
      'Start with the coding agent you already use. Crane connects task intent, execution context, recovery and verification evidence around one task.',
    keywords: [
      'Crane',
      'coding agents',
      'task execution',
      'delivery verification',
      'agent handoff',
      'local-first',
      'AI-native development',
    ],
  },

  nav: {
    skipToContent: 'Skip to content',
    mainNavLabel: 'Main navigation',
    languageLabel: 'Change language',
    openMenuLabel: 'Open navigation menu',
    closeMenuLabel: 'Close navigation menu',
    links: [
      { label: 'Product', href: '#product' },
      { label: 'How it works', href: '#workflow' },
      { label: 'Docs', href: '/docs' },
      { label: 'FAQ', href: '#faq' },
    ],
    cta: { label: 'Download', href: '/download' },
  },

  hero: {
    eyebrow: 'Local-first · Task execution & delivery verification for coding agents',
    titleLines: ['Put your agents', 'to work as one.'],
    accentLine: 1,
    category: 'Write the goal once. Let Crane handle the rest.',
    description:
      'Crane runs the coding agents already on your machine inside an isolated workspace, keeps the execution trail, verifies the result, and leaves final approval to you.',
    statusLine: 'v0.1.0 released · Windows · macOS · Linux',
    windowsLabel: 'Windows x64',
    macosLabel: 'macOS ARM64',
    macosPendingLabel: 'macOS ARM64 · Coming soon',
    linuxLabel: 'Linux x64',
    primaryCta: { label: 'Download Crane 0.1.0', href: '/download' },
    secondaryCta: { label: 'Read the docs', href: '/docs' },
    tabs: [
      {
        id: 'workbench',
        label: '01 Workbench',
        source: 'Crane Desktop · Windows',
        alt: 'Crane Desktop workbench in English: describe the goal in natural language, choose the repository and execution strategy, then analyze and recommend an agent.',
        ...productImage('light-workbench'),
      },
      {
        id: 'execution',
        label: '02 Execution',
        source: 'Crane Desktop · Windows',
        alt: 'Crane Desktop execution workspace in English: completed phase timeline, isolated worktree, delivery status and human-acceptance step.',
        ...productImage('light-run'),
      },
      {
        id: 'delivery',
        label: '03 Delivery',
        source: 'Crane Desktop · Windows',
        alt: 'Crane Desktop delivery verification in English: verified code changes, passed tool verification, and human acceptance shown as separate evidence layers.',
        ...productImage('light-delivery'),
      },
    ],
    realShot: {
      ...productImage('light-delivery'),
      alt: 'Crane Desktop delivery verification: changed files, tool verification and layered evidence states.',
      caption: 'Crane Desktop · Windows',
    },
    proofPoints: ['Task-centric', 'Recoverable execution', 'Evidence-based delivery'],
    visual: {
      title: 'From intent to outcome · Execution chain',
      badge: 'EXECUTION MODEL',
      note: 'Conceptual model · not live data',
      goal: {
        label: 'USER GOAL',
        text: 'Deliver a cross-module change and verify the critical paths',
      },
      stages: [
        {
          index: '01',
          meta: '01 · DEFINE',
          tag: 'DEFINE',
          title: 'Define goal & boundaries',
          detail: 'Set the repository, permissions, quality bar and acceptance criteria',
        },
        {
          index: '02',
          meta: '02 · ISOLATE',
          tag: 'ISOLATE',
          title: 'Create an isolated workspace',
          detail: 'Start from a recorded baseline in its own Git worktree',
        },
        {
          index: '03',
          meta: '03 · EXECUTE',
          tag: 'EXECUTE',
          title: 'Execute, recover & hand off',
          detail: 'Preserve state and continue by policy when things break',
        },
        {
          index: '04',
          meta: '04 · VERIFY',
          tag: 'VERIFY',
          title: 'Verify & deliver evidence',
          detail: 'Run independent checks and leave the final decision to you',
        },
      ],
      footer: {
        title: 'In one task, the essential context stays connected',
        items: ['Goal & constraints', 'Execution history', 'Changes & verification'],
      },
    },
  },

  proof: {
    label: 'Current release',
    items: [
      { title: '0.1.0', detail: 'Windows · macOS · Linux desktop', icon: 'task' },
      { title: 'Local host + SQLite', detail: 'Task state stays on your machine', icon: 'handoff' },
      { title: 'Git worktree isolation', detail: 'Main branch untouched', icon: 'trace' },
      {
        title: 'Deterministic evidence',
        detail: 'Diff, tests & review, layer by layer',
        icon: 'evidence',
      },
    ],
  },

  problem: {
    titleLines: ['More agents should not mean more coordination.'],
    lead: 'Each agent starts a new session, with its own context and its own idea of done. You end up choosing tools, pasting history, handling rate limits, and checking the diff yourself.',
    todayLabel: 'Without a task layer',
    todayItems: [
      'Repeat the goal, constraints and history in every new session',
      'Move context by copying chat logs between tools',
      'Live with rate limits or crashes that erase the trail of work',
      'Trust an agent report and re-check the diff yourself',
    ],
    withCraneLabel: 'With Crane',
    withCraneItems: [
      'One task object holds the goal, acceptance criteria and history',
      'Structured handoff packages carry task state to the next executor',
      'Run state, events and checkpoints survive interruption',
      'Agent claims, tool verification and human acceptance stay separate',
    ],
  },

  agents: {
    titleLines: ['Start with the coding agent you already use.'],
    lead: 'Crane does not train a model or ask you to replace your tools. It sits above your coding agents: prove one verified integration end to end, then expand to model profiles and cross-agent handoffs as your workflow grows.',
    tableCaption: 'Execution & verification capabilities',
    headers: ['Capability', 'State', 'What it means'],
    rows: [
      {
        name: 'End-to-end task execution',
        state: 'Verified on real tasks',
        tone: 'ok',
        detail:
          'Real end-to-end verification covers CodeBuddy CLI (real development tasks, retry and recovery) and Claude Code (selection, execution and verification).',
      },
      {
        name: 'Independent review & failover',
        state: 'Verified on real tasks',
        tone: 'ok',
        detail:
          'Builder and Reviewer use different providers; on failure Crane switches or resumes only the interrupted node.',
      },
      {
        name: 'Adding new agents',
        state: 'Verified by contract',
        tone: 'pending',
        detail:
          'An adapter enters the candidate pool only after passing the shared contract suite — no unverified support counts.',
      },
    ],
    guardsTitle: 'Execution boundaries',
    guards: [
      {
        title: 'Capability and constraints first',
        detail:
          'Meet capability, quality, security, permission and deadline requirements before optimizing resources.',
      },
      {
        title: 'Keep the process visible',
        detail:
          'Execution activity, changes and exceptions return to the task context instead of a one-line summary.',
      },
      {
        title: 'High-risk operations are gated',
        detail:
          'Push, merge, credential access and system installs are governed by policy, never decided by the agent alone.',
      },
      {
        title: 'Humans keep the final say',
        detail: 'An agent reporting success does not mean the task is verified or accepted.',
      },
    ],
  },

  product: {
    kicker: 'THE PRODUCT',
    titleLines: ['Not another chat window.', 'The place where the task actually lives.'],
    lead: 'See the workbench, agent environments, execution activity, changes and verification in one continuous task context. Not just what an agent said — where the work actually stands.',
    previewBadge: 'Actual interface',
    previewNote:
      'Captured from real Crane Desktop 0.1.0 runs along one task flow: state the goal, follow execution, verify delivery.',
    screens: [
      {
        id: 'workbench',
        index: '01',
        eyebrow: 'WORKBENCH',
        title: 'One sentence of intent instead of a chain of instructions',
        body: 'Describe the goal in natural language, pick a local agent and strategy boundary, then click Confirm and launch. Attention moves from operating tools back to the outcome.',
        source: 'Crane Desktop · Windows',
        image: {
          ...productImage('light-workbench'),
          alt: 'Crane Desktop workbench: goal composer, local agent candidates and strategy selection.',
        },
      },
      {
        id: 'execution',
        index: '02',
        eyebrow: 'EXECUTION WORKSPACE',
        title: 'Every run leaves a process you can read',
        body: 'The execution workspace threads intent, routing rationale, the isolated worktree, context handoffs and verification into one timeline, with boundaries kept beside it.',
        source: 'Crane Desktop · Windows',
        image: {
          ...productImage('light-run'),
          alt: 'Crane Desktop execution process: flow, timeline and boundaries.',
        },
      },
      {
        id: 'delivery',
        index: '03',
        eyebrow: 'DELIVERY',
        title: 'Delivery is four layers of evidence, not one green light',
        body: 'Code changes, tool verification, independent review and human acceptance are shown separately. A check that did not pass shows as not passed.',
        source: 'Crane Desktop · Windows',
        image: {
          ...productImage('light-delivery'),
          alt: 'Crane Desktop delivery verification: changed files and layered evidence.',
        },
      },
    ],
  },

  advantages: {
    kicker: 'WHY CRANE',
    titleLines: ['The advantage is not more agents.', 'It is order in complex work.'],
    lead: 'As agents multiply, what becomes scarce is task context, execution coordination and trustworthy delivery. Crane moves attention from “which agent do I operate?” back to “is this done?”',
    visualLabels: {
      task: 'Goal · acceptance',
      run: 'Execution · recovery',
      attempt: 'One agent attempt',
      taskNote: 'One task context',
      handoffNote: 'Task state, not a chat log',
      recoveryNote: 'Failure detected, the work kept',
      states: {
        recorded: 'Recorded',
        verified: 'Independent run',
        policy: 'By policy',
        human: 'Human decides',
      },
    },
    items: [
      {
        index: '01',
        tag: 'TASK-CENTRIC',
        title: 'Organized around the task, not the tool',
        pain: {
          label: 'Without a task layer',
          text: 'Every new tool or session means explaining the goal, constraints and history again. The work is scattered across chat logs, so nobody can say where it actually stands.',
        },
        approach: {
          label: 'What Crane does',
          text: 'The task becomes a first-class object: a Task states the goal and acceptance criteria, a Run records one complete execution and recovery cycle, an Attempt records one agent try.',
        },
        mechanism: {
          label: 'Mechanism',
          items: [
            'Task / Run / Attempt as the task model',
            'Workspace, environment, events and changes attached to the same task',
            'Later execution and delivery build on that same task context',
          ],
        },
        outcome: {
          label: 'What you get',
          text: 'You stop keeping “where did we leave this?” in your head and inspect the task state and evidence instead.',
        },
        visual: 'task-model',
      },
      {
        index: '02',
        tag: 'RECOVERABLE EXECUTION',
        title: 'When execution breaks, the task does not vanish',
        pain: {
          label: 'Without a task layer',
          text: 'Rate limits, crashes or exhausted quota interrupt the work. You do not know which edits can stay, or whether a rerun will overwrite what was already done.',
        },
        approach: {
          label: 'What Crane does',
          text: 'Run state, events and checkpoints are persisted. Interruptions are detected rather than silently re-executed, and completed work stays in the isolated worktree.',
        },
        mechanism: {
          label: 'Mechanism',
          items: [
            'An explicit state machine plus an append-only event log',
            'Policy-based handling: retry, re-route or ask a human',
            'Git worktree isolation keeps the main branch untouched',
          ],
        },
        outcome: {
          label: 'What you get',
          text: 'When something fails you know where it stopped and where to continue, instead of restarting from the brief.',
        },
        visual: 'recovery',
      },
      {
        index: '03',
        tag: 'EVIDENCE-BASED DELIVERY',
        title: 'From “it says it is done” to “I can inspect it”',
        pain: {
          label: 'Without a task layer',
          text: 'An agent reports success, yet you still have to go back to the IDE to check whether tests ran, whether the change stayed in scope and whether the requirement was really covered.',
        },
        approach: {
          label: 'What Crane does',
          text: 'Delivery is split into evidence layers: the agent report is only a claim, tool verification comes from tests and diffs run independently, and human acceptance remains a separate decision.',
        },
        mechanism: {
          label: 'Mechanism',
          items: [
            'Allowlisted tests and type checks run inside the isolated worktree',
            'Real git diffs and untracked files are shown separately',
            'Evidence layers are labelled; a failed check never renders as a pass',
          ],
        },
        outcome: {
          label: 'What you get',
          text: 'Review the evidence first, then decide to accept, rework or reject.',
        },
        visual: 'evidence',
      },
    ],
  },

  workflow: {
    kicker: 'HOW A TASK MOVES',
    titleLines: ['From one stated goal', 'to a delivery you can inspect.'],
    lead: 'Crane organizes the execution chain around the task. It does not replace agent expertise; it helps those capabilities work together under clear constraints.',
    steps: [
      {
        index: '01',
        title: 'Define the goal and acceptance criteria',
        body: 'State what needs to be done, which repository it runs in and what counts as done. Constraints and acceptance criteria enter the task context from the start.',
        status: 'implemented',
        statusLabel: 'Define',
      },
      {
        index: '02',
        title: 'Create an isolated workspace',
        body: 'Read repository and branch state, create an isolated Git worktree from a recorded baseline and keep the main branch clean.',
        status: 'implemented',
        statusLabel: 'Isolate',
      },
      {
        index: '03',
        title: 'Execute, recover and hand off',
        body: 'Run under capability, permission and quality constraints. Events are recorded continuously; on interruption Crane preserves state and carries structured task context forward.',
        status: 'implemented',
        statusLabel: 'Execute',
      },
      {
        index: '04',
        title: 'Verify and deliver with evidence',
        body: 'Run allowlisted tests and builds independently, collect the real diff, and keep agent claims, tool verification and human acceptance separate for your decision.',
        status: 'implemented',
        statusLabel: 'Deliver',
      },
    ],
    statusLegend: {
      label: 'Execution chain',
      implemented: 'Implemented',
      partial: 'Partial',
      direction: 'Direction',
    },
    disclaimer:
      'You set the goal and boundaries. Crane keeps the execution chain traceable, recoverable and inspectable. See the Download page and docs for current platform coverage and release boundaries.',
    screenshotAlt:
      'Crane Desktop execution process: six-stage flow, event timeline and boundaries.',
    screenshotCaption: 'Crane Desktop · Windows',
  },

  trust: {
    kicker: 'CONTROL & TRUST',
    titleLines: ['The builder should not be the only judge.'],
    lead: 'Crane separates execution from review. The Builder edits in an isolated worktree; an independent Reviewer from a different provider inspects a read-only snapshot. A Reviewer PASS is independent review, not your acceptance.',
    guards: {
      title: 'Execution boundaries',
      lead: 'Constraints are set before work begins, so automation stays governable.',
      items: [
        {
          title: 'Capability and constraints first',
          detail:
            'Meet capability, quality, security, permission and deadline requirements before optimizing resources.',
        },
        {
          title: 'Keep the process visible',
          detail:
            'Execution activity, changes and exceptions return to the task context instead of a one-line summary.',
        },
        {
          title: 'High-risk operations are gated',
          detail:
            'Push, merge, credential access and system installs are governed by policy, never decided by the agent alone.',
        },
        {
          title: 'Humans keep the final say',
          detail: 'An agent reporting success does not mean the task is verified or accepted.',
        },
      ],
    },
    layers: {
      title: 'Delivery evidence layers',
      lead: 'Different states mean different strength of evidence. A model’s own account is not presented as objective fact.',
      headers: ['Layer', 'Meaning'],
      items: [
        {
          key: 'AGENT REPORTED',
          label: 'Agent reported',
          detail:
            'The executor’s own account of the result, recorded as process context rather than a pass condition.',
          state: 'recorded',
          stateLabel: 'Recorded only',
        },
        {
          key: 'TOOL VERIFIED',
          label: 'Tool verified',
          detail: 'Supported by tests, type checks, builds and the real diff, run independently.',
          state: 'verified',
          stateLabel: 'Independent run',
        },
        {
          key: 'POLICY PASSED',
          label: 'Policy passed',
          detail: 'Whether permissions, budget and operational boundaries were respected.',
          state: 'partial',
          stateLabel: 'Policy applied',
        },
        {
          key: 'HUMAN ACCEPTED',
          label: 'Human accepted',
          detail:
            'The decision you make after reviewing the diff and the evidence. The final call stays with you.',
          state: 'pending',
          stateLabel: 'Your decision',
        },
      ],
      footer:
        'The delivery page shows these four states separately. A check that did not pass is never presented as a pass.',
      securityNotice:
        '0.1.0 reviewer isolation is REVIEWER_SECURITY_PARTIAL. See the Download page and docs for the full capability boundary and verification scope.',
    },
    localFirst: {
      title: 'Your machine is the workspace.',
      body: 'Local-first does not mean code never reaches a model API. Here is the exact boundary.',
      keepsLocal: 'Stays on your machine',
      leavesService: 'Leaves only when you connect a service',
      keepsItems: [
        'Task state and append-only event log (SQLite)',
        'Isolated git worktrees and baseline snapshots',
        'Reviewer snapshot materialized from Git blobs',
      ],
      leavesItems: [
        'Code and task context sent to the coding agent or model provider you configure',
        'Authentication and request data governed by that provider’s terms',
      ],
    },
    realEvidence: {
      badge: 'Actual interface',
      title: 'Every layer of evidence, in one view',
      body: 'From changed files and tool verification to independent review and human acceptance, each layer has a clear source — an agent’s own claim is never dressed up as objective proof.',
      items: [
        {
          eyebrow: 'DELIVERY EVIDENCE',
          caption:
            'Changed files, tool verification and four evidence layers are shown separately, with clear provenance.',
          alt: 'Crane Desktop delivery verification: changed files, tool verification and layered evidence states.',
          ...productImage('light-delivery'),
        },
      ],
    },
  },

  faq: {
    kicker: 'FAQ',
    titleLines: ['A few things', 'you may want to know.'],
    lead: 'If your question is not answered here, the docs cover the full workflow and the feedback page is open for questions.',
    items: [
      {
        question: 'What is Crane?',
        answer:
          'Crane is a local-first task execution and delivery verification layer for coding agents. You describe the goal and set boundaries such as repository, permissions, quality and deadlines; Crane organizes the coding agents already installed on your machine, records execution and handoffs, and keeps changes and verification evidence attached to the same task.',
      },
      {
        question: 'Is Crane a new coding agent?',
        answer:
          'No. Crane does not train its own model and does not replace executors such as CodeBuddy, Claude Code or Codex. It sits above them and owns task modelling, execution orchestration, context handoff, failure recovery and delivery verification.',
      },
      {
        question: 'How does Crane relate to tools like CodeBuddy, Claude Code or Codex?',
        answer:
          'They are executors; Crane is the organizer. Existing agents keep doing what they are good at, while Crane connects goal, execution state, recovery and delivery evidence to one task. A new agent enters the candidate pool only after its adapter passes Crane’s contract suite.',
      },
      {
        question: 'Why is Crane needed if I already have agents?',
        answer:
          'Once someone uses multiple agents or sessions, the coordination cost lands back on the person: choosing a tool, moving context, handling rate limits and crashes, then checking the diff. Crane moves those duties into the task layer so the focus returns to whether the work is actually delivered.',
      },
      {
        question: 'How does Crane organize execution and review?',
        answer:
          'A Task ties together runs, attempts and events in an isolated Git worktree. Builder and Reviewer are separate roles served by different providers, and interruptions are handled by policy: retry, switch or ask a human. Crane never silently re-runs a task that already produced changes.',
      },
      {
        question: 'What happens when an agent fails?',
        answer:
          'Crane detects interruptions and failures, keeps run state and the working tree in the isolated worktree, and applies a policy: retry, switch executor or ask a human.',
      },
      {
        question: 'Does Crane complete development work fully autonomously?',
        answer:
          'You set the goal, repository and permission boundaries. Crane organizes execution and preserves full evidence; high-risk operations are governed by policy, and the final decision to accept a delivery remains yours.',
      },
      {
        question: 'Where is my code and data processed?',
        answer:
          'Crane’s local host manages task state, the event log and isolated worktrees on your machine. When you connect a third-party agent or model service, the relevant code and context are sent to that service under its own terms. Local-first does not mean code never leaves your machine; actual data flows depend on the services and configuration you choose.',
      },
      {
        question: 'Which platforms does Crane support?',
        answer:
          'Crane 0.1.0 is published for Windows 10/11 x64, macOS 14+ on Apple Silicon (ARM64) and Linux x64 (AppImage and DEB). Linux was built and smoke-verified on Ubuntu x64 CI; all installers are unsigned and the macOS DMG is not notarized. See the Download page for installation steps and checksums.',
      },
      {
        question: 'Where can I download Crane or get started?',
        answer:
          'Open the Download page, choose your operating system and download the 0.1.0 installer. File sizes, SHA-256 checksums and installation steps are published on the Download page and the GitHub Release page. The documentation covers setup and the complete task workflow.',
      },
    ],
  },

  closing: {
    kicker: 'GET STARTED',
    titleLines: ['Start with Crane 0.1.0.'],
    body: 'Windows x64, macOS Apple Silicon (ARM64) and Linux x64 installers are now published in the GitHub Release. The Download page provides version details, installation steps and SHA-256 checksums.',
    primaryCta: { label: 'Open Download page', href: '/download' },
    secondaryCta: { label: 'Read the docs', href: '/docs' },
    note: 'v0.1.0 · Windows · macOS · Linux · Local host + SQLite',
  },

  footer: {
    tagline: 'Put your agents to work as one.',
    categoryLines: [
      'A local-first task execution and delivery verification layer',
      'for coding agents',
    ],
    comingSoon: 'Coming soon',
    columns: [
      {
        title: 'Product',
        links: [
          { label: 'Product interface', href: '#product' },
          { label: 'Agents & boundaries', href: '#agents' },
          { label: 'How it works', href: '#workflow' },
          { label: 'Trust & control', href: '#trust' },
        ],
      },
      {
        title: 'Resources',
        links: [
          { label: 'FAQ', href: '#faq' },
          { label: 'Documentation', href: '/docs' },
          { label: 'Download', href: '/download' },
          {
            label: 'Release notes',
            href: 'https://github.com/drake-yuan/crane-website/releases/tag/v0.1.0',
          },
          { label: 'Feedback', href: '/feedback' },
          { label: 'GitHub', href: 'https://github.com/drake-yuan/crane-website' },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Privacy & telemetry', href: '/privacy' },
          { label: 'Terms of service', href: null },
        ],
      },
    ],
    copyright: '© 2026 Crane. All rights reserved.',
    boundary:
      'Crane is a task execution and agent coordination layer, not a new underlying coding agent. You set the goal and boundaries; Crane keeps the work traceable, recoverable and inspectable.',
    socialLabel: 'Community and repository',
  },
};
