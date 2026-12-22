# Security policy

## Reporting a vulnerability

Please report security problems privately through GitHub **Security › Report a vulnerability** on this repository, not in a public issue. You will get a reply within 3 business days.

## Secrets

This repository is public. **No credential, token, key or secret may be committed**, including in tests, examples and history.

| Layer | What it does |
|-------|--------------|
| Design | Secrets live only on the ServiceNow instance (private properties), in GitHub Actions secrets, or in a git-ignored `.env.local`. Tests generate keys at run time. `.env.example` lists the variable names with placeholders. |
| Pre-commit hook | `.githooks/pre-commit` runs `node scripts/check-secrets.mjs --staged` and blocks the commit. `npm install` installs it (`core.hooksPath`). |
| Pre-push hook | `.githooks/pre-push` runs the project scanner and the same full-history **gitleaks** scan as GitHub, and blocks the push. gitleaks is required (Windows: `winget install Gitleaks.Gitleaks`). |
| CI | `npm run secrets:check` on every push and pull request; **gitleaks** scans every commit in history on every push, every pull request and weekly (`.github/workflows/security.yml`, rules in `.gitleaks.toml`). |
| GitHub | Secret scanning and push protection are enabled for the repository. |

The project scanner looks for private keys, cloud and GitHub tokens, Slack/Teams webhooks, OpenAI/Google keys, JWTs, Basic auth headers, URLs with passwords, ServiceNow session cookies, hard-coded password/secret/token values and env assignments, and blocks files such as `.env`, `*.pem` and `.now/`.
A documented placeholder can be allow-listed with the comment `secret-scan: allow` on the same line; reviewers check every use. A reviewed gitleaks false positive that is already in history goes in `.gitleaksignore` as one exact fingerprint.

## If a secret is exposed

1. **Rotate it first** (change the password / regenerate the token / new webhook secret). Assume it is compromised the moment it is pushed.
2. Remove it from the code and from history (`git filter-repo`), then force-push and ask collaborators to re-clone.
3. Check the instance and GitHub audit logs for use of the old value.
4. Record what happened and what changed.

## Integration security

See [docs/OAUTH.md](docs/OAUTH.md) (OAuth 2.0 client credentials for integrations) and [docs/WEBHOOK-SECURITY.md](docs/WEBHOOK-SECURITY.md) (HMAC signatures, replay window, rotation).
