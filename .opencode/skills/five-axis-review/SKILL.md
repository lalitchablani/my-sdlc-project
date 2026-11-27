---
name: five-axis-review
description: "Use when every code review. Amalgamated skill for principle 7.2 (Review and ship)."
license: MIT
metadata:
  source: "skills/7.2-five-axis-review/SKILL.md"
  principles: "7.2"
  principle: "7.2 Review on five axes: correctness, readability, architecture, security, performance"
  category: review-and-ship
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/7.2-five-axis-review/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 7.2 Five axis review

Principle 7.2 (Review and ship): Review on five axes: correctness, readability, architecture, security, performance

## When to use

Every code review.

## Producer: dos and don'ts

Do:
- Score each of the five axes with findings
- Note which axes were not applicable and why

Don't:
- Review only style
- Skip security or performance silently

## Steps

1. Read diff
2. Go axis by axis
3. Write findings
4. Summarise verdict

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find an axis with no comment and no 'n/a' reason
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Addy code-review-and-quality, code-reviewer agent and /sdlc-review, plus steipete pr-review (multiple perspectives): review correctness, readability, architecture, security, performance.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App B (CRUD web app with auth)
- Phase: Review & ship
- Test order: slot 82
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
