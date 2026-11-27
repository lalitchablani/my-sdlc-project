---
name: test-behaviour-via-public-interfaces
description: "Use when writing or reviewing tests. Amalgamated skill for principle 4.2 (Verify)."
license: CC-BY-SA-4.0
metadata:
  source: "skills/4.2-test-behaviour-via-public-interfaces/SKILL.md"
  principles: "4.2"
  principle: "4.2 Test behaviour through public interfaces, not implementation details"
  category: verify
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/4.2-test-behaviour-via-public-interfaces/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: CC BY-SA 4.0, see NOTICE.md in this skill folder. -->

# 4.2 Test behaviour via public interfaces

Principle 4.2 (Verify): Test behaviour through public interfaces, not implementation details

## When to use

Writing or reviewing tests.

## Producer: dos and don'ts

Do:
- Test through the public API or CLI
- Assert on outputs and observable effects
- Let tests survive internal refactors

Don't:
- Assert on private methods or internal call order
- Couple tests to data structures that may change

## Steps

1. Pick the behaviour
2. Call it through the interface
3. Assert outcome
4. Reviewer refactors internals mentally: do tests break?

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find a test that reaches into internals
- Find a test asserting how rather than what
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Pocock tdd (and tests.md), brooks-lint brooks-test, Addy test-engineer and Anthropic pr-test-analyzer agree: test observable behaviour through public interfaces. Amalgam ties to seams (2.2).

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under CC BY-SA 4.0 (see NOTICE.md and LICENSE-CONTENT in this folder).

## Test plan

- Test app: App A (CLI tool)
- Phase: Verify
- Test order: slot 27
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
