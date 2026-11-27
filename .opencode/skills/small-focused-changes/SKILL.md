---
name: small-focused-changes
description: "Use when opening a PR or commit. Amalgamated skill for principle 7.6 (Review and ship)."
license: MIT
metadata:
  source: "skills/7.6-small-focused-changes/SKILL.md"
  principles: "7.6"
  principle: "7.6 Keep each change, meaning one commit or pull request, small and about one thing, so it is easy to review and to revert"
  category: review-and-ship
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/7.6-small-focused-changes/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 7.6 Small focused changes

Principle 7.6 (Review and ship): Keep each change, meaning one commit or pull request, small and about one thing, so it is easy to review and to revert

## When to use

Opening a PR or commit.

## Producer: dos and don'ts

Do:
- One logical change per PR, ideally under ~300 changed lines
- Split refactors from features

Don't:
- Open giant mixed PRs

## Steps

1. Check diff size
2. Split if mixed
3. Write a focused description

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find two unrelated changes in one PR
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Addy git-workflow-and-versioning and code-review-and-quality: each change small and about one thing. PARTIAL overlap with 7.10 (small batches) and 3.14; proposed sharpening: 7.6 owns PR size, 7.10 owns pipeline/shift-left.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App B (CRUD web app with auth)
- Phase: Review & ship
- Test order: slot 86
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
