---
name: feature-flag-lifecycle
description: "Use when releasing behind a flag. Amalgamated skill for principle 7.11 (Review and ship)."
license: MIT
metadata:
  source: "skills/7.11-feature-flag-lifecycle/SKILL.md"
  principles: "7.11"
  principle: "7.11 Give feature flags a lifecycle that ends in removing them"
  category: review-and-ship
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/7.11-feature-flag-lifecycle/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 7.11 Feature flag lifecycle

Principle 7.11 (Review and ship): Give feature flags a lifecycle that ends in removing them

## When to use

Releasing behind a flag.

## Producer: dos and don'ts

Do:
- Give each flag an owner, purpose and removal date
- Remove the flag and dead branch after rollout

Don't:
- Leave stale flags forever

## Steps

1. Add flag with metadata
2. Roll out
3. Remove
4. Reviewer lists flags past expiry

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find a flag with no removal date
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Addy shipping-and-launch and deprecation-and-migration, wshobson deployment strategies: flags have an owner and an expiry that ends in removal.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App B (CRUD web app with auth)
- Phase: Review & ship
- Test order: slot 91
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
