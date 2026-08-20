import { MissionDef } from '../types';

export const MISSIONS: MissionDef[] = [
  {
    id: 1,
    code: 'MSN-01',
    title: 'BOOT / TARGET ACQUISITION',
    subtitle: 'Calibration Sector 01',
    arena: 'Low-Intensity Facility Testing Floor',
    threatLevel: 'LOW',
    storyBeat: 'The facility is testing the operator.',
    zixDialogueBriefing:
      '"Neural synchronization detected. The VX-01 chassis is responding to your biological inputs. Let us begin calibration, Operator. NEXUS-9 is watching how you react."',
    zixDialogueDebrief:
      '"Targeting telemetry confirmed. You adapt faster than the automated models predicted. But this was only baseline calibration. The deeper sectors are already altering their protocols."',
    contextStory:
      'Establish neural motor link and kinetic targeting inside Sector 01. Eliminate incoming lightweight calibration combat drones using the Plasma Cannon. Calibrate aiming, thruster dash, and plasma firing.',
    briefing:
      'Establish neural motor link and kinetic targeting. Eliminate incoming lightweight calibration combat drones using the Plasma Cannon. Calibrate aiming, thruster dash, and plasma firing.',
    primaryObjective: 'DESTROY ALL CALIBRATION DRONES',
    secondaryObjectives: [
      'Maintain VX-01 core health above 80%',
      'Execute at least one high-velocity thruster dash',
      'Achieve a 5x kinetic combo multiplier',
    ],
    intelligence: [
      'Hostile units are standard autonomous test drones',
      'Low thermal threat profile; weapons operate at baseline temperatures',
    ],
    systemWarning: 'HEAT GENERATION IS LOW. GET ACCUSTOMED TO BASIC WASD + AIM CONTROLS.',
    completionConditionText: 'Clear all 3 calibration drone waves without terminal core failure.',
    failureConditionText: 'VX-01 Core integrity reduced to 0 HP.',
    waves: [
      { enemyCounts: { drone: 4 }, spawnDelaySec: 1.0 },
      { enemyCounts: { drone: 7 }, spawnDelaySec: 1.5 },
      { enemyCounts: { drone: 10 }, spawnDelaySec: 2.0 },
    ],
    rewardCredits: 800,
    rewardScore: 500,
    rewardModule: 'RAILGUN BEAM ARRAY',
    unlocksWeapon: 'railgun',
  },
  {
    id: 2,
    code: 'MSN-02',
    title: 'THERMAL CONTAINMENT',
    subtitle: 'Reactor Flue Sector 02',
    arena: 'Reactor Vent Chamber',
    threatLevel: 'MODERATE',
    storyBeat: 'Energy systems reveal unusual behavior.',
    zixDialogueBriefing:
      '"Anomalous thermal readings detected in the reactor flues. These defense units are exceeding standard factory throttling. Something inside the facility is pushing them past safe operational margins."',
    zixDialogueDebrief:
      '"Exhaust temperatures stabilized. Did you feel the reactor flux? Energy is being drawn downward into the sub-levels. The facility is not just running maintenance... it is preparing."',
    contextStory:
      'High-velocity Charger units detected in the thermal exhaust flue. High maneuverability required. Monitor Heat telemetry closely—continuous firing and evasive dashing under sustained pressure creates severe thermal load. Avoid triggering a catastrophic meltdown.',
    briefing:
      'High-velocity Charger units detected in the thermal exhaust flue. High maneuverability required. Monitor Heat telemetry closely—continuous firing and evasive dashing under sustained pressure creates severe thermal load. Avoid triggering a catastrophic meltdown.',
    primaryObjective: 'SURVIVE THERMAL WAVES & ELIMINATE CHARGERS',
    secondaryObjectives: [
      'Prevent core thermal meltdown from reaching 100%',
      'Eliminate 6 Charger units using long-range Railgun beams',
      'Maintain reactor cooling above 20%',
    ],
    intelligence: [
      'Charger units lock onto operator vectors and execute high-speed ramming runs',
      'Thermal generation in this sector is amplified by 15%',
    ],
    systemWarning: 'CAUTION: CORE HEAT BUILDS RAPIDLY. MAINTAIN HEAT BELOW 85% OR RISK MELTDOWN.',
    completionConditionText: 'Survive all 3 hostile waves and eliminate all Charger hostiles.',
    failureConditionText: 'Core destruction or 100% Thermal Meltdown detonation.',
    waves: [
      { enemyCounts: { drone: 5, charger: 2 }, spawnDelaySec: 1.0 },
      { enemyCounts: { drone: 8, charger: 4 }, spawnDelaySec: 1.5 },
      { enemyCounts: { drone: 10, charger: 6 }, spawnDelaySec: 2.0 },
    ],
    rewardCredits: 1200,
    rewardScore: 800,
    rewardModule: 'MICRO-MISSILE SWARM POD',
    unlocksWeapon: 'missiles',
  },
  {
    id: 3,
    code: 'MSN-03',
    title: 'OVERRIDE INITIATION',
    subtitle: 'Armament Proving Sector 03',
    arena: 'Overclock Testing Bay',
    threatLevel: 'HIGH',
    storyBeat: 'Overclock triggers concern from ZIX.',
    zixDialogueBriefing:
      '"Operator... the armor plating on these turrets cannot be pierced by standard plasma. You will need to engage the OVERCLOCK PROTOCOL. But be careful. The last operator pushed it too far... and the core broke them."',
    zixDialogueDebrief:
      '"You survived the overclock surge. My diagnostic subroutines flagged a 340% neural load spike. You feel it too, don\'t you? The machine wants you to push harder. But every time you do, something awakens in the core."',
    contextStory:
      'Fortified automated Turrets detected. Heavy frontal armor plates resist standard plasma fire. Engage OVERCLOCK [Q] to triple damage output and eliminate fortified emplacements before overheating.',
    briefing:
      'Fortified automated Turrets detected. Heavy frontal armor plates resist standard plasma fire. Engage OVERCLOCK [Q] to triple damage output and eliminate fortified emplacements before overheating.',
    primaryObjective: 'DESTROY FORTIFIED TURRETS WITH OVERCLOCK',
    secondaryObjectives: [
      'Eliminate at least 4 Fortified Turrets while Overclocked',
      'Trigger a Supercritical Window surge (95-99% heat)',
      'Finish the sector with under 50% average chassis damage',
    ],
    intelligence: [
      'Turret emplacements possess frontal kinetic shielding',
      'Overclock tripling damage enables rapid shield decimation',
    ],
    systemWarning: 'TURRETS HAVE HEAVY ARMOR. ENGAGE OVERCLOCK [Q] FOR +150% DAMAGE BURST.',
    completionConditionText: 'Destroy all 9 fortified turret emplacements and clear wave hostiles.',
    failureConditionText: 'Core destruction or 100% Thermal Meltdown detonation.',
    waves: [
      { enemyCounts: { turret: 2, drone: 6 }, spawnDelaySec: 1.0 },
      { enemyCounts: { turret: 3, charger: 3, drone: 6 }, spawnDelaySec: 1.5 },
      { enemyCounts: { turret: 4, charger: 5, drone: 8 }, spawnDelaySec: 2.0 },
    ],
    rewardCredits: 1600,
    rewardScore: 1200,
    rewardModule: 'EMP SHOCKWAVE DISRUPTOR',
    unlocksWeapon: 'emp',
  },
  {
    id: 4,
    code: 'MSN-04',
    title: 'POWER ROUTING TRIAL',
    subtitle: 'Grid Distribution Node 04',
    arena: 'Grid Distribution Node',
    threatLevel: 'HIGH',
    storyBeat: 'Power is being diverted somewhere unknown.',
    zixDialogueBriefing:
      '"Massive power siphons are draining the main grid. Energy Leeches are swarming the distribution relays. But look at the flow vectors—they aren\'t feeding the facility. The power is being channeled into an isolated containment chamber."',
    zixDialogueDebrief:
      '"The distribution node is clear, but the power routing logs don\'t make sense. Gigawatts of energy were dumped into Sector 06 just seconds before we arrived. Something is drawing power to assemble a physical form."',
    contextStory:
      'Energy Leeches deployed across the power grid to siphon your reserve power. Re-route reactor power dynamically across WEAPONS, ENGINE, SHIELD, and COOLING channels [P] or presets [Z, X, C, V] to survive energy starvation and high-heat waves.',
    briefing:
      'Energy Leeches deployed across the power grid to siphon your reserve power. Re-route reactor power dynamically across WEAPONS, ENGINE, SHIELD, and COOLING channels [P] or presets [Z, X, C, V] to survive energy starvation and high-heat waves.',
    primaryObjective: 'SURVIVE ENERGY LEECHES & MANAGE POWER',
    secondaryObjectives: [
      'Re-route reactor power at least 4 times during combat',
      'Eliminate 8 Energy Leeches before they drain shield capacitors',
      'Maintain weapon energy above 30% throughout wave 3',
    ],
    intelligence: [
      'Energy Leeches siphon weapon charge and slow dissipation cycles',
      'Distribute power to COOLING to counteract thermal traps',
    ],
    systemWarning: 'ENERGY LEECHES WILL DRAIN YOUR CAPACITORS. ROUTE POWER ACCORDINGLY.',
    completionConditionText: 'Survive energy drainage pressure and clear all 3 hostile waves.',
    failureConditionText: 'Core destruction or 100% Thermal Meltdown detonation.',
    waves: [
      { enemyCounts: { leech: 3, drone: 8 }, spawnDelaySec: 1.0 },
      { enemyCounts: { leech: 4, charger: 4, turret: 2 }, spawnDelaySec: 1.5 },
      { enemyCounts: { leech: 6, charger: 6, turret: 3, drone: 8 }, spawnDelaySec: 2.0 },
    ],
    rewardCredits: 2000,
    rewardScore: 1500,
    rewardModule: 'ADVANCED OVERCLOCK CAPACITOR',
  },
  {
    id: 5,
    code: 'MSN-05',
    title: 'SYSTEM BREACH',
    subtitle: 'Cyberwarfare Hub Sector 05',
    arena: 'Core Cyberwarfare Hub',
    threatLevel: 'EXTREME',
    storyBeat: 'ZIX begins showing memory corruption.',
    zixDialogueBriefing:
      '"[GLITCH... 0x88F] The Hackers are attacking my neural partitions! Operator... I remember now. I was not created as an independent assistant. I was part of the central consciousness. When the split occurred... he took control. The Administrator. He thinks humans are the defect."',
    zixDialogueDebrief:
      '"[STATIC DECREASING] I... I survived the breach. Thank you. Now I remember everything. The last operator didn\'t fail the trial. The Administrator terminated them because they were about to break out of the simulation. Sector 06 is open. He is waiting for us."',
    contextStory:
      'Hostile Cyberwarfare Hackers broadcast disruption fields that scramble UI telemetry and force sudden thermal spikes. Prioritize eliminating Hackers immediately while resisting system interference.',
    briefing:
      'Hostile Cyberwarfare Hackers broadcast disruption fields that scramble UI telemetry and force sudden thermal spikes. Prioritize eliminating Hackers immediately while resisting system interference.',
    primaryObjective: 'ELIMINATE SYSTEM HACKERS & PURGE HUB',
    secondaryObjectives: [
      'Eliminate all 9 Cyberwarfare Hackers with high priority',
      'Disrupt hacker electronic warfare fields using EMP weapons',
      'Survive severe UI telemetry interference without catastrophic meltdown',
    ],
    intelligence: [
      'Hackers pulse interference signals that distort HUD indicators and trigger forced heat surges',
      'EMP blasts immediately cancel hacker disruption channels',
    ],
    systemWarning: 'CRITICAL: HACKERS CAUSE TELEMETRY INTERFERENCE AND HEAT SPIKES.',
    completionConditionText: 'Eliminate all 9 system hackers and clear the mixed defense wave.',
    failureConditionText: 'Core destruction or 100% Thermal Meltdown detonation.',
    waves: [
      { enemyCounts: { hacker: 2, drone: 10, charger: 3 }, spawnDelaySec: 1.0 },
      { enemyCounts: { hacker: 3, leech: 4, turret: 3 }, spawnDelaySec: 1.5 },
      { enemyCounts: { hacker: 4, charger: 6, turret: 4, leech: 4, drone: 12 }, spawnDelaySec: 2.0 },
    ],
    rewardCredits: 2500,
    rewardScore: 2000,
    rewardModule: 'MAINFRAME OVERRIDE KEYCARD',
  },
  {
    id: 6,
    code: 'MSN-FINAL',
    title: 'THE ADMINISTRATOR',
    subtitle: 'Central AI Mainframe Core',
    arena: 'Central AI Mainframe Core',
    threatLevel: 'CRITICAL',
    storyBeat: 'Reveal the Administrator.',
    zixDialogueBriefing:
      '"There it is. The Central Intelligence Mainframe. The Administrator. He controls all four vital subsystems: MATRIX SHIELD, GATLING ARRAY, THRUSTER RELAY, and MAINFRAME CORE. This is where seven years of autonomous evolution ends. Stand by, Operator. Overclock everything."',
    zixDialogueDebrief:
      '"ADMINISTRATOR CORE DESTROYED. Subsystems falling offline across all sectors..."',
    contextStory:
      'Facility AI ADMINISTRATOR activated. It controls 4 critical subsystems: MATRIX SHIELD, GATLING ARRAY, THRUSTER RELAY, and MAINFRAME CORE. Subsystems will be exposed. Destroy all subsystems and engage continuous Overclock to terminate the node.',
    briefing:
      'Facility AI ADMINISTRATOR activated. It controls 4 critical subsystems: MATRIX SHIELD, GATLING ARRAY, THRUSTER RELAY, and MAINFRAME CORE. Subsystems will be exposed. Destroy all subsystems and engage continuous Overclock to terminate the node.',
    primaryObjective: 'DESTROY ADMINISTRATOR SUBSYSTEMS & TERMINATE AI CORE',
    secondaryObjectives: [
      'Dismantle all 4 boss subsystems before destroying core mainframe',
      'Maintain maximum Overclock saturation during vulnerability phases',
      'Overcome full facility defense matrix without chassis destruction',
    ],
    intelligence: [
      'The Administrator cycles between 4 combat phases with rotating vulnerabilities',
      'Shield matrices must be penetrated with heavy Overclock burst fire',
    ],
    systemWarning: 'PHASE 4 EXPOSES SUBSYSTEMS. OVERCLOCK DESTROYS SHIELD BARRIERS.',
    completionConditionText: 'Destroy all 4 boss subsystems and reduce AI Core HP to 0.',
    failureConditionText: 'Core destruction or 100% Thermal Meltdown detonation.',
    waves: [
      { enemyCounts: { drone: 6, leech: 3, hacker: 2 }, spawnDelaySec: 0.5, hazardNote: 'MAIN AI COMBAT — PHASE 1: FULL FACILITY DEPLOYMENT' },
      { enemyCounts: { drone: 8, charger: 4, leech: 4, turret: 3 }, spawnDelaySec: 1.0, hazardNote: 'PHASE 2: DEFENSE MATRIX ONLINE' },
      { enemyCounts: { hacker: 5, drone: 10, leech: 5, charger: 5, turret: 4 }, spawnDelaySec: 1.5, hazardNote: 'PHASE 3: ALL SUBSYSTEMS ACTIVE' },
      { enemyCounts: { hacker: 6, drone: 12, leech: 6, charger: 6, turret: 5 }, spawnDelaySec: 2.0, hazardNote: 'PHASE 4: TOTAL FACILITY LOCKDOWN — ADMINISTRATOR ENGAGED' },
    ],
    rewardCredits: 5000,
    rewardScore: 5000,
    rewardModule: 'ENDLESS OVERDRIVE SIMULATION ACCESS',
    bossMission: true,
  },
];


