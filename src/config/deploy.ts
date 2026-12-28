import targetTable from './deploy-targets.json';

/**
 * Deployment targets for the static export.
 *
 * `deploy-targets.json` is the single source of truth for every URL that
 * depends on where the bundle is hosted:
 *
 *   github-pages   https://drake-yuan.github.io/crane-website/   base path /crane-website
 *   netlify        https://crane-ai-agent.netlify.app/           base path /
 *   local          http://localhost:3000/                        base path /
 *
 * The target is chosen at build time with `NEXT_PUBLIC_DEPLOY_TARGET`
 * (`npm run build:github-pages` / `build:netlify` / `build`). The variable is
 * `NEXT_PUBLIC_`-prefixed because client components read the resolved values
 * and Next.js only inlines `NEXT_PUBLIC_*` variables into the browser bundle.
 * Both values are baked in at build time, so a static host cannot change them
 * later — rebuild when the target changes.
 *
 * Nothing outside this module should branch on the deploy platform.
 */
type DeployProfile = { basePath: string; origin: string };

export type DeployTarget = keyof typeof targetTable.targets;

const targets = targetTable.targets as Record<DeployTarget, DeployProfile>;

export const deployTargetNames = Object.keys(targets) as DeployTarget[];

const defaultDeployTarget = targetTable.default as DeployTarget;

/** Resolve the configured target. An unknown value fails the build instead of guessing. */
export function resolveDeployTarget(raw: string | undefined): DeployTarget {
  const value = raw?.trim();
  if (!value) return defaultDeployTarget;
  if (!Object.hasOwn(targets, value)) {
    throw new Error(
      `[deploy] unknown NEXT_PUBLIC_DEPLOY_TARGET "${raw}". Expected one of: ${deployTargetNames.join(', ')}.`,
    );
  }
  return value as DeployTarget;
}

export const deployTarget = resolveDeployTarget(process.env.NEXT_PUBLIC_DEPLOY_TARGET);

const profile = targets[deployTarget];

/** Sub-path the bundle is served from: `/crane-website` on GitHub Pages, `''` on Netlify. */
export const deployBasePath = profile.basePath;

/**
 * Absolute origin (including the sub-path) for canonical URLs, Open Graph,
 * sitemap, robots and llms.txt. `NEXT_PUBLIC_SITE_URL` is an explicit override
 * for a custom domain; an empty value means "use the target's origin".
 */
export const deployOrigin = process.env.NEXT_PUBLIC_SITE_URL?.trim() || profile.origin;
