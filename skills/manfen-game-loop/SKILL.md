---
name: manfen-game-loop
description: Cross-session playable iteration loop with a compact journal resume protocol so agents resume game development cleanly without losing state or breaking playable builds.
---

# Manfen Game Loop

## When to use

- Multi-session or multi-feature game builds where work spans more than one prompt or agent turn.
- Resuming an existing game repo after a break, crash, or handoff.
- Not for: initial 0-to-1 greenfield scoping (use `manfen-8step-slice`) or engine selection (use `manfen-router`).

## Playable iteration cycle

Run every feature through one tight loop before starting the next:

1. **Resume**: read `PROGRESS.md` (or `JOURNAL.md`) + `git status` + last test report. Never guess prior state.
2. **Scope 1 delta**: pick exactly one player-visible improvement or bugfix (≤ 15 min implementation).
3. **Config-first**: put tunable values (speed, HP, gravity, spawn rate) into `src/config.ts` / JSON / Godot `Resource`, not scattered literals.
4. **Build & verify**: run the engine build + playtest (`manfen-web-playtest` or `manfen-godot-headless-test`).
5. **Journal**: append a 5-line entry (date, change, verification evidence, known issues, next single step) to `PROGRESS.md`.

## Cross-session resume contract

Keep `PROGRESS.md` under 120 lines by rolling completed milestones into a 1-line summary:

```markdown
## Current State
- Engine: Three.js r187 | Phase: core-loop | Last verified: PASS (0 errors)
- Next step: Add hit-stop and coyote time to player jump
- Known issues: Mobile HUD slightly clipped at 360px width
```

## Gotchas

- **Blind continuation**: editing code without reading the last verification state repeats already-fixed regressions.
- **Unplayable commits**: never end a turn with a broken build, missing restart flow, or unverified refactor.
- **Journal bloat**: dumping full logs or transcripts into `PROGRESS.md` wastes context tokens on every resume; store raw logs in `qa-evidence/`.
- **Silent scope creep**: adding 4 features in one turn hides which change introduced a console error or FPS drop.

## Self-check

- Did the session start by reading `PROGRESS.md` and verifying current build status?
- Is the game still playable end-to-end (start → play → end → restart) after this turn?
- Was `PROGRESS.md` updated with verification evidence and the next single step?

## Version baseline

- Checked at: `2026-12-31`
- Compatible with: `manfen-router`, `manfen-8step-slice`, all Web & Godot 4 adapters
