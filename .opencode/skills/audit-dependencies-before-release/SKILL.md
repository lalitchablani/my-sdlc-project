---
name: audit-dependencies-before-release
description: "Use when before release, or when dependencies change. Amalgamated skill for principle 6.8 (Secure)."
license: CC-BY-SA-4.0
metadata:
  source: "skills/6.8-audit-dependencies-before-release/SKILL.md"
  principles: "6.8"
  principle: "6.8 Audit dependencies against the lockfile before each release"
  category: secure
  status: "draft, untested"
---
<!-- Installed from ai-sdlc-loop skills/6.8-audit-dependencies-before-release/SKILL.md at 83a5d656cc7f by scripts/new-project.sh, adapted for OpenCode (front matter, links and command names). Licence: CC BY-SA 4.0, see NOTICE.md in this skill folder. -->

# 6.8 Audit dependencies before release

Principle 6.8 (Secure): Audit dependencies against the lockfile before each release

## When to use

Before release, or when dependencies change.

## Producer: dos and don'ts

Do:
- Run the ecosystem audit (npm audit, pip-audit) against the lockfile
- Check new deps for maintenance and typosquatting
- Pin and commit the lockfile

Don't:
- Release with known high-severity vulnerabilities unaddressed
- Install unpinned packages in CI

## Steps

1. Run audit
2. Triage results
3. Upgrade or document
4. Reviewer re-runs the audit

## Adversarial reviewer (fresh context, tries to prove the work fails)

- Re-run audit: any high/critical left?
- Find unpinned installs
- Default verdict is FAIL until evidence shows otherwise; report findings to a file with P0-P3 severity.

## How the source skills compare

Addy security-and-hardening, Trail of Bits supply-chain-risk-auditor and wshobson deps-audit/security-dependencies: audit deps against the lockfile before each release.

## Sources

The licence-clean source files are listed with their licences and pinned links in SOURCES.md. Text here is written in our own words and released under CC BY-SA 4.0 (see NOTICE.md and LICENSE-CONTENT in this folder).

## Test plan

- Test app: App C (brownfield bug-fix and refactor)
- Phase: Secure
- Test order: slot 103
- Record results in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/data/scorecard.json (criteria in https://github.com/mitulamin/ai-sdlc-loop/blob/83a5d656cc7fccba5593f49b54fcb22ba6b03885/README.md)
