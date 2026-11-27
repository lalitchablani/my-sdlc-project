---
name: tests-as-production-code
description: "Use when writing or maintaining tests. Amalgamated skill for principle 4.8 (Verify)."
license: MIT
metadata:
  source: "skills/4.8-tests-as-production-code/SKILL.md"
  principles: "4.8"
  principle: "4.8 Treat tests as production code: readable and deterministic"
  category: verify
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/4.8-tests-as-production-code/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 4.8 Tests as production code

Principle 4.8 (Verify): Treat tests as production code: readable and deterministic

## When to use

Writing or maintaining tests.

## Producer: dos and don'ts

Do:
- Make tests deterministic: fixed clock, seeds, no real network
- Name tests as behaviour sentences
- Keep arrange-act-assert clear

Don't:
- Use sleeps or real time
- Share mutable state between tests

## Steps

1. Write test
2. Run it 10x
3. Fix nondeterminism
4. Reviewer reads names as a spec

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find sleeps, random or wall-clock use in tests
- Find order-dependent tests
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

ciembor clean-code, brooks-lint brooks-test and Superpowers writing-good-tests: tests readable, deterministic, independent. Amalgam: flaky tests are bugs.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App A (CLI tool)
- Phase: Verify
- Test order: slot 29
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
