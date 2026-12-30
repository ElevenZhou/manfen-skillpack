---
name: manfen-router
description: Manfen SkillPack master router. Detects the active game engine and workflow phase, enforcing a strict context budget of at most 3 domain skills plus 1 engine adapter per phase.
---

# Manfen Router

## When to use

- Always load first for any game-development task (new project, feature, bugfix, optimization, or playtest).
- Detects the single active engine adapter from workspace files and selects the right domain skills for the current phase.
- Not for: deep engine implementation details (route to `manfen-web-*` or `manfen-godot-*`) or cross-session journaling (route to `manfen-game-loop`).

## Engine detection rules

Inspect the workspace root once and activate **at most 1 engine adapter**:

- `project.godot` present → `manfen-godot-gdscript` / `manfen-godot-scenes` / `manfen-godot-physics` / `manfen-godot-headless-test` (Godot 4.7/4.8)
- `package.json` depends on `three` or `@threenative/core` → `manfen-web-threejs` (r187+)
- `package.json` depends on `phaser` or `@phaser-ae/kernel` → `manfen-web-phaser` (4.2+ / AE 3.0)
- `package.json` depends on `pixi.js` → `manfen-web-pixijs` (v8.24+)
- No engine files yet → load `manfen-8step-slice` to lock a 1-page brief before choosing an engine.

## Context budget law

- **Hard cap**: at most **3 domain skills + 1 engine adapter** active in any single phase.
- Drop completed-phase skills before loading the next phase's skills (e.g., drop `manfen-blender-gltf` when switching to `manfen-web-playtest`).
- Never load all 15 skills or multiple competing engine adapters into context at once.

## Phase routing map

| Phase | Domain skills (≤ 3) | Engine adapter (≤ 1) |
|---|---|---|
| Brief & slice | `manfen-8step-slice`, `manfen-game-loop` | none or chosen adapter |
| Core build | `manfen-game-loop`, `manfen-ui-ux` | `manfen-web-*` or `manfen-godot-*` |
| Juice & feel | `manfen-game-feel`, `manfen-ui-ux` | active engine adapter |
| Playtest & fix | `manfen-web-playtest` or `manfen-godot-headless-test`, `manfen-perf-budget` | active engine adapter |
| Assets & ship | `manfen-blender-gltf`, `manfen-perf-budget` | active engine adapter |

## Gotchas

- **Budget overflow**: loading > 3 domain skills or > 1 engine adapter dilutes instructions and triggers cross-engine API hallucination.
- **Wrong engine assumption**: never assume Phaser 3 or Godot 3 when `package.json` or `project.godot` specifies Phaser 4 / Godot 4.7+.
- **Premature polish**: do not route to `manfen-perf-budget` or `manfen-blender-gltf` before a playable start→play→end→restart loop exists.
- **Doc bloat**: reject multi-file design doc requests before code runs; route to `manfen-8step-slice`.

## Self-check

- Confirmed active engine from real workspace files (`package.json` or `project.godot`)?
- Active skill count strictly `<= 3 domain + <= 1 engine adapter`?
- Next step maps to a concrete playable or verifiable artifact?

## Version baseline

- Checked at: `2026-12-31`
- Manifest: `skills-manifest.json` (`maxDomainSkillsPerPhase: 3`, `maxEngineAdaptersPerPhase: 1`)
