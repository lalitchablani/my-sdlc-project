---
name: no-secrets-in-code
description: "Use when configuring credentials or writing client-side checks. Amalgamated skill for principle 6.4 (Secure)."
license: MIT
metadata:
  source: "skills/6.4-no-secrets-in-code/SKILL.md"
  principles: "6.4"
  principle: "6.4 Never commit secrets; never trust client-side validation"
  category: secure
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/6.4-no-secrets-in-code/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 6.4 No secrets in code

Principle 6.4 (Secure): Never commit secrets; never trust client-side validation

## When to use

Configuring credentials or writing client-side checks.

## Producer: dos and don'ts

Do:
- Load secrets from env or a secrets manager
- Add .env to .gitignore and a secret scanner to CI
- Re-validate everything server-side

Don't:
- Hard-code keys, even in tests
- Rely on browser validation for security

## Steps

1. Set up secret loading
2. Add scanning
3. Server-side checks
4. Reviewer scans history

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Run a secret scan on the diff and history
- Bypass the client and hit the API directly
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Addy security-and-hardening and wshobson secrets-management: never commit secrets; never trust client-side validation.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App B (CRUD web app with auth)
- Phase: Secure
- Test order: slot 77
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
