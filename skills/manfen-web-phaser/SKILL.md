---
name: manfen-web-phaser
description: Phaser 4.2+ and Phaser AE 3.0 micro-kernel adapter for 2D web games. Prevents Phaser 3 legacy API hallucinations and enforces clean Scene lifecycle, delta clamping, and Arcade Physics.
---

# Manfen Web Phaser (4.2+ / AE 3.0)

## When to use

- Browser 2D games using `phaser` (4.2+) or `@phaser-ae/kernel` (Phaser AE 3.0).
- Structuring Scenes, asset preloading, Arcade Physics, input handling, and HUD overlays.
- Not for: raw PixiJS rendering without a game framework (use `manfen-web-pixijs`) or 3D games (use `manfen-web-threejs`).

## Modern Phaser 4.2+ / AE rules

- **Verify installed version**: inspect `package.json` first; write strictly for the installed Phaser 4.2+ or `@phaser-ae/kernel` API surface.
- **Scene lifecycle**: keep `preload()` strictly for asset registration, `create()` for object/collider wiring, and `update(time, delta)` for frame logic with `const dt = Math.min(delta, 50) / 1000`.
- **Scaling**: configure `scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH }` with explicit logical width/height.
- **Physics**: register colliders/overlaps once in `create()`, use static groups for level geometry, and object pools (`group.get()`) for bullets/particles.
- **HUD layering**: run HUD in a parallel `UIScene` launched via `this.scene.launch('UIScene')` and communicate through `this.events` or a typed event bus, never tight scene coupling.
- **Clean restart**: remove custom event listeners on `Events.SHUTDOWN` before `this.scene.restart()` to avoid duplicate handlers.

## Gotchas

- **Phaser 3 legacy pipelines**: do not use removed Phaser 3 `WebGLPipeline` / `PostFXPipeline` subclass boilerplate or deprecated `setPipeline()` string hacks in Phaser 4.2+; use Phaser 4 render nodes / filters or AE kernel hooks.
- **Unclamped `delta`**: Phaser passes `delta` in milliseconds; forgetting `/ 1000` or omitting a max clamp causes physics tunneling after backgrounding a tab.
- **Event listener leaks**: attaching `this.game.events.on(...)` in `create()` without `this.events.once('shutdown', ...)` fires callbacks 2x, 3x on restart.
- **Missing asset keys**: spawning sprites in `create()` before assets finish loading in `preload()` yields invisible textures or runtime errors.

## Self-check

- `npm run build` succeeds with 0 errors?
- Restarting the game 3 times in a row keeps score, physics, and event listeners clean (no duplicate triggers)?
- Arrow keys and Space do not scroll the host page?

## Version baseline

- Checked at: `2026-12-31`
- Target: Phaser `4.2.x` / Phaser AE `3.0`
