<!-- Installed from ai-sdlc-loop skills/9.10-human-approves-learned-changes/SOURCES.md at 83a5d656cc7f by scripts/new-project.sh, licence notes added. Licence: MIT, see the project's LICENSE. -->

# Sources for 9.10 human-approves-learned-changes

Principle: 9.10 A human approves each learned change before it goes live
Licence status: clean.

## Dedupe summary

claude-reflect /reflect (approval per fix), Anthropic hookify conversation-analyzer, SkillOpt adopt and caveman-learn: a human approves each learned change. This is the one human touchpoint in the loop.

## Adapted sources (licence-clean)

Links are pinned to the commit checked on 26 Nov 2026. * marks a primary source the principle cites.

| Source | Repo | Licence |
|---|---|---|
| *[BayramAnnakov/reflect](https://github.com/BayramAnnakov/claude-reflect/blob/b6c42326903af3dd2bf3772b979730a44d8548ca/commands/reflect.md) | BayramAnnakov/claude-reflect | MIT |
| *[BayramAnnakov/claude-reflect](https://github.com/BayramAnnakov/claude-reflect/blob/b6c42326903af3dd2bf3772b979730a44d8548ca/SKILL.md) | BayramAnnakov/claude-reflect | MIT |
| *[anthropics/conversation-analyzer](https://github.com/anthropics/claude-plugins-official/blob/0fbfda5a91f4adc311daca25acc99132f40f0b6e/plugins/hookify/agents/conversation-analyzer.md) | anthropics/claude-plugins-official | Apache-2.0 (plugin LICENSE) |
| *[microsoft/skillopt-sleep](https://github.com/microsoft/SkillOpt/blob/dc0b5e654cafa1073a2819086151c1e0d13012f0/plugins/claude-code/commands/skillopt-sleep.md) | microsoft/SkillOpt | MIT |
| *[JuliusBrussee/caveman-learn](https://github.com/JuliusBrussee/caveman/blob/e74a11ccdb38b98d15c9f9545787c907dd15f0ab/skills/caveman-learn/SKILL.md) | JuliusBrussee/caveman | Apache-2.0 |
| [muratcankoylan/harness-engineering](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering/blob/d9202c76d6dc8351e648badb576a6e9b5aae1e7f/skills/harness-engineering/SKILL.md) | muratcankoylan/Agent-Skills-for-Context-Engineering | MIT |
| [wshobson/git-workflow](https://github.com/wshobson/agents/blob/c96b5f6552dba32e4492307493ee613581430715/plugins/git-pr-workflows/commands/git-workflow.md) | wshobson/agents | MIT |
| [wshobson/legacy-modernize](https://github.com/wshobson/agents/blob/c96b5f6552dba32e4492307493ee613581430715/plugins/framework-migration/commands/legacy-modernize.md) | wshobson/agents | MIT |
| [wshobson/performance-optimization](https://github.com/wshobson/agents/blob/c96b5f6552dba32e4492307493ee613581430715/plugins/application-performance/commands/performance-optimization.md) | wshobson/agents | MIT |
| [BayramAnnakov/reflect-skills](https://github.com/BayramAnnakov/claude-reflect/blob/b6c42326903af3dd2bf3772b979730a44d8548ca/commands/reflect-skills.md) | BayramAnnakov/claude-reflect | MIT |

## This skill's licence

Text: MIT, like the project it is installed in (LICENSE at the project root). Adapted from AI SDLC Loop, by Shravi Limited and contributors, https://github.com/mitulamin/ai-sdlc-loop. Keyword-matched sources are candidates: the comparison above is based on the primary sources' matching passages, not every line of every file.

## Licence notices for the adapted sources

Each source below keeps its own licence. This skill adapts it: the wording is changed, shortened and combined with the other sources.

- BayramAnnakov/claude-reflect (MIT): Copyright (c) 2025 Bayram Annakov. Licence file: https://github.com/BayramAnnakov/claude-reflect/blob/b6c42326903af3dd2bf3772b979730a44d8548ca/LICENSE
- anthropics/claude-plugins-official (Apache License 2.0): copyright notice as in its licence file. Licence file: https://github.com/anthropics/claude-plugins-official/blob/0fbfda5a91f4adc311daca25acc99132f40f0b6e/LICENSE. Modified: material from this source was adapted, reworded and combined with other sources
- microsoft/SkillOpt (MIT): Copyright (c) 2026 Microsoft Corporation. Licence file: https://github.com/microsoft/SkillOpt/blob/dc0b5e654cafa1073a2819086151c1e0d13012f0/LICENSE
- JuliusBrussee/caveman (Apache License 2.0): copyright notice as in its licence file. Licence file: https://github.com/JuliusBrussee/caveman/blob/e74a11ccdb38b98d15c9f9545787c907dd15f0ab/LICENSE. Modified: material from this source was adapted, reworded and combined with other sources
- muratcankoylan/Agent-Skills-for-Context-Engineering (MIT): Copyright (c) 2025 Context Engineering Agent Skills Contributors. Licence file: https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering/blob/d9202c76d6dc8351e648badb576a6e9b5aae1e7f/LICENSE
- wshobson/agents (MIT): Copyright (c) 2024 Seth Hobson. Licence file: https://github.com/wshobson/agents/blob/c96b5f6552dba32e4492307493ee613581430715/LICENSE
