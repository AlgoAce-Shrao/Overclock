# OVERCLOCK — Changelog

## [1.0.0] - 2026-08-20
### Production Readiness & Vercel Deployment Release
- **Vercel & Cloud Hosting Configuration**:
  - Created `vercel.json` configured for Vite SPA single-page routing (`/(.*)` -> `/index.html`) and automated builds.
  - Added comprehensive deployment operations manual in `/docs/DEPLOYMENT.md`.
- **Production Metadata & SEO**:
  - Configured high-fidelity title tags, OpenGraph social cards, Twitter cards, and SVG theme icon in `index.html`.
  - Normalized `package.json` package name to `overclock` with full metadata.
- **Validation & Tooling**:
  - Cleaned encoding artifacts in `vite.config.ts`.
  - Verified 100% type-safety with zero TypeScript errors (`npx tsc --noEmit`).
  - Validated production bundle generation (`npm run build`).
  - Confirmed 100% gameplay, balance, and feature preservation.

## [0.5.0] - 2026-08-20
### Final Story + Cinematic Landing Page Pass
- **Cinematic Landing Page Experience**:
  - Implemented the 6-stage cinematic boot sequence:
    1. *Dead Signal*: Initializing connection telemetry with procedural static noise.
    2. *ZIX Transmission*: Holographic audio-waveform transmission with ZIX warning dialog.
    3. *NEXUS-9 Reveal*: Sector schematic blueprint reveal with live sector telemetry nodes.
    4. *Facility Activation*: Audio-visual subsystem initialization (Weapons, Core, Shields, Heat).
    5. *Operator Detection*: Compatibility scan (97.4%) and ZIX reaction.
    6. *Interactive Title Matrix*: Full responsive command center with sector dossier inspection, weapon showcase rotation, Overclock glitch triggers, and fast skip functionality.
  - Added real-time mouse parallax effect and scanline atmosphere.
  - Implemented 10-second idle detection with ambient ZIX prompts (*"Operator? Are you still there?"*).
- **Easter Egg Terminal Shell**:
  - Embedded direct command line interface supporting `WHOAMI`, `STATUS`, `NEXUS`, `ZIX`, `HELP`, and secret overrides.
  - `WHOAMI` displays the canonical response: *"OPERATOR IDENTIFIED. YOU ARE NOT THE FIRST. ACCESS DENIED."*
- **Mission Story Arc Integration**:
  - Injected narrative story beats into all 6 campaign missions (`MSN-01` to `MSN-06`).
  - Added ZIX pre-mission tactical briefings and post-mission debriefing dialogues in `BriefingModal.tsx` and `MissionVictoryModal.tsx`.
  - Added ZIX final transmission in `VictoryModal.tsx` concluding the campaign narrative upon the Administrator's defeat.
- **Documentation**:
  - Created `/docs/STORY.md` detailing the complete narrative lore, character dossiers, sector logs, and Easter egg references.
  - Updated `/docs/GAME_DESIGN.md`, `/docs/CHANGELOG.md`, and `/docs/FEATURE_PRESERVATION.md`.

## [0.4.0] - 2026-08-20
### Player Profile + First-Time Experience Pass (FTUE)
- **Lightweight Player Identity & Persistence**:
  - Added `PlayerProfile` interface and schema within `CampaignSaveState` (id, codename, registration timestamp, last active timestamp, session counter, avatar insignia, and orientation completion status).
  - Built `OperatorIdentityModal.tsx` allowing new pilots to choose a callsign with a randomized tactical generator (`CYBER-9`, `VAPOR-7`, `PHANTOM-4`) and custom insignia selection.
  - Full Demo Mode bypass remains accessible with 0 friction.
- **Returning Player Recognition**:
  - Upgraded `BootScreen.tsx` to branch dynamically between first-time pilots and returning veterans.
  - Returning pilots see their custom codename, clearance rank, session counter, and a direct one-click "RESUME CAMPAIGN" or "SECTOR GRID" entry.
- **First-Time Player Feature Showcase / System Orientation**:
  - Implemented `SystemOrientationModal.tsx` featuring tactical AI companion **ZIX**.
  - Interactive 5-step visual guide introducing VX-01 chassis controls, Overclock thermal mechanics, Power Routing distribution, Modular Weapon sockets, and direct launch into Mission 01.
  - Replayable on demand at any time from the Operator Profile modal.
- **Player Profile Panel Enhancement**:
  - Enhanced `OperatorProfileModal.tsx` to display dynamic Clearance Ranks (Recruit to Apex Cyber-Ace) and Overclock Mastery ratings calculated from persistent telemetry stats.
  - Added profile editing directly from the cockpit without resetting campaign progress.
