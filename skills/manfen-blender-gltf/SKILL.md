---
name: manfen-blender-gltf
description: Blender 5.2 LTS+ low-poly and PBR 3D asset pipeline for Three.js and Godot 4. Enforces Apply Transforms, clean UVs/PBR baking, triangle budgets, and glTF 2.0 + Draco/KTX2 export.
---

# Manfen Blender to glTF Pipeline (5.2 LTS+)

## When to use

- Creating, cleaning, baking, decimating, or exporting 3D props, characters, or environments from Blender 5.2 LTS+ into Three.js r187+ or Godot 4.7/4.8.
- Troubleshooting inverted normals, giant/tiny imported models, broken pivot origins, or oversized `.glb` files.
- Not for: Three.js runtime scene setup (use `manfen-web-threejs`) or Godot scene tree wiring (use `manfen-godot-scenes`).

## Production export checklist

1. **Real-world scale & orientation**: model in meters (`1 Blender unit = 1m`), facing `-Y` forward / `+Z` up in Blender (glTF exporter converts to `+Y` up automatically).
2. **Apply transforms & origin**: place object origin intentionally (e.g., character feet at `(0, 0, 0)`), then run **Apply Rotation & Scale (`Ctrl+A`)** so `scale == (1, 1, 1)` before export or rigging.
3. **Triangle budget & clean topology**: keep web props `<= 1,500` tris, hero characters `<= 8,000` tris; verify outward normals (`Shift+N`), merge duplicate vertices, and remove hidden interior faces.
4. **PBR materials & UV**: use a single `Principled BSDF` per material with clean non-overlapping UVs (`texel density` consistent) and packed ORM texture (`R: AO, G: Roughness, B: Metallic`) when baking.
5. **glTF 2.0 (`.glb`) export**:
   - Format: `glTF Binary (.glb)` with `+Y Up`, `Apply Modifiers`, `UVs`, `Normals`, `Materials: Export`.
   - Compression: enable **Draco mesh compression** (quantization level 11–14) for geometry and convert heavy PNGs to **KTX2 / WebP** (`<= 1024px` props, `<= 2048px` hero) via `gltf-transform`.

## Gotchas

- **Unapplied scale/rotation**: exporting with `scale != (1, 1, 1)` breaks Jolt/Three.js colliders, animation root motion, and lighting normals.
- **Procedural Blender shader nodes**: Noise/Musgrave/ColorRamp node trees do NOT export to glTF; bake them into image textures (`BaseColor`, `Normal`, `ORM`) first.
- **Missing Draco/KTX2 decoder at runtime**: exporting Draco-compressed `.glb` without configuring `DRACOLoader` in Three.js causes load failures; verify in the target engine immediately.
- **Unpacked or 4K textures on small props**: a single 4K PNG inflates a web `.glb` by 15+ MB and blows the mobile memory budget.

## Self-check

- All exported objects have `scale == (1, 1, 1)`, intentional origin, and verified outward normals?
- `.glb` file size, triangle count, and texture resolutions stay within project perf budget?
- Imported `.glb` renders with correct scale, orientation, and lighting in Three.js or Godot 4 with 0 loader errors?

## Version baseline

- Checked at: `2026-12-31`
- Target: Blender `5.2 LTS+`, glTF 2.0 (`.glb`), Draco + KTX2/WebP
