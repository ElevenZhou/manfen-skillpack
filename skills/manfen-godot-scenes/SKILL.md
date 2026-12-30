---
name: manfen-godot-scenes
description: Godot 4.7/4.8 scene tree and TileMapLayer adapter. Blocks deprecated TileMap usage, protects uid:// and res:// integrity, and enforces safe scene instantiation and .godot/ hygiene.
---

# Manfen Godot Scenes & TileMapLayer

## When to use

- Designing `.tscn` hierarchies, spawning reusable scenes, configuring autoloads, or building 2D tile levels with `TileMapLayer`.
- Auditing broken `res://` paths, `uid://` references, or `"Node not found"` runtime errors.
- Not for: GDScript syntax/typing (use `manfen-godot-gdscript`) or collision masks/Jolt setup (use `manfen-godot-physics`).

## Modern Godot 4.7 / 4.8 scene rules

- **`TileMapLayer` only**: build 2D tile layers as sibling `TileMapLayer` nodes sharing one `TileSet` resource. Never create deprecated multi-layer `TileMap` nodes.
- **Safe instantiation**: preload with `@export var bullet_scene: PackedScene`, instantiate via `var inst: Node2D = bullet_scene.instantiate()`, set transform, then `parent.add_child(inst)`.
- **`res://` & `uid://` integrity**: every `ext_resource` path and `uid://` in `.tscn`/`.tres` must match an existing file; never hand-invent random `uid://` strings or duplicate `id` tags.
- **Unique node names**: prefer `%HealthBar` scene-unique names or `@export var target: Node` over brittle relative paths like `../../../UI/HealthBar`.
- **Cache safety**: never delete, hand-edit, or corrupt `.godot/` cache files during normal edits.

## Gotchas

- **Deprecated `TileMap` node**: Godot 4.3+ deprecated `TileMap` in favor of `TileMapLayer`; methods like `set_cell(layer_idx, coords, ...)` with a leading layer integer do not match `TileMapLayer.set_cell(coords, source_id, atlas_coords)`.
- **Orphan `ext_resource` after rename**: moving or renaming a `.gd`/`.tscn`/`.png` outside Godot leaves stale `res://` paths that break headless scene loading.
- **Modifying shared `.tres` resources**: mutating a loaded `Resource` at runtime edits every instance sharing it; call `.duplicate(true)` or `.duplicate_deep()` for per-instance state.
- **Freed instance access**: always guard cached node references with `is_instance_valid(node)` before calling methods after `queue_free()`.

## Self-check

- Zero `type="TileMap"` nodes in `.tscn` files (all tile layers use `TileMapLayer`)?
- Every `res://` path referenced in `.tscn`, `.tres`, and `.gd` files exists on disk?
- `godot --headless --path . --check-only --quit` exits `0` with no missing resource warnings?

## Version baseline

- Checked at: `2026-12-31`
- Target: Godot `4.7 / 4.8` (`TileMapLayer`, `uid://` resource graph)
