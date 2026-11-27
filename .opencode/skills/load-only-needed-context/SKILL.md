---
name: load-only-needed-context
description: "Use whenever the coordinator briefs a worker. Amalgamated skill for principle 8.1 (Agent operations)."
license: MIT
metadata:
  source: "skills/8.1-load-only-needed-context/SKILL.md"
  principles: "8.1"
  principle: "8.1 At task time, give the agent only the context that task needs, such as the relevant spec section"
  category: agent-operations
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/8.1-load-only-needed-context/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 8.1 Load only needed context

Principle 8.1 (Agent operations): At task time, give the agent only the context that task needs, such as the relevant spec section

## When to use

Whenever the coordinator briefs a worker.

## Producer: dos and don'ts

Do:
- Include only the spec section, files and standards for this task
- Point to files rather than pasting whole repos
- Track a context budget

Don't:
- Dump the whole spec, history and all skills into every agent

## Steps

1. Select task
2. Pick relevant context
3. Brief worker
4. Review what was unused

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find context in the brief the worker never used
- Find needed context missing
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Addy context-engineering, agent-os inject-standards and muratcan context-optimization/fundamentals: load only the relevant spec section and standards. Core coordinator duty when filling blank-context agents.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: All runs (harness and Learn)
- Phase: Harness
- Test order: slot 1
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
