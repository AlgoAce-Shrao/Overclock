# OVERCLOCK — Development Log

## 2026-08-20 — Production Readiness & Vercel Deployment Release (v1.0.0)
- **What was added**:
  - `vercel.json` production deployment and Single Page Application rewrite configuration.
  - Comprehensive deployment manual in `/docs/DEPLOYMENT.md`.
  - Production SEO and social share metadata in `index.html`.
  - Modernized `package.json` naming and description.
- **What was changed**:
  - Cleaned up encoding artifacts in `vite.config.ts`.
  - Synchronized documentation suite across `/docs/` and root `README.md`.
- **Known problems**: None. 100% type-safe, zero warnings, production build validated.
- **Next recommended task**: Deploy repository to Vercel production hosting.

## 2026-08-19 — Difficulty & Player Survivability Rebalance (v0.2.0)
- **What was added**:
  - Centralized game balance repository `/src/game/data/balanceConfig.ts` with typed `GAME_BALANCE` constant tree for single-point adjustments.
- **What was changed**:
  - Rebalanced player stats (+30% core health, +20% shield, 2.2s shield delay, 0.9s dash cooldown, 12 EP dash cost).
  - Rebalanced thermal dynamics (~12% slower weapon heat buildup, 9.0%/s passive cooling, 12.0%/s Overclock heat rate, 5.5s Overclock duration).
  - Reduced enemy hostility & incoming damage (~18% damage reduction globally).
  - Adjusted Charger telegraphs to 1.15s for generous reaction windows.
  - Rebalanced Turret bullet damages to 11 and fire cycle to 2.8s while keeping HP intact.
  - Leech drain reduced to 8 EP/s; Hacker hack cooldown increased to 5.2s with 2.8s hack duration and 4% heat pulse.
  - Administrator boss health tuned to 1100 with smoother phase progression.
  - Full synchronization across `/docs/` documentation suite.
- **Known problems**: None. Build is fully validated.
- **Next recommended task**: Track player telemetry and mission completion rates.

## 2026-08-18 — Initial Milestone Release (v0.1.0)
- **What was added**:
  - Full modular game architecture: Engine, Player, Enemy, Boss, Projectile, Particle, Power System, Sound Synthesis.
  - Complete 5-mission campaign + 4-phase Final Boss (Administrator) + Endless Overdrive.
  - Core mechanics: Heat, Meltdown, Overclock, Dash, Shield, Power distribution sliders.
  - 4 distinct weapons: Plasma Cannon, Railgun, Missile Swarm, EMP.
  - 5 distinct enemy archetypes: Drone, Charger, Turret, Leech, Hacker.
  - Web Audio API procedural sound synthesizer for complete zero-asset audio.
  - Military OS Boot sequence, non-intrusive high-contrast HUD, Upgrade choices, and Diagnostic Failure/Victory screens.
  - Secrets: Supercritical Overclock activation at 95-99% heat, Hidden Terminal console, alternate victory dialogue.
- **What was changed**:
  - Unified simulation loop with clean delta-time interpolation.
- **Known problems**: None currently blocking.
- **Next recommended task**: Expand weapon modding slots and additional endless modifier mutations.
