---
name: correlation-ids
description: "Use when handling requests that cross functions, services or jobs. Amalgamated skill for principle 5.9 (Debug and observe)."
license: MIT
metadata:
  source: "skills/5.9-correlation-ids/SKILL.md"
  principles: "5.9"
  principle: "5.9 Create a correlation ID at the boundary and attach it to every log line"
  category: debug-and-observe
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/5.9-correlation-ids/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 5.9 Correlation ids

Principle 5.9 (Debug and observe / Observability and logging): Create a correlation ID at the boundary and attach it to every log line

## When to use

Handling requests that cross functions, services or jobs.

## Producer: dos and don'ts

Do:
- Create or accept a correlation id at the entry point
- Propagate it through calls and jobs
- Include it in every log line and error response

Don't:
- Generate new ids mid-flow
- Drop the id at async boundaries

## Steps

1. Add middleware
2. Propagate
3. Log it
4. Reviewer follows one request through logs

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Pick one request: can you trace all its logs?
- Find an async hop that loses the id
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Addy observability, ciembor release-it and OTel semantic conventions (ollygarden): create a correlation/trace id at the boundary and attach it everywhere.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App B (CRUD web app with auth)
- Phase: Debug
- Test order: slot 68
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
