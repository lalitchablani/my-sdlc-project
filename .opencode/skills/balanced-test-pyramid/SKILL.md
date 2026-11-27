---
name: balanced-test-pyramid
description: "Use when planning tests for an app. Amalgamated skill for principle 4.7 (Verify)."
license: MIT
metadata:
  source: "skills/4.7-balanced-test-pyramid/SKILL.md"
  principles: "4.7"
  principle: "4.7 Balance the test pyramid by size and cost"
  category: verify
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/4.7-balanced-test-pyramid/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 4.7 Balanced test pyramid

Principle 4.7 (Verify): Balance the test pyramid by size and cost

## When to use

Planning tests for an app.

## Producer: dos and don'ts

Do:
- Default to fast unit tests
- Add integration tests at real boundaries (DB, HTTP)
- Keep a handful of end-to-end tests for critical journeys

Don't:
- Rely mainly on slow, flaky end-to-end tests
- Skip integration tests at the DB boundary

## Steps

1. List behaviours
2. Assign each the cheapest test that proves it
3. Check suite time
4. Reviewer audits the mix

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find a behaviour only covered by e2e
- Find a boundary with no integration test
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Addy test-driven-development and test-engineer, wshobson test-automator/tdd-orchestrator: many fast small tests, fewer integration, few end-to-end. Amalgam: size tests by cost.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App B (CRUD web app with auth)
- Phase: Verify
- Test order: slot 65
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
