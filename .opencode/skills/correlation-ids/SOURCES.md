<!-- Installed from ai-sdlc-loop skills/5.9-correlation-ids/SOURCES.md at 83a5d656cc7f by scripts/new-project.sh, licence notes added. Licence: MIT, see the project's LICENSE. -->

# Sources for 5.9 correlation-ids

Principle: 5.9 Create a correlation ID at the boundary and attach it to every log line
Licence status: clean.

## Dedupe summary

Addy observability, ciembor release-it and OTel semantic conventions (ollygarden): create a correlation/trace id at the boundary and attach it everywhere.

## Adapted sources (licence-clean)

Links are pinned to the commit checked on 26 Nov 2026. * marks a primary source the principle cites.

| Source | Repo | Licence |
|---|---|---|
| *[addyosmani/observability-and-instrumentation](https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/skills/observability-and-instrumentation/SKILL.md) | addyosmani/agent-skills | MIT |
| *[ciembor/release-it](https://github.com/ciembor/agent-rules-books/blob/893a88a6fce3a80c565bf39ac65021b43a8b2990/release-it/SKILL.md) | ciembor/agent-rules-books | MIT |
| *[ollygarden/otel-semantic-conventions](https://github.com/ollygarden/opentelemetry-agent-skills/blob/402ffc259169b799f5dcc1648a21957ff475dbb3/skills/otel-semantic-conventions/SKILL.md) | ollygarden/opentelemetry-agent-skills | Apache-2.0 |
| [wshobson/python-observability](https://github.com/wshobson/agents/blob/c96b5f6552dba32e4492307493ee613581430715/plugins/python-development/skills/python-observability/SKILL.md) | wshobson/agents | MIT |
| [wshobson/error-analysis](https://github.com/wshobson/agents/blob/c96b5f6552dba32e4492307493ee613581430715/plugins/error-diagnostics/commands/error-analysis.md) (identical copy in 2 plugins) | wshobson/agents | MIT |

## This skill's licence

Text: MIT, like the project it is installed in (LICENSE at the project root). Adapted from AI SDLC Loop, by Shravi Limited and contributors, https://github.com/mitulamin/ai-sdlc-loop. Keyword-matched sources are candidates: the comparison above is based on the primary sources' matching passages, not every line of every file.

## Licence notices for the adapted sources

Each source below keeps its own licence. This skill adapts it: the wording is changed, shortened and combined with the other sources.

- addyosmani/agent-skills (MIT): Copyright (c) 2025 Addy Osmani. Licence file: https://github.com/addyosmani/agent-skills/blob/e997ac5b9a74eab332d5e9793bb38a38c8cfdd74/LICENSE
- ciembor/agent-rules-books (MIT): Copyright (c) 2026 Maciej Ciemborowicz. Licence file: https://github.com/ciembor/agent-rules-books/blob/893a88a6fce3a80c565bf39ac65021b43a8b2990/LICENSE
- ollygarden/opentelemetry-agent-skills (Apache License 2.0): copyright notice as in its licence file. Licence file: https://github.com/ollygarden/opentelemetry-agent-skills/blob/402ffc259169b799f5dcc1648a21957ff475dbb3/LICENSE. Modified: material from this source was adapted, reworded and combined with other sources
- wshobson/agents (MIT): Copyright (c) 2024 Seth Hobson. Licence file: https://github.com/wshobson/agents/blob/c96b5f6552dba32e4492307493ee613581430715/LICENSE