- **Comprehensive Documentation**:
  - Created `/docs/PLAYER_SYSTEM.md` and `/docs/ONBOARDING.md`.
  - Updated `/docs/ARCHITECTURE.md`, `/docs/CHANGELOG.md`, and `/docs/FEATURE_PRESERVATION.md`.

## [0.3.0] - 2026-08-20
### Final Player Experience & Differentiation Polish
- **UI & Micro-Interactions**:
  - Upgraded Missile Swarm projectiles with authentic micro-missile geometry: aerodynamic warhead nose cone, seeker optics lens, stabilizer delta fins, canards, and dynamic dual-layer rocket exhaust plumes.
  - Implemented real-time dynamic heat gauge color coding (Nominal, Warning, Critical, Meltdown Imminent).
  - Added visual countdown ticker and critical expiration pulses for Overclock and Supercritical modes.
  - Added non-intrusive in-game toast notifications for achievement unlocks.
- **Mission Flow & Transitions**:
  - Seamless mission transition sequence with rating breakdowns (S/A/B/C) and credit rewards.
  - Interactive 5-step Demo Mode with real-time target trackers and HUD prompts.
- **Player Profiles & Meta Systems**:
  - Operator Profile modal tracking career kills, heat management, and favorite weapons.
  - Operator Protocols modal offering tactical difficulty/gameplay modifiers.
  - Achievements system with 12 distinct milestones.
- **Stability & Performance**:
  - 100% type-safe codebase passing strict TypeScript checks.
  - Optimized game loop and clean unmount handlers for event listeners and procedural audio nodes.

## [0.2.0] - 2026-08-19
### Balance & Survivability Tuning
- **Centralized Balance Configuration**: Extracted all tuneable gameplay stats to `src/game/data/balanceConfig.ts` (`GAME_BALANCE`).
- **Player Survivability**:
  - Increased base Core Health to 130 (+30%).
  - Increased base Shield Armor to 60 (+20%).
  - Reduced Shield recharge delay to 2.2s (down from 2.5s) with 7.0 SP/s base regeneration.
  - Reduced Dash energy cost to 12 EP and base cooldown to 0.9s.
  - Increased baseline Energy recovery to 20 EP/s.
- **Thermal Mechanics**:
  - Slower weapon heat buildup via 0.88x heat accumulation factor.
  - Increased passive cooling dissipation rate to 9.0%/s (up from 8.0%/s).
  - Reduced Overclock heat accumulation rate to 12.0%/s (down from 14.0%/s).
  - Extended base Overclock window to 5.5s.
- **Enemy & Boss Balance**:
  - Reduced incoming hostile damage by ~18% globally.
  - Drone: Damage reduced to 8 (-20%), projectile velocity reduced to 290, attack interval lengthened to 2.6s.
  - Charger: Telegraph windup extended to 1.15s for generous dash-dodging reaction window; attack cooldown increased to 3.0s.
  - Turret: Projectile damage reduced to 11 (-21%), projectile velocity reduced to 340, firing interval set to 2.8s. HP preserved to preserve the Overclock learning objective.
  - Energy Leech: Drain rate reduced to 8 EP/s (-20%), tether range reduced to 300.
  - Cyberwarfare Hacker: Hack pulse cooldown increased to 5.2s; hack interference duration reduced to 2.8s; heat spike reduced to 4%.
  - The Administrator (Boss): Core HP tuned to 1100, bullet damages rebalanced across all phases, hack duration reduced to 2.4s, and reinforcement spawners paced.
- **Documentation**: Updated all technical and level design docs to reflect the new balance architecture.

## [0.1.0] - 2026-08-18
### Added
- Modular GameEngine, Entity Component pipeline, Physics and Spatial Collision detection.
- Core VX-01 Machine Systems: Core Health, Shield Armor, Energy Reserves, Heat/Meltdown simulation.
- Signature Overclock mechanic (Q) with triple damage, rapid fire, and visual/audio escalation.
- Supercritical 95-99% Heat Overclock secret window.
- 4 Weapon Systems: Plasma Cannon, Piercing Railgun, Swarm Homing Missiles, EMP Shockwave.
- 5 Enemy types: Drones, Chargers, Fortified Turrets, Energy Leeches, Cyberwarfare Hackers.
- 4-Phase Final Boss: The Administrator with destroyable subsystems (Core, Shield, Weapons, Engine).
- 4-Channel Power Router (Weapons, Engine, Shield, Cooling) with real-time slider controls and hotkey presets.
- 10+ Roguelite Upgrades with trade-offs.
- 5 Story Missions + Boss Encounter + Endless Overdrive Mode.
- Web Audio procedural sound synthesizer (Lasers, explosions, alarms, thrusters, hums, glitch static).
- Retro-futuristic military OS Boot screen, Telemetry HUD, Terminal drawer, and Diagnostic failure logs.
