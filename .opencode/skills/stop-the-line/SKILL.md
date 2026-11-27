---
name: stop-the-line
description: "Use whenever a test or build goes red during work. Amalgamated skill for principle 5.4 (Debug and observe)."
license: MIT
metadata:
  source: "skills/5.4-stop-the-line/SKILL.md"
  principles: "5.4"
  principle: "5.4 When a test fails or the build breaks, stop and fix it before writing anything new"
  category: debug-and-observe
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/5.4-stop-the-line/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 5.4 Stop the line

Principle 5.4 (Debug and observe): When a test fails or the build breaks, stop and fix it before writing anything new

## When to use

Whenever a test or build goes red during work.

## Producer: dos and don'ts

Do:
- Stop feature work and fix the red first
- If not yours, report it to the coordinator with evidence

Don't:
- Keep adding code on a red build
- Mark failing tests skip to proceed

## Steps

1. Notice red
2. Halt
3. Fix or escalate
4. Resume when green

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find commits made on top of a red build
- Find newly skipped tests
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Addy debugging-and-error-recovery and incremental-implementation: don't build on a failing test or broken build. PARTIAL overlap with 3.14 (keep the build green); kept as the response rule when it goes red.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App B (CRUD web app with auth)
- Phase: Build
- Test order: slot 64
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
