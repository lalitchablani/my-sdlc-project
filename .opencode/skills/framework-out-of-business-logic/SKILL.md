---
name: framework-out-of-business-logic
description: "Use when structuring a web app or service with a framework, ORM or vendor SDK. Amalgamated skill for principle 2.3 (Design and architecture)."
license: MIT
metadata:
  source: "skills/2.3-framework-out-of-business-logic/SKILL.md"
  principles: "2.3"
  principle: "2.3 Keep framework, persistence and vendor details out of business logic, behind adapters"
  category: design-and-architecture
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/2.3-framework-out-of-business-logic/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 2.3 Framework out of business logic

Principle 2.3 (Design and architecture): Keep framework, persistence and vendor details out of business logic, behind adapters

## When to use

Structuring a web app or service with a framework, ORM or vendor SDK.

## Producer: dos and don'ts

Do:
- Keep domain rules in plain modules with no framework imports
- Wrap DB, HTTP and vendor SDKs in adapters the domain calls through an interface
- Map framework types to domain types at the edge

Don't:
- Put business rules in controllers, ORM models or route handlers
- Add ports for things that have one implementation and no test need

## Steps

1. Identify domain rules
2. Place them in a framework-free module
3. Add adapters for persistence and external calls
4. Reviewer greps domain code for framework imports

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find a domain file importing the framework or ORM
- Find business logic inside a handler
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

ciembor clean-architecture, PoEAA and DDD rules agree: keep framework, persistence and vendor code at the edges behind adapters; wshobson architecture-patterns repeats hexagonal/ports-and-adapters. Amalgam keeps it pragmatic: adapters at real boundaries, not ceremonial layers (see 2.5).

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App B (CRUD web app with auth)
- Phase: Design
- Test order: slot 46
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
