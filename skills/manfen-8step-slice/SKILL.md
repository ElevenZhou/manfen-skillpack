---
name: manfen-8step-slice
description: Ultra-lean 8-step playable vertical slice workflow backed by a single PROGRESS.md file. Ships a verified playable game without multi-agent bureaucracy or document bloat.
---

# Manfen 8-Step Slice

## When to use

- Starting a new game prototype, game jam entry, or vertical slice from a short prompt.
- Replacing sprawling GDDs or multi-persona agent chains with a single linear path to a playable build.
- Not for: long-running multi-milestone live projects (pair with `manfen-game-loop`) or deep asset authoring (use `manfen-blender-gltf`).

## The 8 steps (single `PROGRESS.md` tracker)

Track all 8 steps in one checklist inside `PROGRESS.md` (`[ ]` / `[x]`):

1. **start**: inspect workspace, confirm target platform (Web or Godot 4) and repo layout.
2. **brief**: write a ≤ 1-page brief (core loop, controls, win/lose condition, visual style, ≤ 5 must-haves).
3. **engine**: pick 1 engine adapter via `manfen-router` and scaffold the minimal runnable project.
4. **slice**: build the minimum playable loop (title/start → controllable player → core mechanic → win/lose → instant restart) with data-driven config.
5. **playtest**: run automated build + headless runtime verification (`manfen-web-playtest` or `manfen-godot-headless-test`) and inspect screenshots.
6. **fix**: resolve all console/script errors, soft-locks, layout overlaps, and broken inputs found in step 5.
7. **polish**: apply targeted juice (`manfen-game-feel`), readable HUD (`manfen-ui-ux`), and budget check (`manfen-perf-budget`).
8. **ship**: produce final build artifact, clean delivery card (implemented list, verification evidence, honest known issues).

## Gotchas

- **Document bloat**: never create 5+ markdown specs before step 4 runs in a browser or Godot window.
- **Emoji/whiteboard placeholders**: even without external art, use layered geometry, contrast palette, particles, and synthesized SFX.
- **Skipping restart**: a slice without a working game-over → restart loop is not a playable slice.
- **Skipping step 5**: declaring done after `npm run build` or syntax check alone is forbidden; visual + runtime evidence is mandatory.

## Self-check

- Does `PROGRESS.md` exist and accurately mark the current step (`1..8`)?
- Is the brief ≤ 1 page with explicit win/lose conditions and controls?
- Has step 5 produced 0-error logs and real screenshots before step 8?

## Version baseline

- Checked at: `2026-12-31`
- Inspired by: Playable-First & 8-step single-file slice methodology
