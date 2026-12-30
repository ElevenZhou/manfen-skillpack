---
name: manfen-web-playtest
description: Playwright headless verification and visual inspection gate for Web games. Enforces SwiftShader WebGL flags, 0 console/page errors, real input simulation, and screenshot checks.
---

# Manfen Web Playtest

## When to use

- After building or modifying any Web game (Three.js, Phaser, PixiJS, Canvas) before claiming completion.
- Verifying start screen, active gameplay, input response, win/lose settlement, and restart flow in a real browser.
- Not for: Godot desktop/mobile tests (use `manfen-godot-headless-test`) or profiling deep GPU bottlenecks (pair with `manfen-perf-budget`).

## Verification gate

Every web game delivery must pass all 5 checks:

1. **Build first**: run `npm run build` with 0 TypeScript or bundler errors.
2. **Headless WebGL launch**: launch Chromium with SwiftShader software WebGL flags so headless CI never fails on missing GPU drivers:
   `--use-gl=angle --use-angle=swiftshader --enable-webgl --ignore-gpu-blocklist`
3. **Zero-error gate**: attach listeners for `page.on('console')` (`type === 'error'`) and `page.on('pageerror')`; fail immediately if count > 0.
4. **Real input & state progression**: click Start, dispatch real keyboard/pointer events, wait for animation frames, assert canvas `width > 0 && height > 0` and state/score/position changes.
5. **Visual screenshots**: capture and visually inspect at least 3 PNGs in `qa-evidence/`:
   - `01-start.png` (title/start UI)
   - `02-playing.png` (mid-gameplay after real inputs)
   - `03-end-or-pause.png` (settlement or pause screen)

## Gotchas

- **Blank WebGL canvas in headless CI**: omitting `--use-gl=angle --use-angle=swiftshader` causes Three.js/PixiJS WebGL context creation to fail silently on headless machines.
- **Unserved `file://` URLs**: ES modules and WebAssembly fail under `file://`; always run against a local HTTP server (`vite preview` or `npx serve`).
- **False-positive green tests**: checking only HTTP 200 without asserting `consoleErrors === 0`, canvas non-blank pixels, and real input response misses frozen loops.
- **Unchecked screenshots**: taking screenshots without inspecting them misses overlapping HUD text, clipped buttons, and off-screen sprites.

## Self-check

- Did `npm run build` and `npm run verify` (or Playwright script) exit `0`?
- Are `console.error` and `pageerror` counts both strictly `0`?
- Were `01-start.png`, `02-playing.png`, and `03-end-or-pause.png` captured and visually checked for overlaps or clipping?

## Version baseline

- Checked at: `2026-12-31`
- Target: Playwright + Chromium headless with ANGLE SwiftShader WebGL2
