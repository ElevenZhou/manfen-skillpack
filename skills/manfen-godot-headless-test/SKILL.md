---
name: manfen-godot-headless-test
description: Godot 4.7/4.8 headless CI verification adapter. Runs --headless --check-only, GUT/gdUnit4 or SceneTree runners with strict non-zero exit codes, and Godot MCP runtime visual checks.
---

# Manfen Godot Headless Test & CI

## When to use

- Validating any Godot 4 project before claiming a feature or fix is complete.
- Wiring CI test gates (`godot --headless`, GUT, gdUnit4, or lightweight `SceneTree` test scripts) and Godot MCP live scene verification.
- Not for: Web Playwright verification (use `manfen-web-playtest`) or GDScript refactoring (use `manfen-godot-gdscript`).

## Verification ladder

1. **Static parse & resource check** (fast gate):
   ```powershell
   godot --headless --path . --check-only --quit
   ```
2. **Automated test suite** (GUT / gdUnit4 / SceneTree runner):
   - Always exit with explicit status code `quit(0)` on pass and `quit(1)` on any failure or `SCRIPT ERROR`.
   - Scan stderr/stdout in CI for `SCRIPT ERROR:` or `Parse Error:` because `--headless` can occasionally exit `0` after logging script errors.
3. **Runtime visual & input check (Godot MCP)**:
   - When connected to Godot MCP, launch the main scene, drive key/action inputs (`ui_accept`, movement), capture a runtime screenshot, and inspect for black screens, HUD clipping, or frozen actors.

## Gotchas

- **Silent exit `0` on `SCRIPT ERROR`**: Godot headless runs may return exit code `0` even when a script throws at runtime; your CI wrapper MUST fail if output matches `SCRIPT ERROR|Parse Error|Failed to load resource`.
- **Hanging headless runner**: forgetting `quit(0)` at the end of a `SceneTree` test script or awaiting a signal that never fires hangs CI until timeout; always attach a watchdog timer.
- **Unimported assets in fresh CI**: a clean checkout without `.godot/` needs one `godot --headless --path . --import --quit` pass before running tests that load `uid://` or imported textures.
- **Skipping runtime checks**: `--check-only` catches syntax errors but does not catch broken physics, black 3D lighting, or overlapping Control nodes.

## Self-check

- Did `godot --headless --path . --check-only --quit` exit `0` with zero `SCRIPT ERROR` / `Parse Error` lines?
- Does the automated test runner return non-zero when an assertion intentionally fails?
- If Godot MCP is available, was the live scene started and screenshot-verified?

## Version baseline

- Checked at: `2026-12-31`
- Target: Godot `4.7 / 4.8`, GUT / gdUnit4 / SceneTree headless runners, Godot MCP
