---
name: structured-logs
description: "Use when adding any logging. Amalgamated skill for principle 5.8 (Debug and observe)."
license: MIT
metadata:
  source: "skills/5.8-structured-logs/SKILL.md"
  principles: "5.8"
  principle: "5.8 Use structured logs with consistent levels"
  category: debug-and-observe
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/5.8-structured-logs/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 5.8 Structured logs

Principle 5.8 (Debug and observe / Observability and logging): Use structured logs with consistent levels

## When to use

Adding any logging.

## Producer: dos and don'ts

Do:
- Log key-value/JSON events with a consistent schema
- Use levels consistently (error = needs action)
- Include context fields (ids, operation)

Don't:
- Log free-text strings with values concatenated
- Log at error for expected conditions

## Steps

1. Pick logger and schema
2. Add events at boundaries
3. Check levels
4. Reviewer parses logs as JSON

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find an unstructured log line
- Find an error-level log for a non-error
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Addy observability-and-instrumentation, ciembor release-it and wshobson python-observability: structured (JSON) logs with consistent levels.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App B (CRUD web app with auth)
- Phase: Debug
- Test order: slot 67
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
