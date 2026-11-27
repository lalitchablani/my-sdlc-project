---
name: review-suites-for-mock-abuse
description: "Use when reviewing a test suite or a PR's tests. Amalgamated skill for principle 4.6 (Verify)."
license: MIT
metadata:
  source: "skills/4.6-review-suites-for-mock-abuse/SKILL.md"
  principles: "4.6"
  principle: "4.6 Review suites for mock abuse, brittleness and coverage illusions; coverage is not quality"
  category: verify
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/4.6-review-suites-for-mock-abuse/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 4.6 Review suites for mock abuse

Principle 4.6 (Verify): Review suites for mock abuse, brittleness and coverage illusions; coverage is not quality

## When to use

Reviewing a test suite or a PR's tests.

## Producer: dos and don'ts

Do:
- Mock only at seams (system boundaries)
- Check tests would fail if the behaviour broke (mutation thinking)
- Treat coverage as a hint, not proof

Don't:
- Mock the unit under test's collaborators everywhere
- Accept high coverage as quality

## Steps

1. Scan tests for mocks
2. Mentally break the code: which tests fail?
3. List brittle/illusory tests
4. Fix or delete

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find a test that passes with the implementation deleted
- Find mocks of internal modules
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

brooks-lint brooks-test (both copies), Pocock tdd/mocking.md, Addy TDD and Anthropic pr-test-analyzer: review suites for over-mocking, brittleness and coverage illusions. Amalgam: an adversarial test-suite reviewer.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App C (brownfield bug-fix and refactor)
- Phase: Verify
- Test order: slot 98
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
