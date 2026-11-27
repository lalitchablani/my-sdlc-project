---
name: alerts-ship-with-runbooks
description: "Use when adding an alert. Amalgamated skill for principle 5.15 (Debug and observe)."
license: MIT
metadata:
  source: "skills/5.15-alerts-ship-with-runbooks/SKILL.md"
  principles: "5.15"
  principle: "5.15 Every alert ships with a minimal runbook"
  category: debug-and-observe
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/5.15-alerts-ship-with-runbooks/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 5.15 Alerts ship with runbooks

Principle 5.15 (Debug and observe / Observability and logging): Every alert ships with a minimal runbook

## When to use

Adding an alert.

## Producer: dos and don'ts

Do:
- Write a runbook: meaning, first checks, mitigation, owner
- Link it from the alert

Don't:
- Add alerts nobody knows how to handle

## Steps

1. Define alert
2. Write runbook
3. Link
4. Reviewer does a dry run

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Follow the runbook cold: does it work?
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Addy observability and wshobson incident-runbook-templates/on-call-handoff-patterns: every alert ships with a minimal runbook.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App B (CRUD web app with auth)
- Phase: Review & ship
- Test order: slot 81
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
