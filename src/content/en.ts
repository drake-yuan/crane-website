import type { SiteContent } from './types';

const productImage = (name: string, width = 1600, height = 1192) => ({
  src: `/images/product/${name}-1600.webp`,
  srcSet: `/images/product/${name}-800.webp 800w, /images/product/${name}-1600.webp 1600w`,
  width,
  height,
});

export const en: SiteContent = {
  meta: {
    title: 'Crane — Put your agents to work as one',
    description:
      'Crane is a local-first agent task execution and coordination platform for AI-native software development. It organizes the coding agents you already use around tasks, handoffs, recovery and verification.',
    ogTitle: 'Crane — Put your agents to work as one',
    ogDescription:
      'Crane connects the agents you already use around one task: execution, context handoffs, failure recovery and evidence-based delivery.',
    keywords: [
      'Crane',
      'AI-native development',
      'coding agent orchestration',
      'agent task execution',
      'local-first',
      'agent handoff',
      'evidence-based delivery',
      'AI software engineering',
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
      { label: 'Why Crane', href: '#advantages' },
      { label: 'How it works', href: '#workflow' },
      { label: 'Docs', href: '/docs' },
      { label: 'FAQ', href: '#faq' },
    ],
    cta: { label: 'Download', href: '/download' },
  },

  hero: {
    eyebrow: 'Local-first · Task execution and agent coordination',
    titleLines: ['Put your agents', 'to work as one.'],
    accentLine: 1,
    category:
      'A local-first agent task execution and coordination platform for AI-native software development.',
    description:
      'From task intent and execution handoffs to verification and delivery, Crane brings the agents you already use into a more coordinated, inspectable software workflow.',
    primaryCta: { label: 'Download Crane (Windows)', href: '/download' },
    secondaryCta: { label: 'Read the docs', href: '/docs' },
    realShot: {
      src: '/images/product/real/agents-real-800.webp',
      srcSet:
        '/images/product/real/agents-real-800.webp 800w, /images/product/real/agents-real-1600.webp 1600w',
      width: 1600,
      height: 1171,
      alt: 'Real Host screenshot of Crane Desktop Agents page showing detected agents and capability verification states.',
      caption: 'Real Host screenshot · Agents (demo repo, run by mock executor)',
    },
    proofPoints: ['Task-centric', 'Handoff-ready context', 'Inspectable delivery'],
    visual: {
      title: 'From intent to outcome · Execution flow',
      badge: 'EXECUTION MODEL',
      note: 'Conceptual model · not live data',
      goal: {
        label: 'USER GOAL',
        text: 'Deliver a cross-module change and verify the critical paths',
      },
      stages: [
        {
          index: '01',
          meta: '01 · UNDERSTAND',
          tag: 'DEFINE',
          title: 'Understand intent and constraints',
          detail: 'Set the workspace, scope, permission boundaries and acceptance criteria',
        },
        {
          index: '02',
          meta: '02 · COORDINATE',
          tag: 'COORDINATE',
          title: 'Organize agents and environments',
          detail: 'Choose an execution path by capability, permissions and quality needs',
        },
        {
          index: '03',
          meta: '03 · EXECUTE',
          tag: 'EXECUTE',
          title: 'Execute and hand off context',
          detail: 'Keep events, changes and the handoff information that matters',
        },
        {
          index: '04',
          meta: '04 · VERIFY',
          tag: 'VERIFY',
          title: 'Inspect evidence and deliver',
          detail: 'Make verification results and human acceptance visible',
        },
      ],
      footer: {
        title: 'In one task, the essential context stays connected',
        items: ['Goal & constraints', 'Execution history', 'Changes & verification'],
      },
    },
  },

  proof: {
    label: 'Four principles behind Crane',
    items: [
      {
        title: 'Task-driven',
        detail: 'Organize around outcomes instead of switching tools',
        icon: 'task',
      },
      {
        title: 'Cross-agent coordination',
        detail: 'Connect the capabilities you have without replacing them',
        icon: 'handoff',
      },
      {
        title: 'Traceable process',
        detail: 'Tasks, runs, events and changes form one continuous context',
        icon: 'trace',
      },
      {
        title: 'Evidence-led delivery',
        detail: 'Separate agent claims, tool verification and human acceptance',
        icon: 'evidence',
      },
    ],
  },

  product: {
    kicker: 'THE PRODUCT',
    titleLines: ['Not another chat window.', 'The place where the task actually lives.'],
    lead: 'See the workbench, agent environments, execution activity, changes and verification in one continuous task context. Not just what an agent said — where the work actually stands.',
    previewBadge: 'Design preview',
    previewNote:
      'The interfaces below come from the Crane Desktop V3.1 high-fidelity design. Tasks, events and commands inside them are sample design data, not live execution results. Real runtime screenshots appear in the “Trust & control” section.',
    screens: [
      {
        id: 'workbench',
        index: '01',
        eyebrow: 'WORKBENCH',
        title: 'One sentence of intent instead of a chain of instructions',
        body: 'Describe the goal in natural language, pick the repository and the strategy boundary, and hand it to Crane. You no longer have to decide which agent to drive first — attention moves from operating tools back to the outcome.',
        source: 'V3.1 high-fidelity design · sample data',
        image: {
          ...productImage('workbench'),
          alt: 'Crane Desktop workbench: a natural-language goal composer with repository and strategy selection, plus active work and agent overview cards.',
        },
      },
      {
        id: 'agents',
        index: '02',
        eyebrow: 'AGENT ENVIRONMENT',
        title: 'Capability counts only when it can be proven',
        body: 'Agent environment does not just count installations. It records discovery, executability, authentication and capability verification for each executor. Unverified capability is not treated as a candidate.',
        source: 'V3.1 high-fidelity design · sample data',
        image: {
          ...productImage('agent-environment'),
          alt: 'Crane Desktop agent environment: discovered coding agents on this machine with version, integration type and capability verification states.',
        },
      },
      {
        id: 'execution',
        index: '03',
        eyebrow: 'EXECUTION WORKSPACE',
        title: 'Every run leaves a process you can read',
        body: 'The execution workspace threads intent, routing rationale, the isolated worktree, context handoffs and verification into one timeline, with the boundaries and evidence state of that attempt kept beside it.',
        source: 'V3.1 high-fidelity design · sample data',
        image: {
          ...productImage('execution-workspace'),
          alt: 'Crane Desktop execution detail: execution stages, event timeline, context and handoff entries, and side panels for executor, boundaries and evidence.',
        },
      },
      {
        id: 'delivery',
        index: '04',
        eyebrow: 'DELIVERY',
        title: 'Delivery is four layers of evidence, not one green light',
        body: 'Code changes, tool verification, independent review and human acceptance are shown separately. A check that did not pass shows as not passed; a state that is not built yet says so.',
        source: 'V3.1 high-fidelity design · sample data',
        image: {
          ...productImage('delivery'),
          alt: 'Crane Desktop delivery page: changed files, verification results, review state and the human acceptance entry point, with layered evidence notes.',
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
        tag: 'TASK-CENTRIC EXECUTION',
        title: 'Organized around the task, not the tool',
        pain: {
          label: 'Today',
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
        tag: 'CROSS-AGENT HANDOFF',
        title: 'Hand off task state, not a pasted conversation',
        pain: {
          label: 'Today',
          text: 'Switching agents means explaining everything again. Copying the previous conversation to the next tool feels like a handoff, but it is only text moved across.',
        },
        approach: {
          label: 'What Crane does',
          text: 'Handoff happens through a structured handoff package: goal and acceptance criteria, completed and remaining work, changed files, test results, repository state and known issues.',
        },
        mechanism: {
          label: 'Mechanism',
          items: [
            'Versioned handoff packages tied to a specific execution',
            'The next agent continues in the same isolated worktree',
            'Only Crane-owned task facts are handed over — vendor session internals are not claimed',
          ],
        },
        outcome: {
          label: 'What you get',
          text: 'Less repeated explanation, and a structured task state instead of scattered conversation fragments.',
        },
        visual: 'handoff',
      },
      {
        index: '03',
        tag: 'RECOVERY & CONTINUITY',
        title: 'When execution breaks, the task does not vanish',
        pain: {
          label: 'Today',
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
        index: '04',
        tag: 'EVIDENCE-BASED DELIVERY',
        title: 'From “it says it is done” to “I can inspect it”',
        pain: {
          label: 'Today',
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
    kicker: 'HOW IT WORKS',
    titleLines: ['From one stated goal', 'to a delivery you can inspect.'],
    lead: 'Crane organizes the execution chain around the task. It does not replace agent expertise; it helps those capabilities work together with more structure.',
    steps: [
      {
        index: '01',
        title: 'Define the goal and acceptance criteria',
        body: 'State what needs to be done, which repository it runs in and what counts as done. Constraints and acceptance criteria enter the task context from the start.',
        status: 'implemented',
        statusLabel: 'Implemented',
      },
      {
        index: '02',
        title: 'Understand the project context',
        body: 'Read repository and branch state, prepare execution in an isolated worktree and keep the baseline for later comparison.',
        status: 'implemented',
        statusLabel: 'Implemented',
      },
      {
        index: '03',
        title: 'Organize agents and environments',
        body: 'Filter candidates by capability registry and hard constraints such as permissions, quality and deadlines. Dynamic routing is still being validated: rules first, with explainable choices.',
        status: 'partial',
        statusLabel: 'Partial',
      },
      {
        index: '04',
        title: 'Execute and hand off context',
        body: 'Run inside the isolated worktree while events are recorded, then produce a structured handoff package for the next agent.',
        status: 'implemented',
        statusLabel: 'Implemented',
      },
      {
        index: '05',
        title: 'Verify the result',
        body: 'Run allowlisted tests, type checks and builds independently, and collect the real diff. Independent review is still being completed and is not available for every task.',
        status: 'partial',
        statusLabel: 'Partial',
      },
      {
        index: '06',
        title: 'Deliver with evidence',
        body: 'Assemble changes, verification results, unresolved risks and usage into a delivery report. Persistence of human acceptance and the approval inbox are still in development.',
        status: 'partial',
        statusLabel: 'In development',
      },
    ],
    statusLegend: {
      label: 'Current state',
      implemented: 'Implemented',
      partial: 'Partial',
      direction: 'Direction',
    },
    disclaimer:
      'This is not a fully automatic pipeline. The labels above describe the current engineering state: implemented steps are backed by real runs, and partial steps still need a human in the loop.',
  },

  trust: {
    kicker: 'CONTROL & TRUST',
    titleLines: [
      'Intelligence moves the work forward.',
      'Boundaries, evidence and decisions stay clear.',
    ],
    lead: 'A trustworthy agent system does not promise perfection. It makes execution boundaries explicit, the process inspectable and failures visible.',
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
      items: [
        {
          key: 'AGENT REPORTED',
          label: 'Agent reported',
          detail:
            'The executor’s own account of the result. Recorded, never used as a pass condition.',
          state: 'recorded',
          stateLabel: 'Recorded',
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
            'The decision you make after reviewing the diff and the evidence. Persisting this state is still in development.',
          state: 'pending',
          stateLabel: 'In development',
        },
      ],
      footer:
        'The delivery page shows these four states separately. A check that did not pass is never presented as a pass.',
    },
    localFirst: {
      title: 'What “local-first” does and does not mean',
      body: 'Local-first describes how Crane organizes execution around a local workspace and a local host: task state, events and worktrees are managed on your machine. It does not mean code and context never reach the models or agent services you connect. Actual data flows depend on those services and your configuration; the formal data statement will be published before release.',
    },
    realEvidence: {
      badge: 'Real host capture',
      title: 'This is the running product, not a render',
      body: 'Both screens below are real captures of Crane Desktop connected to a local host. The task ran in a demo repository with the mock executor, so no model quota was consumed. Failed and not-yet-built states are kept visible instead of being polished away.',
      items: [
        {
          eyebrow: 'AGENT INVENTORY',
          caption:
            'Among the executors discovered on this machine, only capability-verified ones count as schedulable. Unverified capability is labelled unverified, not green.',
          alt: 'Real Crane Desktop agent environment capture: discovered agent cards with unverified capability labels.',
          src: '/images/product/real/agents-real-1600.webp',
          srcSet:
            '/images/product/real/agents-real-800.webp 800w, /images/product/real/agents-real-1600.webp 1600w',
          width: 1600,
          height: 1171,
        },
        {
          eyebrow: 'DELIVERY EVIDENCE',
          caption:
            'The delivery page shows verified, not-run and unavailable states together: independent review says not run, and human acceptance says unavailable until it is built.',
          alt: 'Real Crane Desktop delivery capture: changed files and tool verification passed, with review and acceptance states labelled honestly.',
          src: '/images/product/real/delivery-real-1600.webp',
          srcSet:
            '/images/product/real/delivery-real-800.webp 800w, /images/product/real/delivery-real-1600.webp 1600w',
          width: 1600,
          height: 758,
        },
      ],
    },
  },

  faq: {
    kicker: 'FAQ',
    titleLines: ['A few things', 'you may want to know.'],
    lead: 'If your question is not answered here, reach out once the public community entry is live.',
    items: [
      {
        question: 'What is Crane?',
        answer:
          'Crane is a local-first agent task execution and coordination platform for AI-native software development. You describe the goal and set boundaries such as repository, permissions and deadlines; Crane organizes the coding agents already installed on your machine, records execution and handoffs, and keeps changes and verification evidence attached to the same task.',
      },
      {
        question: 'Is Crane a new coding agent?',
        answer:
          'No. Crane does not train its own model and does not replace executors such as CodeBuddy or Codex. It sits above them and owns task modelling, execution orchestration, context handoff, failure recovery and delivery verification.',
      },
      {
        question: 'How does Crane relate to tools like Claude Code or Codex?',
        answer:
          'They are executors; Crane is the organizer. Existing agents keep doing what they are good at, while Crane decides how the task is broken down, how context is handed over, how to continue after a failure and which evidence exists before delivery. Whether a specific agent is integrated depends on whether it passes Crane’s adapter contract suite.',
      },
      {
        question: 'Why is Crane needed if I already have agents?',
        answer:
          'Once someone uses two or more agents, the coordination cost lands back on the person: choosing a tool, moving context, handling rate limits and crashes, then checking the diff. Crane moves those duties into the task layer so that adding agents does not add the same amount of manual coordination.',
      },
      {
        question: 'Which agents does Crane support today?',
        answer:
          'Current engineering state: the CodeBuddy Code adapter has passed real end-to-end verification, including single-agent execution, A → B handoff, retry after failure and recovery after a host interruption. The Codex CLI adapter is implemented but not yet authenticated on our machine. MiniMax Code and CodeArts have adapters and detection, and stay marked unverified. A mock executor is used for tests. Capabilities that are not verified do not become candidates for automatic selection.',
      },
      {
        question: 'What happens when an agent fails?',
        answer:
          'Crane detects interruptions and failures, keeps run state and the working tree in the isolated worktree, and applies a policy: retry, re-route or ask a human. It does not silently re-run a task that already produced changes. Not every failure recovers automatically — only the scenarios that have been verified.',
      },
      {
        question: 'Does Crane complete development work fully autonomously?',
        answer:
          'No. Crane follows an Execution-First approach: make real task execution, traceability, recovery and verification reliable before widening autonomous decision-making. Autonomy is a long-term direction; today you still define the goal, confirm boundaries and make the final acceptance decision.',
      },
      {
        question: 'Where is my code and data processed?',
        answer:
          'Crane’s local host manages task state, the event log and isolated worktrees on your machine. When you connect a third-party agent or model service, the relevant code and context are sent to that service under its own terms. Local-first does not mean code never leaves your machine; actual data flows depend on the services and configuration you choose.',
      },
      {
        question: 'Which platforms does Crane support?',
        answer:
          'Crane has been developed and verified with real runs on Windows; full packaged-installer acceptance is still in progress. macOS and Linux have not been tested yet, so we do not list them as supported.',
      },
      {
        question: 'Where can I download Crane or get started?',
        answer:
          'The official download location, repository and documentation links are not confirmed yet, so this site does not show a download button or any unverified link. Those entries will be published here and in the footer as soon as they are confirmed.',
      },
    ],
  },

  closing: {
    kicker: 'MAKE WORK FLOW',
    titleLines: ['Help agents work better.', 'Make delivery clearer.'],
    body: 'Crane connects the task, the execution process and the evidence behind the result — so intelligent collaboration is not just running, but visible, inspectable and ready to hand off.',
    primaryCta: { label: 'Download Crane Beta 0.1', href: '/download' },
    secondaryCta: { label: 'Read the docs', href: '/docs' },
    note: 'Controlled Beta 0.1: controlled-test build for Windows x64. The download button opens after public-release approval; macOS awaits real-device verification.',
  },

  footer: {
    tagline: 'Put your agents to work as one.',
    categoryLines: [
      'A local-first agent task execution and coordination platform',
      'for AI-native software development',
    ],
    comingSoon: 'Coming soon',
    columns: [
      {
        title: 'Product',
        links: [
          { label: 'Product interface', href: '#product' },
          { label: 'Why Crane', href: '#advantages' },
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
      'Crane is a task execution and agent coordination layer, not a new underlying coding agent. Autonomy is a long-term direction; today Crane follows an Execution-First approach.',
    socialLabel: 'Community and repository',
  },
};
