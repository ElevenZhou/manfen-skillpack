---
name: manfen-perf-budget
description: Playgama-style game performance triage and budget enforcement: fix JS/CPU time first, then reduce draw calls, then optimize GPU fillrate, with 60fps mobile caps and object pooling.
---

# Manfen Performance Budget

## When to use

- Diagnosing frame drops, GC stutter, high draw calls, mobile thermal throttling, or slow initial load times.
- Running a pre-ship performance audit during step 7/8 of `manfen-8step-slice`.
- Not for: premature optimization before the core playable slice exists (finish `manfen-8step-slice` step 5 first).

## Strict triage order (never invert)

Always measure and optimize in this exact sequence:

1. **JS / CPU frame time first (`< 8ms` target on desktop, `< 12ms` on mobile)**:
   - Eliminate per-frame allocations (`new Vector3()`, `Array.filter()`, temporary strings/closures) inside `update()` / `_process()`.
   - Pool bullets, enemies, particles, and floating damage texts instead of spawning/destroying every frame.
   - Replace $O(n^2)$ collision loops with spatial hash grids, quadtrees, or engine physics layers.
2. **Draw calls second (`<= 100` web / `<= 60` mobile target)**:
   - Batch sprites via texture atlases (`PixiJS` / `Phaser`), use `InstancedMesh` / merged static geometry in Three.js, and share materials.
   - Avoid unique material clones per enemy when tint/instance attributes suffice.
3. **GPU fillrate & memory third**:
   - Cap DPR (`Math.min(window.devicePixelRatio, 2)`), limit shadow map resolution (`1024`–`2048`) and real-time shadow-casting lights (`<= 1` directional).
   - Minimize full-screen alpha overdraw and heavy multi-pass post-processing on mobile.
   - Compress textures (KTX2/WebP) and meshes (Draco) so initial payload stays lean (`<= 15 MB` web target).

## Gotchas

- **Optimizing shaders while JS is leaking GC**: spending hours on fragment shaders when `update()` allocates 2,000 objects/sec fixes nothing; profile CPU first.
- **Uncapped DPR + post-processing**: 3x mobile DPR multiplies pixel count by 9x; always cap DPR at `2` (or `1.5` on low-end mobile).
- **Dynamic shadows on every light**: multiple shadow-casting `PointLight`s multiply draw calls by 6x per light.
- **Unbounded particle/projectile arrays**: missing off-screen culling or pool caps causes monotonic FPS decay over 2–3 minutes of play.

## Self-check

- Measured steady-state frame time, draw calls (`renderer.info.render.calls` or Godot Profiler), and memory over 60 seconds of active play?
- Zero per-frame object allocations in hot update loops and active pooling for projectiles/particles?
- DPR capped at `<= 2` and initial web bundle/asset payload within target budget?

## Version baseline

- Checked at: `2026-12-31`
- Methodology: Playgama triage order (CPU/JS → Draw Calls → GPU Fillrate)
