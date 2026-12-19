# 0011. Secrets never in the repository: four layers of protection

* Status: Accepted
* Date: 2026-12-18

## Context

The repository is public. Instance credentials, the webhook secret and any API keys must never reach it, including in history, test files or example configuration.

## Decision

1. **Design**: secrets live on the instance (private properties), in GitHub Actions secrets, or in a git-ignored `.env.local`. Tests generate keys at run time.
2. **Pre-commit hook** (`.githooks/pre-commit`, installed by `npm install`): `scripts/check-secrets.mjs --staged`.
3. **CI**: the same scanner on every push, plus **gitleaks over the full history** with ServiceNow-specific rules (`.gitleaks.toml`), weekly as well.
4. **GitHub**: secret scanning and push protection enabled.

## Consequences

* A secret has to pass four independent checks to be published.
* False positives are handled with a visible `secret-scan: allow` comment, reviewed in the pull request.
* If a secret is ever pushed: **rotate first**, then remove it from history (SECURITY.md).

## Alternatives considered

* **gitleaks only** — strong, but a second, project-aware scanner catches ServiceNow patterns and runs locally with no install.
* **Trust reviews** — people miss things; automation does not get tired.
