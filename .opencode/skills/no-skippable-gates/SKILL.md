---
name: no-skippable-gates
description: "Use when lint, type check, tests or hooks fail. Amalgamated skill for principle 7.9 (Review and ship)."
license: MIT
metadata:
  source: "skills/7.9-no-skippable-gates/SKILL.md"
  principles: "7.9"
  principle: "7.9 No quality gate is skippable: fix the code, don't disable the check"
  category: review-and-ship
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/7.9-no-skippable-gates/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 7.9 No skippable gates

Principle 7.9 (Review and ship): No quality gate is skippable: fix the code, don't disable the check

## When to use

When lint, type check, tests or hooks fail.

## Producer: dos and don'ts

Do:
- Fix the cause of the failing check
- Block --no-verify and check-disabling via hooks

Don't:
- Disable, skip or loosen a check to get green

## Steps

1. Read the failure
2. Fix
3. Re-run
4. Reviewer diffs config for loosened checks

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find a disabled rule, skip marker or --no-verify
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Addy ci-cd-and-automation and wshobson block-no-verify (hook): fix the code, don't disable the check.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App B (CRUD web app with auth)
- Phase: Review & ship
- Test order: slot 89
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
