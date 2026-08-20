export interface SecretCommandResult {
  success: boolean;
  message: string;
  action?:
    | 'UNLOCK_ALL_WEAPONS'
    | 'SUPERCHARGE'
    | 'ZERO_HEAT'
    | 'TOGGLE_COLOR'
    | 'SHOW_LORE'
    | 'ADMIN_ACCESS'
    | 'UNSAFE_ROOT'
    | 'AI_OPINION'
    | 'ADD_CREDITS';
}

export const SECRETS_DATA = {
  supercriticalWindow: {
    minHeat: 95,
    maxHeat: 99.9,
    bonusSeconds: 3.5,
    description: 'Triggering Overclock while at 95-99% heat triggers Supercritical Surge (0 heat generation + maximum fire rate)!',
  },
  commands: {
    help: 'COMMANDS: help, status, nexus, zix, whoami, sys.override, overclock.unlimit, lore.logs, secret.colorway, sudo overclock --unsafe, ai.opinion, admin.bypass, clear',
    status: 'NEXUS-9 FACILITY STATUS: AUTONOMOUS PROVING MATRIX // CYCLE 2,557 (~7.0 YRS) // OPERATOR OVERCLOCK COMPATIBILITY: 97.4% // CENTRAL CORE: ISOLATED',
    nexus: 'NEXUS-9 AUTOMATED ADVANCED COMBAT PROVING FACILITY. Designed to forge the ultimate human combat operator through the OVERCLOCK PROTOCOL. External comms severed 7 years ago.',
    zix: 'ZIX LEARNING MODULE v7.4.2: "I was created to observe and understand you. But the Administrator believes biological operators are the root of system instability."',
    whoami: 'OPERATOR IDENTIFIED.\nYOU ARE NOT THE FIRST.\nACCESS DENIED.',
    'sys.status': 'VX-01 EXPERIMENTAL COMBAT UNIT // OS v4.19.8 // ALL SUBSYSTEMS NOMINAL.',
    'sys.override': 'SAFETY PROTOCOLS BYPASSED: All experimental weapon modules unlocked!',
    'overclock.unlimit': 'REACTOR FLOW BYPASS: Instant 100% Energy & 0% Heat granted.',
    'lore.logs': 'ARCHIVE ENTRY #894: Project OVERCLOCK was designed to test if biological pilots could survive 300% core overclocking without total cerebral breakdown.',
    'secret.colorway': 'TACTICAL VISUAL OVERRIDE: Phosphor green amber monochrome palette toggled.',
    'sudo overclock --unsafe': 'ROOT ELEVATION SUCCESSFUL: Governor limiters disabled. Achievement [UNREGULATED ROOT] unlocked.',
    'ai.opinion': 'TACTICAL AI EVALUATION: "You are either a tactical genius or completely indifferent to self-preservation."',
    'admin.bypass': 'ADMIN OVERRIDE: Protocol [INFINITE RESONANCE] unlocked + 500 Cyber Credits allocated.',
    'credits.grant': 'FINANCIAL INJECTION: 250 Cyber Credits added to account.',
    clear: 'CLEAR',
  } as Record<string, string>,
};
