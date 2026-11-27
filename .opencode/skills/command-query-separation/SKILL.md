---
name: command-query-separation
description: "Use when writing functions that read or mutate state. Amalgamated skill for principle 3.6 (Code craft)."
license: MIT
metadata:
  source: "skills/3.6-command-query-separation/SKILL.md"
  principles: "3.6"
  principle: "3.6 Separate commands from queries; no hidden side effects"
  category: code-craft
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/3.6-command-query-separation/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 3.6 Command query separation

Principle 3.6 (Code craft): Separate commands from queries; no hidden side effects

## When to use

Writing functions that read or mutate state.

## Producer: dos and don'ts

Do:
- Name commands as verbs that return nothing (or a status)
- Make queries side-effect free
- Make side effects visible in names

Don't:
- Have a getter that writes, caches globally or logs to external systems silently
- Hide mutation in a function named like a query

## Steps

1. Classify each function
2. Split mixed ones
3. Test queries are pure
4. Reviewer hunts hidden side effects

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find a query that mutates
- Find a side effect not implied by the name
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

ciembor clean-code and pragmatic-programmer: a function either changes state or returns data, not both; no hidden side effects. Mostly a reviewer rule.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App A (CLI tool)
- Phase: Build
- Test order: slot 22
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
