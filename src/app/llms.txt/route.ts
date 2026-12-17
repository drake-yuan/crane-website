import { siteConfig } from '@/config/site';

export const dynamic = 'force-static';

/**
 * llms.txt — a compact, machine-readable map of this site for language models.
 * Spec: https://llmstxt.org
 */
export function GET() {
  const body = `# Crane

> Crane is a local-first agent task execution and coordination platform for AI-native software development. It organizes the coding agents a developer already uses around one task: execution, context handoffs, failure recovery and evidence-based delivery. Crane is not a new coding agent and does not claim fully autonomous development.

Crane works above existing coding agents. The user describes the goal and sets boundaries (repository, permissions, budget, deadlines, quality); Crane connects project context, organizes execution and handoffs, manages recovery, and keeps changes, verification evidence and delivery state in the same task.

Brand tagline: Put your agents to work as one. (中文：让每一个 Agent，各司其职，协同交付。)
Category: A local-first agent task execution and coordination platform for AI-native software development. (中文：本地优先的 Agent 任务执行与协作平台，面向 AI Native 软件研发工作流。)

## Site

- [Crane — 中文首页](${siteConfig.url}/): 品牌主张、核心优势、工作方式、可信交付、常见问题（简体中文，默认语言）
- [Crane — English home](${siteConfig.url}/en/): the same content in English
- Sitemap: ${siteConfig.url}/sitemap.xml
- Robots policy: ${siteConfig.url}/robots.txt

## Product facts

- Current product focus: software development tasks executed by coding agents on the developer's machine.
- Task model: Task (goal and acceptance criteria) → Run (one execution and recovery cycle) → Attempt (one agent try).
- Execution isolation: each run uses a git worktree; the user's main branch is not modified directly.
- Handoff: a structured, versioned handoff package (goal, acceptance criteria, completed and remaining work, changed files, test results, repository state, known issues).
- Verification: allowlisted package-manager tests, type checks and builds run inside the worktree, plus the real git diff.
- Evidence layers: Agent Reported → Tool Verified → Policy Passed → Human Accepted. An agent's own report is never treated as verification.
- Recovery: interrupted or failed runs are detected and left in a safe state; the system does not silently re-run work.

## Current engineering status (as of December 2026)

- Windows: developed and verified with real end-to-end runs.
- CodeBuddy Code adapter: verified end to end, including a real A → B handoff, retry after failure and recovery after a host interruption.
- Codex CLI adapter: implemented; authentication not completed on the reference machine, so capabilities stay unverified.
- MiniMax Code and CodeArts: adapters and detection exist; runtime capabilities remain unverified.
- macOS and Linux: not tested, therefore not listed as supported.
- Human acceptance persistence and the approval inbox: in development.

## Boundaries

- Crane does not replace existing coding agents and does not claim support for all agents.
- Autonomous execution is a long-term direction; the current approach is Execution-First.
- Local-first means task state, events and worktrees are managed locally. It does not mean code and context never reach the connected model or agent services.
- No download link, repository link, pricing, user numbers or customer claims are published yet, because those destinations are not confirmed.

## Contact

Official domain, repository, documentation, community and legal pages are pending confirmation and are listed on the site as "coming soon". This file will be updated when they exist.
`;

  return new Response(body, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'public, max-age=3600',
    },
  });
}
