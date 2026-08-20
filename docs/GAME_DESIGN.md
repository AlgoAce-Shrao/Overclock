# OVERCLOCK — Game Design Document

## 1. Executive Summary
**OVERCLOCK** is a high-octane, top-down combat roguelite centered on risk-vs-reward mechanical mastery. Piloting the experimental **VX-01** combat machine, the player has the ability to trigger **OVERCLOCK** mode—a state of overwhelming firepower, speed, and capability that pushes the reactor into extreme thermal instability and imminent meltdown.

**Tagline:** *How far can you push the machine before it pushes back?*

---

## 2. Core Gameplay Loop
1. **Pilot VX-01**: Navigate tactical arenas with high responsiveness (WASD, Mouse aim, Space Dash).
2. **Combat & Strategy**: Eliminate drones, chargers, turrets, energy leeches, and system hackers using distinct modular weaponry (Plasma, Railgun, Missile Swarm, EMP).
3. **Thermal Management**: Weapon usage and dashing generate heat. Passive dissipation and power routing to cooling mitigate thermal buildup.
4. **The Overclock Choice**: Enter Overclock (Q) to triple damage, multiply fire rate, and gain enhanced maneuverability at the cost of rapid heat generation and instability.
5. **Pushing the Limits**: Stay in high-heat danger zones for bonus score/damage or risk a catastrophic 100% Meltdown.
6. **Power Routing**: Dynamically re-allocate 100% reactor power across **Weapons**, **Engine**, **Shield**, and **Cooling** in real-time.
7. **Roguelite Upgrades**: After missions, choose from synergistic upgrades with tactical trade-offs.
8. **Boss Encounters**: Confront the **ADMINISTRATOR** AI across 4 evolving tactical phases.

---

## 3. The Central Mechanic: OVERCLOCK
* **Duration**: 5.0 seconds base (cancelable anytime).
* **Benefits**:
  * Damage Output: +150%
  * Fire Rate: +100%
  * Movement Speed: +40%
  * Dash Cooldown: -50%
  * Projectile Speed: +50%
* **Penalties**:
  * Heat Generation Rate: +250%
  * Energy Drain: 15 units/sec
  * System Instability: Screen distortion, audio escalation, camera shake.
* **Supercritical Secret**: Triggering Overclock at exactly 95–99% heat triggers a 3-second instant zero-heat supercritical plasma cascade!

---

## 4. Machine Systems & Resources
* **CORE (Health)**: 100 HP base. Reaching 0 triggers game over.
* **SHIELD**: 50 SP base. Absorbs incoming projectile and kinetic impact damage before Core. Regenerates when out of combat, scaled by Shield Power allocation.
* **ENERGY**: 100 EP base. Used by weapons, dash (15 EP), and Overclock. Regenerates continuously.
* **HEAT**: 0–100% gauge.
  * `0% - 69%`: Nominal operating state.
  * `70% - 84%`: Thermal Warning (Orange indicators, slight audio hum).
  * `85% - 94%`: Critical Warning (Red indicators, alarm klaxon, heat haze).
  * `95% - 99%`: Meltdown Imminent (Extreme distortion, urgent siren, Supercritical window).
  * `100%`: Reactor Meltdown (Machine detonation & system failure sequence).

---

## 5. UI/UX Aesthetic
* **Style**: Retro-futuristic military operating system.
* **Color Palette**: Pitch black `#070a0f`, tactical cyan `#00f0ff`, amber warning `#ffb700`, critical crimson `#ff2a4b`, phosphor green `#39ff14`.
* **Design Language**: Monospace telemetry, sharp borders, scanlines, live diagnostic gauges, minimap radar, and zero rounded fluff.

---

## 6. Narrative Framework & Lore Integration
* **Setting**: NEXUS-9 Automated Combat Proving Grounds, running autonomously for ~7 years (~2,557 cycles).
* **AI Subroutine ZIX (v7.4.2)**: An adaptive learning module created to observe human cognitive response under extreme thermal load. Reconnects with the operator, guides mission briefings, and realizes the previous pilot was eliminated by the Administrator.
* **The Administrator**: The central mainframe controller who seeks to purge human biological flaws through perpetual trial combat.
* **Cinematic Landing Experience**: A 6-stage boot sequence (Dead Signal -> ZIX Transmission -> NEXUS-9 Reveal -> Facility Activation -> Operator Detection -> Interactive Command Center).
* **Easter Egg Terminal Shell**: Embedded console allowing pilots to query `WHOAMI`, `STATUS`, `NEXUS`, and `ZIX` for confidential archives.
