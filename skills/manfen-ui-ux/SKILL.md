---
name: manfen-ui-ux
description: Game HUD, menu flow, responsive safe areas, keyboard/gamepad focus navigation, and zero-overlap visual contrast checks across desktop and mobile viewports.
---

# Manfen UI & UX

## When to use

- Designing or fixing title screens, HUD bars/counters, pause menus, game-over/restart overlays, and mobile/desktop responsive scaling.
- Resolving overlapping text, buttons clipped outside the viewport, low contrast, or broken keyboard/gamepad menu focus.
- Not for: gameplay feel/juice (use `manfen-game-feel`) or engine-specific rendering setup (use `manfen-web-*` / `manfen-godot-scenes`).

## Core game UI rules

- **Safe areas & margins**: keep HUD anchored inside a `>= 16px` (or `4%` viewport) safe inset; respect `env(safe-area-inset-*)` on mobile web and `MarginContainer` in Godot.
- **Single-glance hierarchy**: top-left for vital state (HP/lives), top-right for score/timer/pause; never cover the center 60% gameplay zone during active play.
- **Pointer-event pass-through**: non-interactive HUD overlays must use `pointer-events: none` (Web) or `MOUSE_FILTER_IGNORE` (Godot) so invisible containers never swallow gameplay clicks.
- **Keyboard & gamepad flow**: every menu screen (Start, Pause, Game Over) must have an obvious default focused button and respond to `Enter`/`Space` (confirm) and `Escape` (pause/back).
- **Contrast & legibility**: enforce `>= 4.5:1` text contrast (dark translucent pill/backdrop behind HUD text) and tabular numerals (`font-variant-numeric: tabular-nums`) so changing scores never jitter horizontally.

## Gotchas

- **Invisible panel swallowing input**: full-screen HUD wrappers without `pointer-events: none` / `MOUSE_FILTER_IGNORE` silently block mouse aiming or taps.
- **Hardcoded pixel coordinates**: placing buttons at `x: 1100` clips them off-screen on `1280×720`, `800×600`, or narrow mobile viewports; always anchor relative to viewport edges or flex/container layouts.
- **Unreachable restart**: a Game Over screen without both a visible button and a keyboard shortcut (`R` / `Enter`) slows playtesting and frustrates players.
- **Font overlap on localization/high scores**: test HUD with 6-digit scores (`999,999`) and both `1280×720` and `390×844` viewports.

## Self-check

- Tested screenshots at desktop (`1280×720`) and narrow viewport (`390×844`) with 0 text overlaps and 0 clipped buttons?
- Non-interactive HUD containers allow gameplay pointer events to pass through?
- Start → Play → Pause → Game Over → Restart works via both mouse/touch and keyboard?

## Version baseline

- Checked at: `2026-12-31`
- Scope: Web DOM/Canvas HUD & Godot 4 Control nodes
