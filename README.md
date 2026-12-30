# Manfen SkillPack（满分游戏技能库）

[![CI](https://github.com/ElevenZhou/manfen-skillpack/actions/workflows/ci.yml/badge.svg)](https://github.com/ElevenZhou/manfen-skillpack/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Release](https://img.shields.io/badge/Release-v0.1.0-brightgreen.svg)](https://github.com/ElevenZhou/manfen-skillpack/releases/tag/v0.1.0)
[![Skills & Evals](https://img.shields.io/badge/Catalog-15%20Skills%20%2F%2023%20Evals-orange.svg)](skills-manifest.json)

> **品牌**：满分（Manfen） · **方向**：技能包（跨宿主、带预算控制与 CI 对抗测试的游戏开发 Agent 技能库）

## 明星队基因融合（优中选优）

Manfen SkillPack 整合了 2026 年底 Top 10 游戏技能包的最优实践，解决“技能太多污染上下文、版本过时导致 API 幻觉、只有空泛原则没有可验证测试”三大痛点：

1. **awesome-gamedev-agent-skills v3.1 智能路由 + `game-loop`**：在 `AGENTS.md` 加一行自动触发路由器，根据项目文件特征（`project.godot` / `three` / `phaser` / `pixi.js`）自动选中对应技能，支持跨会话断点续跑。
2. **open-game-skills 严格上下文预算 + 技能评测集**：硬性规定**每个开发阶段最多加载 3 个领域技能 + 1 个引擎适配器**；每个技能附带正常/边界/对抗测试用例，用 CI 检验技能是否真的防住了幻觉。
3. **downbelow-skills 极简 8 步可玩闭环**：抛弃 49 个 Agent 角色扮演的官僚开销，用 `start → brief → engine → slice → playtest → fix → polish → ship` 8 步单进度文件稳定推进。
4. **htdt/godogen + Playgama 视觉与性能验收技能**：内置无头浏览器/引擎截图、录屏、Draw Call 与帧耗时分析（先修 JS → 再降 Draw Call → 最后优 GPU）、CC0 资产调色板管线。
5. **EL4CTEO/blender-skills 3D 资产工作流**：补齐 Blender 5.2+ 低模建模、UV、烘焙、减面与 glTF/Draco/KTX2 导出规范。

## 兼容宿主

支持所有遵循 `SKILL.md` 标准的 Coding Agent：**OpenCode、Claude Code、Codex、Cursor、Windsurf、Cline、Gemini CLI、GitHub Copilot、Antigravity**。

## 目录结构

```text
manfen-skillpack/
├── README.md
├── AGENTS.md
├── skills-manifest.json                  # 15 个技能目录、版本基线与阶段预算配置
├── evals/
│   └── cases.json                        # 正常 + 边界 + 反幻觉对抗评测用例
├── scripts/
│   ├── validate-skills.mjs               # Node.js CI 校验器（生成 qa-evidence/validation-report.json）
│   └── install-manfen-skills.ps1         # 一键安装脚本（幂等写入 .agents/skills/ 与 AGENTS.md）
├── qa-evidence/
│   └── validation-report.json            # 最新 CI 校验报告
└── skills/                               # 15 个精炼 SKILL.md（4 大支柱）
    ├── manfen-router/
    ├── manfen-game-loop/
    ├── manfen-8step-slice/
    ├── manfen-web-threejs/
    ├── manfen-web-phaser/
    ├── manfen-web-pixijs/
    ├── manfen-web-playtest/
    ├── manfen-godot-gdscript/
    ├── manfen-godot-scenes/
    ├── manfen-godot-physics/
    ├── manfen-godot-headless-test/
    ├── manfen-game-feel/
    ├── manfen-ui-ux/
    ├── manfen-perf-budget/
    └── manfen-blender-gltf/
```

## 快速校验与一键安装

```powershell
# 1. 运行反幻觉与预算 CI 校验
node .\scripts\validate-skills.mjs

# 2. 一键安装到目标游戏项目（幂等）
.\scripts\install-manfen-skills.ps1 -TargetDir "C:\path\to\your-game"
```

## 接入方式（任意游戏项目 `AGENTS.md` 首行加入）

```text
For any game-development task, load `manfen-router` first and load at most 3 domain skills + 1 engine adapter per phase.
```

## Manfen (满分) Open-Source Suite

| Project | Role | Repository |
| --- | --- | --- |
| **Manfen WebForge** | Web 游戏脚手架与 Playwright 视觉验收工具箱（Three.js / Phaser / PixiJS） | [ElevenZhou/manfen-webforge](https://github.com/ElevenZhou/manfen-webforge) |
| **Manfen Godot Bridge** | Godot 4 MCP 桥接与无头校验/真机采证工具 | [ElevenZhou/manfen-godot-bridge](https://github.com/ElevenZhou/manfen-godot-bridge) |
| **Manfen GameStudio** | 多阶段 AI 游戏研发工作台与编排流水线 | [ElevenZhou/manfen-gamestudio](https://github.com/ElevenZhou/manfen-gamestudio) |
| **Manfen SkillPack** | 跨宿主、带预算控制与 CI 对抗评测的游戏开发 Agent 技能库（本仓库） | [ElevenZhou/manfen-skillpack](https://github.com/ElevenZhou/manfen-skillpack) |

## Community & Governance

- [Contributing Guide](CONTRIBUTING.md) · [Code of Conduct](CODE_OF_CONDUCT.md) · [Security Policy](SECURITY.md) · [Changelog](CHANGELOG.md) · [MIT License](LICENSE)
