---
name: manfen-game-feel
description: Engine-neutral game juice and responsiveness skill: hit-stop, trauma screen shake, coyote time, jump input buffering, eased tweens, squash-and-stretch, and procedural Web Audio SFX.
---

# Manfen Game Feel

## When to use

- After the core playable loop works (`manfen-8step-slice` step 7), when controls feel stiff, hits feel weightless, or feedback is silent/flat.
- Implementing responsive platformer/action inputs (coyote time, jump buffer), impact feedback (hit-stop, knockback, flash, particles), and lightweight procedural SFX.
- Not for: broken physics/collisions (fix in `manfen-godot-physics` / `manfen-web-phaser` first) or HUD layout (use `manfen-ui-ux`).

## High-impact juice toolkit (all data-driven in config)

- **Coyote time & input buffer**: grant `0.08–0.12s` grace after leaving a ledge (`coyoteTimer`) and buffer jump/attack presses `0.10–0.12s` before landing (`jumpBufferTimer`).
- **Hit-stop (freeze frame)**: pause gameplay simulation for `30–70ms` on heavy hits/kills while keeping screen shake and hit flash alive.
- **Trauma-based screen shake**: accumulate `trauma` in `[0, 1]`, decay linearly (`trauma = Math.max(0, trauma - decay * dt)`), and drive camera offset/rotation by `trauma * trauma` (quadratic falloff) with smooth noise.
- **Squash & stretch + hit flash**: brief scale impulse `(1.2, 0.8)` on jump/land returning via ease-out tween, plus `60–100ms` white emissive/tint flash on damage.
- **Procedural Web Audio SFX**: synthesize crisp jump sweeps, hit thuds, pickup arpeggios, and click ticks using Web Audio oscillators + gain envelopes (unlocked on first user gesture) so prototypes never ship mute.

## Gotchas

- **Juice masking broken controls**: adding heavy screen shake on top of laggy input or bad hitboxes makes the game feel worse; fix core responsiveness first.
- **Permanent camera drift**: always apply screen shake as a transient offset added to the base camera position, never by mutating the base camera position directly.
- **Over-tuned hit-stop**: freeze frames > `100ms` on frequent hits feel like framerate stutter instead of impact.
- **AudioContext autoplay block**: browsers suspend `AudioContext` until a pointer/key event; call `ctx.resume()` inside the first user interaction handler and fail silently in headless browsers.

## Self-check

- Are all feel parameters (`coyoteTime`, `jumpBuffer`, `hitStopMs`, `shakeDecay`) stored in config rather than magic numbers?
- Does the camera return to exact `(0, 0)` shake offset after trauma decays?
- Do jump, hit, score, and game-over each trigger distinct visual + audio feedback with 0 console errors?

## Version baseline

- Checked at: `2026-12-31`
- Scope: Engine-neutral (Web Three.js / Phaser / PixiJS & Godot 4)
