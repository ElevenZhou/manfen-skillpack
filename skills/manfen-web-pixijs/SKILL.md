---
name: manfen-web-pixijs
description: PixiJS v8.24+ async initialization and WebGPU/WebGL rendering adapter. Blocks legacy v7 synchronous constructor patterns and enforces v8 Graphics, Assets, and Ticker idioms.
---

# Manfen Web PixiJS (v8.24+)

## When to use

- Browser 2D games, custom renderers, or playable ads using `pixi.js` v8.24+.
- Setting up async `Application`, `Assets` loading, `Container`/`Sprite` scene graphs, pointer events, and `Ticker` loops.
- Not for: full battery-included 2D physics/scenes (use `manfen-web-phaser`) or 3D WebGL/WebGPU (use `manfen-web-threejs`).

## Modern PixiJS v8.24+ rules

- **Async init mandatory**: always instantiate empty and await init:
  ```ts
  const app = new Application();
  await app.init({ preference: 'webgpu', resizeTo: window, antialias: true, resolution: Math.min(window.devicePixelRatio, 2), autoDensity: true });
  document.body.appendChild(app.canvas);
  ```
- **Canvas property**: mount `app.canvas` (v8), never deprecated `app.view`.
- **Assets**: load textures asynchronously via `await Assets.load(url)` before creating sprites.
- **v8 Graphics API**: draw geometry first, then apply `.fill(color)` or `.stroke({ width, color })` (e.g., `g.rect(0, 0, 32, 32).fill(0x22c55e)`).
- **Ticker**: clamp `ticker.deltaMS` (`const dt = Math.min(ticker.deltaMS, 50) / 1000`) inside `app.ticker.add(...)`.
- **Container leaves**: in v8, only `Container` holds children; do not call `addChild()` on `Sprite`, `Graphics`, or `Text` leaves.

## Gotchas

- **Legacy v7 sync constructor**: `new PIXI.Application({ width: 800, height: 600 })` without `await app.init(...)` is broken in v8 and leaves `app.canvas` undefined or blank.
- **Deprecated `beginFill`/`endFill`**: v7 `g.beginFill(0xff0000); g.drawRect(...); g.endFill();` is replaced in v8 by `g.rect(...).fill(0xff0000)`.
- **Deprecated `app.view`**: use `app.canvas`; `app.view` is legacy v7.
- **Sprite children**: adding child nodes to a `Sprite` throws or warns in v8; wrap both in a parent `Container`.
- **Pointer drag exit**: bind `globalpointermove` and `pointerupoutside` on stage with `app.stage.hitArea = app.screen` so fast drags do not stall at sprite edges.

## Self-check

- Zero occurrences of sync `new PIXI.Application({ ... })`, `app.view`, or `beginFill(`?
- `await app.init(...)` completes before mounting `app.canvas` and starting the ticker?
- `npm run build` and headless browser render show non-zero canvas with 0 console errors?

## Version baseline

- Checked at: `2026-12-31`
- Target: PixiJS `v8.24+` (WebGPU / WebGL2)
