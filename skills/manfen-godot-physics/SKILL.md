---
name: manfen-godot-physics
description: Godot 4.6+ / 4.7 / 4.8 physics adapter with Jolt 3D default. Covers collision_layer vs collision_mask discipline, Area2D/Area3D hurtboxes, raycasts, and fixed-step stability.
---

# Manfen Godot Physics (Jolt 3D & 2D)

## When to use

- Configuring 2D/3D collision layers & masks, `Area2D`/`Area3D` hitboxes/hurtboxes, `RigidBody` interactions, or `RayCast`/`ShapeCast` queries.
- Debugging objects passing through floors/walls, `body_entered` never firing, or raycasts hitting the emitter itself.
- Not for: basic `CharacterBody2D` movement syntax (use `manfen-godot-gdscript`) or feel/coyote time tuning (use `manfen-game-feel`).

## Modern Godot 4.6+ / 4.7 / 4.8 physics rules

- **Jolt 3D default**: Godot 4.6+ defaults 3D physics to Jolt (`physics/3d/physics_engine = "Jolt Physics"`). Keep convex/primitive colliders (`BoxShape3D`, `CapsuleShape3D`, `SphereShape3D`) on moving bodies and reserve concave `ConcavePolygonShape3D` for static world geometry.
- **Layer vs Mask discipline**: name physics layers in `project.godot` (`1: World`, `2: Player`, `3: Enemy`, `4: PlayerHitbox`, `5: EnemyHitbox`). `collision_layer` = "what I am"; `collision_mask` = "what I detect/collide with".
- **Hurtbox / Hitbox separation**: keep combat triggers on `Area2D`/`Area3D` with `monitoring`/`monitorable` set minimally (e.g., hitbox `monitorable = true, monitoring = false`; hurtbox `monitoring = true, monitorable = false`).
- **Fixed timestep**: run all physics forces, raycasts, and `move_and_slide()` inside `_physics_process(delta)`, never `_process(delta)`.
- **Raycast self-exclusion**: add `ray.add_exception(self)` or set `exclude = [get_rid()]` in `PhysicsRayQueryParameters2D/3D` so rays never hit the shooter's own collider.

## Gotchas

- **Zero mask / swapped layer & mask**: `body_entered` never fires if the `Area`'s `collision_mask` does not include the target's `collision_layer`, or if `monitoring` is disabled.
- **Non-uniform collider scaling**: scaling a `CollisionShape2D`/`CollisionShape3D` non-uniformly (e.g. `(2, 1, 1)`) breaks Jolt and 2D contact normals; resize the shape's `size`/`radius` instead.
- **Toggling `disabled` inside physics callback**: setting `collision_shape.disabled = true` directly inside `body_entered` errors in Godot; always use `collision_shape.set_deferred("disabled", true)`.
- **Fast projectile tunneling**: enable `continuous_cd` or sweep with a short `RayCast` between previous and current position for high-speed bullets.

## Self-check

- All physics layers named in `project.godot` and no moving body uses non-uniform collider scale?
- All `disabled` / `monitoring` toggles inside collision signals use `set_deferred`?
- Headless physics test verifies floor landing, hitbox trigger, and raycast self-exclusion?

## Version baseline

- Checked at: `2026-12-31`
- Target: Godot `4.6+ / 4.7 / 4.8` (Jolt 3D default + GodotPhysics2D)
