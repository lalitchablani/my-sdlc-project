---
name: domain-glossary
description: "Use when starting a domain with business terms, or when names drift. Amalgamated skill for principle 2.16 (Design and architecture)."
license: MIT
metadata:
  source: "skills/2.16-domain-glossary/SKILL.md"
  principles: "2.16"
  principle: "2.16 Keep a glossary of the domain language; one term per concept, used in code and tests"
  category: design-and-architecture
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/2.16-domain-glossary/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 2.16 Domain glossary

Principle 2.16 (Design and architecture / Domain modelling): Keep a glossary of the domain language; one term per concept, used in code and tests

## When to use

Starting a domain with business terms, or when names drift.

## Producer: dos and don'ts

Do:
- Keep a glossary file: term, definition, code name
- Use the same term in code, tests, UI and docs
- Resolve synonyms to one term

Don't:
- Let each agent invent names
- Use generic names (data, item, manager) for domain concepts

## Steps

1. Extract terms from spec
2. Write glossary
3. Inject into worker briefs
4. Reviewer greps for synonyms

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find two names for one concept
- Find a glossary term missing from code
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Pocock domain-modeling (CONTEXT.md glossary), ciembor DDD/Distilled (ubiquitous language) and ForceInjection ddd-contexts agree on one term per concept used in code and tests. Amalgam: a GLOSSARY section the coordinator injects into every worker's context.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App B (CRUD web app with auth)
- Phase: Design
- Test order: slot 58
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
