#!/usr/bin/env node
/**
 * Build the static export for one deployment target.
 *
 *   node scripts/build-target.mjs github-pages   # /crane-website/ sub-path
 *   node scripts/build-target.mjs netlify        # domain root
 *   node scripts/build-target.mjs local          # domain root, dev origin
 *
 * The target table lives in `src/config/deploy-targets.json`; this script only
 * selects one (`NEXT_PUBLIC_DEPLOY_TARGET`) and runs `next build`.
 *
 * Every run wipes `out/` and `.next/` first, so the artifacts of a previous
 * target can never leak into the new bundle (the two targets share the output
 * directory but never share a build). Next.js shares `.next/` between `next
 * build` and `next dev`, so stop a running `npm run dev` first — otherwise the
 * dev server's cache is wiped and its output can end up in the snapshot.
 */
import { spawnSync } from 'node:child_process';
import { readFileSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const targetFile = path.join(root, 'src', 'config', 'deploy-targets.json');

/** Read the single-source-of-truth target table (shared with the verifier). */
export function readDeployTargets() {
  return JSON.parse(readFileSync(targetFile, 'utf8'));
}

/**
 * Clean, then build `out/` for `target`.
 * `envOverrides` can add/blank build variables (e.g. `NEXT_PUBLIC_SITE_URL: ''`).
 */
export function buildTarget(target, envOverrides = {}) {
  const { targets } = readDeployTargets();
  if (!Object.hasOwn(targets, target)) {
    throw new Error(
      `unknown deploy target "${target}". Expected one of: ${Object.keys(targets).join(', ')}`,
    );
  }
  rmSync(path.join(root, 'out'), { recursive: true, force: true });
  rmSync(path.join(root, '.next'), { recursive: true, force: true });
  const nextBin = createRequire(import.meta.url).resolve('next/dist/bin/next');
  const result = spawnSync(process.execPath, [nextBin, 'build'], {
    cwd: root,
    stdio: 'inherit',
    env: { ...process.env, ...envOverrides, NEXT_PUBLIC_DEPLOY_TARGET: target },
  });
  if (result.status !== 0) {
    throw new Error(
      `next build failed for target "${target}" (exit ${result.status ?? result.signal})`,
    );
  }
  return target;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const target = process.argv[2];
  try {
    if (!target) throw new Error('usage: node scripts/build-target.mjs <target>');
    buildTarget(target);
  } catch (error) {
    console.error(`[build-target] ${error.message}`);
    process.exit(1);
  }
}
