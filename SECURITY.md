# Security Policy

## Supported versions

This repository contains the public website only. Security fixes are applied to the `main` branch;
there are no long-lived release branches.

## Reporting a vulnerability

Please report security issues **privately**, not in a public issue.

- Use GitHub's private vulnerability reporting for this repository
  (Security → Advisories → “Report a vulnerability”), or
- Contact the maintainer through the GitHub profile <https://github.com/drake-yuan> and ask for a
  private channel.

Please include:

- A description of the issue and its impact
- Steps to reproduce (a minimal proof of concept if possible)
- Affected URL, commit or file
- Any suggested remediation

**Do not** publish exploit details, working payloads, or screenshots of the issue in public
issues, discussions or social media before a fix is available.

## What to expect

- Acknowledgement of the report as soon as possible.
- An assessment of severity and scope.
- A fix, or a documented mitigation, for confirmed issues in the website code or configuration.
- Credit in the fix commit or release notes if you want it.

## Scope

In scope:

- The website source code and build configuration in this repository
- Client-side behaviour of the site (XSS, unsafe URL handling, injection)
- Exposure of secrets or internal information through this repository
- Security headers and caching configuration

Out of scope:

- The Crane desktop product and its local host (not part of this repository)
- Third-party platforms and infrastructure not operated by this project
- Findings that require access to the repository owner's private accounts
- Automated scanner output without a demonstrated impact

## Repository hygiene

- No credentials, tokens or private keys are stored in this repository.
- `.env` files are ignored; `.env.example` contains placeholders only.
- Dependencies are pinned by lockfile; advisories are reviewed before release.

## Disclosure

Once a fix is available, we may publish a short advisory describing the issue and the remediation.
Please coordinate timing with the maintainer before publishing your own write-up.
