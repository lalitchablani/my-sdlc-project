---
name: use-whats-installed
description: "Use whenever a new package or library seems needed. Amalgamated skill for principle 3.12 (Code craft)."
license: MIT
metadata:
  source: "skills/3.12-use-whats-installed/SKILL.md"
  principles: "3.12"
  principle: "3.12 Use what's installed; never add a dependency for a few lines"
  category: code-craft
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/3.12-use-whats-installed/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 3.12 Use whats installed

Principle 3.12 (Code craft): Use what's installed; never add a dependency for a few lines

## When to use

Whenever a new package or library seems needed.

## Producer: dos and don'ts

Do:
- Check stdlib, platform features and existing deps first
- Justify any new dependency in one line (size, maintenance, licence)
- Prefer a few lines of own code over a tiny package

Don't:
- Add a package for a one-liner
- Add a second library that duplicates an installed one

## Steps

1. Search existing deps
2. Decide
3. Justify new deps in the PR
4. Reviewer challenges every added dependency

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find a new dependency replaceable by stdlib or an existing one
- Check licence and maintenance of new deps
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

ponytail and ponytail-audit are the source: stdlib, platform, or an installed dependency before anything new; never add a dependency for a few lines. Shares its file with 3.13 but is a separate rule.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App A (CLI tool)
- Phase: Build
- Test order: slot 25
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
