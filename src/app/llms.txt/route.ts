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
- [下载 / Download](${siteConfig.url}/download/): Crane 0.1.0 release manifest with Windows x64, macOS Apple Silicon (ARM64) and Linux x64 (AppImage + DEB) download links, SHA-256 checksums, signature status, install and upgrade notes, FAQ
- [文档 / Docs](${siteConfig.url}/docs/): installation, quick start, system requirements, agent setup and compatibility, first task, task lifecycle, Builder/Reviewer, Review/Fix/Re-review, diff and delivery, troubleshooting, privacy and telemetry, FAQ
- [反馈 / Feedback](${siteConfig.url}/feedback/): bug reports, feature requests, agent integration requests and general feedback via public GitHub Issues; diagnostics are never uploaded automatically
- [隐私与遥测 / Privacy & Telemetry](${siteConfig.url}/privacy/): privacy policy, telemetry disclosure, third-party services, data retention, opt-out and local-data deletion
- Sitemap: ${siteConfig.url}/sitemap.xml
- Robots policy: ${siteConfig.url}/robots.txt

## Product facts

- Current product focus: software development tasks executed by coding agents on the developer's machine.
- Task model: Task (goal and acceptance criteria) → Run (one execution and recovery cycle) → Attempt (one agent try).
- Execution isolation: each run uses a git worktree; the user's main branch is not modified directly.
- Verification: allowlisted package-manager tests, type checks and builds run inside the worktree, plus the real git diff.
- Evidence layers: Agent Reported → Tool Verified → Policy Passed → Human Accepted. An agent's own report is never treated as verification.
- Recovery: interrupted or failed runs are detected and left in a safe state; controlled resume never silently re-runs work.

## Current release status (Crane 0.1.0, December 2026)

- Release: Crane 0.1.0 is published in GitHub Release v0.1.0 of drake-yuan/crane-website; Desktop source commit 02c0d4262449bd859b2ca7fa87902122dc8789f3.
- Windows x64: Crane-Setup-0.1.0-win-x64.exe — unsigned installer; install and launch verified.
- macOS ARM64 (Apple Silicon only): Crane-0.1.0-macos-arm64.dmg — unsigned and not notarized; Gatekeeper may block the first launch; no Intel build.
- Linux x64: Crane-0.1.0-linux-x64.AppImage and Crane-0.1.0-linux-x64.deb — built and smoke-verified on Ubuntu x64 CI; not verified on every distribution.
- CodeBuddy CLI: verified end to end on real development tasks (Windows x64: execution, retry after failure, Host interruption recovery).
- Claude Code: verified end to end in a real run on Windows x64 (2026-12-22: agent selection → execution → verification, delivery tool_verified; manual selection and persistence across Host restart passed; reviewer and failover implementer in Phase 6.6 real tasks). Not re-run in the 0.1.0 packaged acceptance.
- Codex CLI: adapter implemented and experimental; not part of 0.1.0 acceptance.
- Other agent adapters (CodeArts, MiniMax Code, Qoder, Cursor, Qwen Code, Trae, WorkBuddy): discovery/configuration adapters exist; runtime capabilities are not verified for 0.1.0.
- Reviewer security isolation: REVIEWER_SECURITY_PARTIAL (read-only Git blob snapshot and allowlist, fail-closed; no OS-level sandbox, NTFS ACL or container isolation yet).
- Public download: the Download page links to the real GitHub Release assets and publishes file size and SHA-256 for every installer.
- Desktop analytics: off by default, explicit opt-in in Settings. Website analytics: off by default, explicit consent required; no analytics SDK loads before consent.

## Boundaries

- Crane does not replace existing coding agents and does not claim support for all agents.
- Autonomous execution is a long-term direction; the current approach is Execution-First.
- Local-first means task state, events and worktrees are managed locally. It does not mean code and context never reach the connected model or agent services.
- No pricing, user counts, performance uplift figures or customer logos are published.

## Feedback and contact

- Feedback and privacy requests: ${siteConfig.links.github}/issues (public GitHub Issues).
`;
  return new Response(body, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'public, max-age=3600',
    },
  });
}
