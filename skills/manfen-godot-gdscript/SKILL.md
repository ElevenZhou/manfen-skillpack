---
name: manfen-godot-gdscript
description: Godot 4.7/4.8 GDScript 2.0 adapter. Enforces full static typing, @export/@onready, typed signals, get_gravity(), and zero-argument move_and_slide().
---

# Manfen Godot GDScript (4.7 / 4.8)

## When to use

- Writing or refactoring `.gd` gameplay scripts in Godot 4.7 / 4.8 projects.
- Implementing typed `CharacterBody2D`/`CharacterBody3D` controllers, `@export` tuning resources, signals, and coroutines (`await`).
- Not for: `.tscn`/tilemap hierarchy issues (use `manfen-godot-scenes`), collision layers/Jolt physics (use `manfen-godot-physics`), or CI headless runs (use `manfen-godot-headless-test`).

## Modern GDScript 2.0 rules

- **Static typing everywhere**: annotate all variables, parameters, and return types (e.g., `var speed: float = 240.0`, `func take_damage(amount: int) -> void:`).
- **CharacterBody movement**: assign `velocity` directly, apply `velocity += get_gravity() * delta`, and call zero-arg `move_and_slide()`.
- **Annotations**: use `@export`, `@export_range`, `@onready`, and `@tool` — never Godot 3 `export var` or `onready var`.
- **Typed signals & Callables**: declare `signal health_changed(current: int, max_hp: int)` and connect via `sig.connect(_on_handler)` instead of string-based `connect("sig", self, "_fn")`.
- **Coroutines**: use `await get_tree().create_timer(0.2).timeout`, never removed `yield(...)`.
- **Data-driven stats**: expose gameplay constants in custom `Resource` scripts (`class_name UnitStats extends Resource`) rather than hardcoding literals.

## Gotchas

- **Godot 3 `move_and_slide(velocity)`**: passing arguments to `move_and_slide()` fails in Godot 4; mutate the built-in `velocity` property and call `move_and_slide()` with zero arguments.
- **Godot 3 `export` / `onready` / `yield`**: all three syntax forms are parse errors in Godot 4 GDScript 2.0.
- **Type inference failure**: `var x := some_untyped_dict["key"]` triggers `"Cannot infer the type"` — use explicit `: int` or `: float` instead of `:=` on Variant lookups.
- **Null `@onready` before `_ready()`**: reading `@onready` nodes inside `_init()` or before `add_child()` crashes with null instance errors.

## Self-check

- Run `godot --headless --path . --check-only --quit` with 0 parse or type errors?
- Zero Godot 3 idioms (`move_and_slide(`, `yield(`, bare `export var`, string `connect("`)?
- All public functions and `@export` variables have explicit static types?

## Version baseline

- Checked at: `2026-12-31`
- Target: Godot `4.7 / 4.8` (GDScript 2.0)
