# OVERCLOCK — AI Engineering & Contributor Handoff (FREEBUFF_HANDOFF.md)

## 1. Game Overview
OVERCLOCK is a browser-based combat roguelite. The player controls the experimental VX-01 combat machine in high-stakes top-down combat. The central mechanic is **OVERCLOCK** (triggered by Q), which grants immense firepower and speed while accelerating heat generation towards catastrophic meltdown at 100%.

## 2. Current Development Stage
**Difficulty & Player Survivability Rebalance (v0.2.0)**:
- Fully playable 5-mission progression + multi-phase Administrator boss fight + Endless Overdrive mode.
- Rebalanced player survivability (+30% Core HP, +20% Shield, faster shield/energy recharge, cheaper dash).
- Centralized game balance configuration in `/src/game/data/balanceConfig.ts` (`GAME_BALANCE`).
- Rebalanced enemy aggression, telegraph windows (1.15s Charger windup), Hacker durations, and boss phase damages.
- Complete power routing system, 4 weapons, 5 enemy archetypes, 10+ upgrades, procedural Web Audio SFX, and tactical retro OS HUD.

## 3. Technology Stack
- **TypeScript**: Pure types, modular classes, no global pollution.
- **HTML5 Canvas (2D)**: 60 FPS gameplay rendering, particle systems, dynamic lighting effects, and laser beams.
- **React 19 & Tailwind CSS**: Monospace military OS HUD and diagnostic dialogs.
- **Web Audio API**: Procedural sound synthesis requiring no external audio file downloads.

## 4. Architectural Layout
```text
src/game/
├── types.ts              # Central data contracts and state types
├── audio/SoundSynth.ts   # Web Audio procedural sound generator
├── data/
│   ├── balanceConfig.ts  # Single-point-of-truth game balance parameters (GAME_BALANCE)
│   ├── weapons.ts        # Weapon definitions & default loadouts
│   ├── weaponMods.ts     # Weapon mod sockets & attachment system
│   ├── missions.ts       # Campaign mission scripts & wave definitions
│   ├── upgrades.ts       # Roguelite upgrade definitions & perks
│   ├── endlessMutations.ts # Endless mode mutations
│   └── secrets.ts        # Terminal commands & secret codes
├── entities/             # Player, Enemy, Boss, Projectile, Particle
└── systems/              # GameEngine, PowerSystem, TacticalAI, SaveSystem
src/components/           # HUD, BootScreen, Modals, Terminal, PowerRouter
```

## 5. Critical Features That Must NOT Be Broken
1. **Heat & Meltdown Physics**: Heat must ramp up on firing/dashing and dissipate via cooling. 100% heat MUST trigger the Meltdown death sequence.
2. **Supercritical Secret Window**: Activating Overclock between 95% and 99% heat triggers the 3-second Supercritical Zero-Heat bonus.
3. **Audio Synthesis**: The sound engine uses Web Audio API oscillators; do not replace it with hardcoded broken file paths.
4. **Power Routing Math**: Sum of power across WEAPONS + ENGINE + SHIELD + COOLING must always equal 100%.
5. **No External Backend**: Pure client-side browser execution.
6. **Centralized Balance**: All entity and gameplay adjustments MUST be sourced from `GAME_BALANCE` in `balanceConfig.ts`.

## 6. How to Test
1. Run `npm run build` or `npm run dev`.
2. Open the app, proceed through the Boot Sequence by pressing `INITIALIZE`.
3. Test WASD movement, Mouse aim, Left-click fire, Space dash, and Q Overclock.
4. Test switching weapons (1-4) and tweaking Power allocation sliders.
5. Verify mission completion triggers Upgrade Selection screen.
6. Push heat to 100% to test Meltdown screen.

