# Changelog

All notable changes to **Manfen SkillPack** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-12-31

### Added
- **15 curated `SKILL.md` skills** organized into 4 pillars (`skills-manifest.json`):
  - *Router & Loop*: `manfen-router`, `manfen-game-loop`, `manfen-8step-slice`
  - *Web Adapters*: `manfen-web-threejs` (r187), `manfen-web-phaser` (4.2.x / AE 3.0), `manfen-web-pixijs` (8.24), `manfen-web-playtest`
  - *Godot Adapters*: `manfen-godot-gdscript`, `manfen-godot-scenes`, `manfen-godot-physics`, `manfen-godot-headless-test` (Godot 4.7 / 4.8)
  - *Craft & Assets*: `manfen-game-feel`, `manfen-ui-ux`, `manfen-perf-budget`, `manfen-blender-gltf` (Blender 5.2 LTS)
- **23 automated evaluation cases** (`evals/cases.json`) covering engine routing, phase context budget enforcement (max 3 domain skills + 1 engine adapter), and anti-hallucination guardrails against deprecated APIs.
- **Node.js CI validator** (`scripts/validate-skills.mjs`) verifying frontmatter, line budgets, required sections, version baselines, orphan directories, and all evals, outputting `qa-evidence/validation-report.json`.
- **Idempotent installer** (`scripts/install-manfen-skills.ps1`) to deploy skills into `.agents/skills/` and configure `AGENTS.md`.
- **Open-source community infrastructure**: `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, GitHub Issue/PR templates, and GitHub Actions CI (`.github/workflows/ci.yml`).
