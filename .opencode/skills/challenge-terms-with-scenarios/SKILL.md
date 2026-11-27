---
name: challenge-terms-with-scenarios
description: "Use when reviewing a domain model or glossary. Amalgamated skill for principle 2.19 (Design and architecture)."
license: MIT
metadata:
  source: "skills/2.19-challenge-terms-with-scenarios/SKILL.md"
  principles: "2.19"
  principle: "2.19 Challenge terms with edge-case scenarios while designing"
  category: design-and-architecture
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/2.19-challenge-terms-with-scenarios/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 2.19 Challenge terms with scenarios

Principle 2.19 (Design and architecture / Domain modelling): Challenge terms with edge-case scenarios while designing

## When to use

Reviewing a domain model or glossary.

## Producer: dos and don'ts

Do:
- Write 5-10 concrete edge scenarios (empty, duplicate, concurrent, expired)
- Walk each through the model and note where terms break
- Update glossary/model

Don't:
- Validate only with the happy path
- Accept vague terms that pass because no one tested them

## Steps

1. Generate scenarios
2. Walk them
3. Fix model/terms
4. Record scenarios as tests

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Produce one scenario the model cannot express
- Find a term two scenarios use differently
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Pocock domain-modeling ('invent edge-case scenarios'), grill-with-docs and ForceInjection ddd-model-review. Amalgam: the design reviewer runs concrete edge scenarios against the glossary and model.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App B (CRUD web app with auth)
- Phase: Design
- Test order: slot 61
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
