---
name: dont-fight-the-harness
description: "Use when starting work in any harness (Cursor, Claude Code, Codex). Amalgamated skill for principle 8.10 (Agent operations)."
license: MIT
metadata:
  source: "skills/8.10-dont-fight-the-harness/SKILL.md"
  principles: "8.10"
  principle: "8.10 Don't fight the harness: detect existing isolation and use native tools first"
  category: agent-operations
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/8.10-dont-fight-the-harness/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 8.10 Dont fight the harness

Principle 8.10 (Agent operations): Don't fight the harness: detect existing isolation and use native tools first

## When to use

Starting work in any harness (Cursor, Claude Code, Codex).

## Producer: dos and don'ts

Do:
- Detect existing worktrees, sandboxes and native tools first
- Use native tools over shell workarounds

Don't:
- Create nested worktrees or reimplement native features

## Steps

1. Detect environment
2. Choose native path
3. Proceed

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find a workaround duplicating a native tool
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Superpowers using-git-worktrees (detect existing isolation) and using-superpowers (use native tools): detect what the harness already provides and use it.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: All runs (harness and Learn)
- Phase: Harness
- Test order: slot 10
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
