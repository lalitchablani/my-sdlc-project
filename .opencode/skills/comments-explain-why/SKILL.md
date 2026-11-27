---
name: comments-explain-why
description: "Use when writing or reviewing comments and docstrings. Amalgamated skill for principle 3.7 (Code craft)."
license: MIT
metadata:
  source: "skills/3.7-comments-explain-why/SKILL.md"
  principles: "3.7"
  principle: "3.7 Comments explain why, never narrate what"
  category: code-craft
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/3.7-comments-explain-why/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: MIT, see the project's LICENSE. -->

# 3.7 Comments explain why

Principle 3.7 (Code craft): Comments explain why, never narrate what

## When to use

Writing or reviewing comments and docstrings.

## Producer: dos and don'ts

Do:
- Comment why: constraints, trade-offs, links to issues
- Keep public interface docs accurate
- Delete comments that restate the code

Don't:
- Narrate what each line does
- Leave commented-out code or stale TODOs

## Steps

1. Write code clear enough to skip 'what' comments
2. Add 'why' where non-obvious
3. Comment analyzer checks accuracy
4. Remove noise

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Find a comment that restates code
- Find a comment that no longer matches the code
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

ciembor clean-code and Ousterhout, plus Anthropic pr-review-toolkit comment-analyzer (finds stale or narrating comments). Amalgam: comments carry intent, constraints and gotchas only.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under MIT (see SOURCES.md for the sources it was adapted from).

## Test plan

- Test app: App A (CLI tool)
- Phase: Build
- Test order: slot 23
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
