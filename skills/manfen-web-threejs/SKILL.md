---
name: manfen-web-threejs
description: Three.js r187+ WebGPU/WebGL2 adapter. Enforces Timer over removed Clock, PCFShadowMap, ACESFilmicToneMapping, DPR cap, and explicit GPU resource disposal.
---

# Manfen Web Three.js (r187+)

## When to use

- Browser 3D games using `three` (r187+) or `@threenative/core` in TypeScript/JavaScript.
- Setting up renderer, camera, lighting, game loop, resize handling, and GPU cleanup.
- Not for: 2D Canvas/WebGL games (use `manfen-web-phaser` or `manfen-web-pixijs`) or Blender asset authoring (use `manfen-blender-gltf`).

## Modern r187+ baseline rules

- **Timing**: use `THREE.Timer` (`timer.update(ts); const dt = Math.min(timer.getDelta(), 0.05);`). Never use removed/deprecated `THREE.Clock`.
- **Renderer**: prefer `WebGPURenderer` when targeting WebGPU with `await renderer.init()`, or `WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })` for broad WebGL2 compatibility.
- **Tone mapping & color**: set `renderer.toneMapping = THREE.ACESFilmicToneMapping`, `renderer.toneMappingExposure = 1.0`, `renderer.outputColorSpace = THREE.SRGBColorSpace`.
- **Shadows**: use `renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;` (avoid unmaintained/deprecated soft shadow variants).
- **DPR cap**: always clamp pixel ratio: `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))`.
- **Loop & resize**: drive updates with `renderer.setAnimationLoop(frame)` and update `camera.aspect`, `camera.updateProjectionMatrix()`, and `renderer.setSize(w, h)` on resize.
- **Disposal**: on scene teardown/restart, call `.dispose()` on geometries, materials, textures, and render targets to prevent WebGL context loss.

## Gotchas

- **Deprecated `THREE.Clock`**: hallucinating `new THREE.Clock()` causes deprecation/removal breakage in r187+ and huge delta spikes after tab switching; always use `Timer` + delta clamp (`<= 0.05s`).
- **Uncapped DPR**: setting `renderer.setPixelRatio(window.devicePixelRatio)` without `Math.min(..., 2)` melts 3x–4x mobile GPUs.
- **Per-frame allocations**: never allocate `new THREE.Vector3()` or `new THREE.Matrix4()` inside `setAnimationLoop`; reuse module-scoped scratch objects.
- **Black scene**: PBR materials (`MeshStandardMaterial`) appear black without lights or `scene.environment` PMREM/HDR lighting.
- **Keyboard scroll**: call `e.preventDefault()` on arrow keys and Space so the page never scrolls during gameplay.

## Self-check

- `npm run build` passes with 0 TypeScript/bundler errors?
- Zero occurrences of `new THREE.Clock` or uncapped `devicePixelRatio`?
- Scene restart disposes previous meshes/textures and canvas resizes cleanly?

## Version baseline

- Checked at: `2026-12-31`
- Target: Three.js `r187+` (WebGPU / WebGL2)
