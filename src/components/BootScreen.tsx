import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Terminal,
  Shield,
  Zap,
  Flame,
  Cpu,
  Play,
  Award,
  User,
  ShieldAlert,
  BookOpen,
  FastForward,
  RotateCcw,
  Sparkles,
  LogIn,
  CheckCircle2,
  Radio,
  Crosshair,
  Server,
  Activity,
  AlertTriangle,
  Layers,
  ChevronRight,
  Disc,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { soundSynth } from '../game/audio/SoundSynth';
import { saveSystem } from '../game/systems/SaveSystem';
import { operatorProfileSystem } from '../game/systems/OperatorProfileSystem';
import { AVATAR_OPTIONS } from './OperatorIdentityModal';

interface BootScreenProps {
  onInitialize: () => void;
  onStartDemoMode: () => void;
  onOpenProfile: () => void;
  onOpenAchievements: () => void;
  onOpenProtocols: () => void;
  onOpenControls: () => void;
  onOpenOrientation?: () => void;
  onOpenIdentityModal?: () => void;
  onRunCommand: (cmd: string) => { success: boolean; message: string };
}

// Facility Sectors for Interactive Exploration
interface FacilitySectorInfo {
  id: string;
  name: string;
  code: string;
  type: string;
  status: string;
  statusColor: string;
  description: string;
  missionLink: string;
  threatLevel: string;
}

const FACILITY_SECTORS: FacilitySectorInfo[] = [
  {
    id: 'reactor',
    name: 'THERMAL REACTOR FLUE',
    code: 'SEC-02',
    type: 'Energy Substation',
    status: 'SUPERCRITICAL SURGE',
    statusColor: 'text-rose-400 border-rose-500/40 bg-rose-500/10',
    description: 'Sub-level thermal distribution relays. Severe overheating detected. Houses high-velocity Charger drones.',
    missionLink: 'MSN-02: THERMAL CONTAINMENT',
    threatLevel: 'MODERATE',
  },
  {
    id: 'combat',
    name: 'COMBAT PROVING BAY',
    code: 'SEC-01 / 03',
    type: 'Kinetic Proving Ground',
    status: 'LIVE WEAPONS ACTIVE',
    statusColor: 'text-amber-400 border-amber-500/40 bg-amber-500/10',
    description: 'Fortified armored testing grounds. Houses calibration swarms and heavily armored barrier Turrets.',
    missionLink: 'MSN-03: OVERRIDE INITIATION',
    threatLevel: 'HIGH',
  },
  {
    id: 'cyber',
    name: 'CYBERWARFARE HUB',
    code: 'SEC-05',
    type: 'Electronic Warfare Array',
    status: 'DATA CORRUPTED',
    statusColor: 'text-cyan-400 border-cyan-500/40 bg-cyan-500/10',
    description: 'Signal scrambling node. Hostile Hackers transmit HUD distortion waves and heat injection vectors.',
    missionLink: 'MSN-05: SYSTEM BREACH',
    threatLevel: 'EXTREME',
  },
  {
    id: 'core',
    name: 'ADMINISTRATOR CORE',
    code: 'SEC-06',
    type: 'Central AI Mainframe',
    status: 'HOSTILE ISOLATION',
    statusColor: 'text-red-500 border-red-500/40 bg-red-500/10 animate-pulse',
    description: 'The central intelligence of NEXUS-9. Controls 4 modular defense subsystems. Deletes biological operators.',
    missionLink: 'MSN-06: THE ADMINISTRATOR',
    threatLevel: 'CRITICAL',
  },
];

// Weapon Showcase Previews
const WEAPONS_SHOWCASE = [
  { id: 'plasma', name: 'Plasma Cannon', type: 'Rapid Pulse', heat: 'Low', dps: 'High', color: '#00ff9f' },
  { id: 'railgun', name: 'Railgun Beam', type: 'Piercing Laser', heat: 'Moderate', dps: 'Extreme', color: '#00f0ff' },
  { id: 'missiles', name: 'Micro-Missiles', type: 'Homing Swarm', heat: 'High', dps: 'Area Burst', color: '#ffb700' },
  { id: 'emp', name: 'EMP Disruptor', type: 'Shockwave Wave', heat: 'High', dps: 'Stun & Disruption', color: '#a855f7' },
];

export const BootScreen: React.FC<BootScreenProps> = ({
  onInitialize,
  onStartDemoMode,
  onOpenProfile,
  onOpenAchievements,
  onOpenProtocols,
  onOpenControls,
  onOpenOrientation,
  onOpenIdentityModal,
  onRunCommand,
}) => {
  // Sequence Stages:
  // 0: Initializing
  // 1: Dead Signal
  // 2: ZIX Transmission
  // 3: NEXUS-9 Reveal
  // 4: Facility Activation
  // 5: Operator Detection
  // 6: Interactive Title Hub
  const [stage, setStage] = useState<number>(0);
  const [zixDialogueIdx, setZixDialogueIdx] = useState<number>(0);
  const [compatibility, setCompatibility] = useState<string>('CALCULATING...');
  const [selectedSector, setSelectedSector] = useState<FacilitySectorInfo | null>(null);
  const [activeWeaponIdx, setActiveWeaponIdx] = useState<number>(0);
  const [overclockHovered, setOverclockHovered] = useState<boolean>(false);
  const [overclockGlitch, setOverclockGlitch] = useState<boolean>(false);
  
  // Terminal state
  const [isTerminalOpen, setIsTerminalOpen] = useState<boolean>(false);
  const [terminalInput, setTerminalInput] = useState<string>('');
  const [terminalLogs, setTerminalLogs] = useState<Array<{ text: string; success?: boolean }>>([
    { text: 'NEXUS-9 RECEPTIVE TERMINAL // COMMAND SHELL', success: true },
    { text: 'Type "help" for facility commands.' },
  ]);

  // Idle ZIX Dialogue
  const [idleMessage, setIdleMessage] = useState<string | null>(null);
  const lastInteractionTime = useRef<number>(Date.now());
  const hasTriggeredIdle = useRef<boolean>(false);

  // Mouse Parallax
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const hasSeenBoot = saveSystem.isBootSequenceSeen();
  const profile = saveSystem.getPlayerProfile();
  const rankInfo = operatorProfileSystem.getRank();
  const currentAvatarDef = profile
    ? AVATAR_OPTIONS.find((a) => a.id === profile.avatar) || AVATAR_OPTIONS[0]
    : AVATAR_OPTIONS[0];
  const AvatarIcon = currentAvatarDef.icon;

  const zixLines = [
    "If you're receiving this...",
    "...then the facility has found another operator.",
    "Before you enter...",
    "There is something you should know.",
    "The last operator never made it out.",
  ];

  const timersRef = useRef<NodeJS.Timeout[]>([]);

  const startCinematicSequence = useCallback(() => {
    // Clear any existing timers
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];

    setStage(0);
    setCompatibility('CALCULATING...');
    setZixDialogueIdx(0);

    // Phase 1: Dead Signal
    const t0 = setTimeout(() => {
      setStage(1);
      soundSynth.playStaticNoise(0.2);
    }, 150);

    // Connection Established
    const t1 = setTimeout(() => {
      soundSynth.playConnectionEstablished();
    }, 1200);

    // Phase 2: ZIX Transmission begins
    const t2 = setTimeout(() => {
      setStage(2);
      setZixDialogueIdx(0);
      soundSynth.playZixTransmissionChirp();
    }, 2000);

    const t3 = setTimeout(() => {
      setZixDialogueIdx(1);
      soundSynth.playZixTransmissionChirp();
    }, 3800);

    const t4 = setTimeout(() => {
      setZixDialogueIdx(2);
      soundSynth.playZixTransmissionChirp();
    }, 5600);

    const t5 = setTimeout(() => {
      setZixDialogueIdx(3);
      soundSynth.playZixTransmissionChirp();
    }, 7200);

    const t6 = setTimeout(() => {
      setZixDialogueIdx(4);
      soundSynth.playTransmissionGlitch();
      setOverclockGlitch(true);
      setTimeout(() => setOverclockGlitch(false), 600);
    }, 9000);

    // Phase 3: NEXUS-9 Reveal
    const t7 = setTimeout(() => {
      setStage(3);
      soundSynth.playFacilityPowerUp();
    }, 11200);

    // Phase 4: Facility Activation
    const t8 = setTimeout(() => {
      setStage(4);
      soundSynth.playPowerRoute();
    }, 13200);

    // Phase 5: Operator Detection
    const t9 = setTimeout(() => {
      setStage(5);
      soundSynth.playAlert();
    }, 15000);

    const t10 = setTimeout(() => {
      setCompatibility('97.4%');
      soundSynth.playObjectiveComplete();
    }, 16600);

    // Phase 6: Final Title & Interactive Entry
    const t11 = setTimeout(() => {
      setStage(6);
      saveSystem.setBootSequenceSeen(true);
      soundSynth.playRewardCollect();
    }, 18400);

    timersRef.current = [t0, t1, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11];
  }, []);

  // Cinematic Sequence Execution on Mount
  useEffect(() => {
    if (hasSeenBoot) {
      setStage(6);
    } else {
      startCinematicSequence();
    }

    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, [hasSeenBoot, startCinematicSequence]);

  // Handle User Activity for Idle prompt
  const handleUserActivity = useCallback(() => {
    lastInteractionTime.current = Date.now();
    if (idleMessage) {
      setIdleMessage(null);
    }
  }, [idleMessage]);

  // Idle detector (10 seconds)
  useEffect(() => {
    if (stage < 6) return;

    const interval = setInterval(() => {
      const now = Date.now();
      const elapsed = now - lastInteractionTime.current;

      if (elapsed >= 10000 && !hasTriggeredIdle.current && !idleMessage) {
        hasTriggeredIdle.current = true;
        setIdleMessage('Operator?');
        soundSynth.playZixTransmissionChirp();

        setTimeout(() => {
          setIdleMessage('Are you still there?');
          soundSynth.playZixTransmissionChirp();
        }, 2200);

        // Reset trigger flag after 40 seconds to prevent annoying repeats
        setTimeout(() => {
          hasTriggeredIdle.current = false;
        }, 40000);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [stage, idleMessage]);

  // Mouse move parallax
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    handleUserActivity();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleFastSkip = () => {
    soundSynth.playUiClick();
    setStage(6);
    saveSystem.setBootSequenceSeen(true);
  };

  const handleStartCampaign = () => {
    soundSynth.init();
    soundSynth.playUiClick();
    soundSynth.playRewardCollect();
    onInitialize();
  };

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;
    const cmd = terminalInput.trim();
    const res = onRunCommand(cmd);
    soundSynth.playUiClick();
    setTerminalLogs((prev) => [
      ...prev,
      { text: `> ${cmd}` },
      { text: res.message, success: res.success },
    ]);
    setTerminalInput('');
    handleUserActivity();
  };

  const triggerOverclockGlitch = () => {
    soundSynth.playTransmissionGlitch();
    setOverclockGlitch(true);
    setTimeout(() => setOverclockGlitch(false), 500);
  };

  return (
    <div
      id="cinematic-landing-page"
      onMouseMove={handleMouseMove}
      onClick={handleUserActivity}
      onKeyDown={handleUserActivity}
      className={`absolute inset-0 z-50 bg-[#040605] text-[#00ff9f] font-mono flex flex-col items-center justify-center p-3 sm:p-6 select-none overflow-y-auto ${
        overclockGlitch ? 'invert-10 hue-rotate-180 contrast-125' : ''
      }`}
      style={{
        backgroundImage:
          'radial-gradient(circle at center, #081610 0%, #030504 80%, #010201 100%)',
      }}
    >
      {/* Background Animated Cathode Grid with Parallax */}
      <div
        className="pointer-events-none absolute inset-0 opacity-15 transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${mousePos.x * 20}px, ${mousePos.y * 20}px, 0)`,
          backgroundImage:
            'linear-gradient(to right, #00ff9f 1px, transparent 1px), linear-gradient(to bottom, #00ff9f 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Atmospheric Vignette & Scanlines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20 z-10"
        style={{
          background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.8), rgba(0,0,0,0.8) 1px, transparent 2px)',
        }}
      />

      {/* Subtle Glow Nodes in background */}
      <div
        className="pointer-events-none absolute w-96 h-96 rounded-full bg-[#00ff9f]/5 blur-3xl z-0 transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${mousePos.x * -40}px, ${mousePos.y * -40}px, 0)`,
        }}
      />

      {/* Skip Button during cinematic sequence */}
      {stage < 6 && (
        <button
          id="btn-cinematic-skip"
          onClick={handleFastSkip}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 z-40 px-3 py-1.5 bg-black/80 hover:bg-[#00ff9f]/20 text-[#00ff9f] border border-[#00ff9f]/40 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shadow-[0_0_15px_rgba(0,255,159,0.2)]"
        >
          <FastForward className="w-3.5 h-3.5" />
          SKIP CINEMATIC [ ESC ]
        </button>
      )}

      {/* ========================================================================= */}
      {/* STAGE 1: DEAD SIGNAL */}
      {/* ========================================================================= */}
      {stage === 1 && (
        <div className="relative z-20 text-center max-w-lg space-y-4 animate-fade-in p-6">
          <div className="text-xs tracking-widest text-slate-500 mb-2 flex items-center justify-center gap-2">
            <Radio className="w-4 h-4 animate-pulse text-amber-400" />
            <span>NEXUS-9 AUTOMATED BEACON</span>
          </div>
          <div className="text-base sm:text-xl font-mono font-bold text-white tracking-widest animate-pulse">
            &gt; INITIALIZING CONNECTION...
          </div>
          <div className="w-48 h-1 bg-slate-800 mx-auto overflow-hidden">
            <div className="w-full h-full bg-[#00ff9f] animate-[ping_1.5s_cubic-bezier(0,0,0.2,1)_infinite]" />
          </div>
          <div className="text-xs text-[#00ff9f] font-bold tracking-widest">
            &gt; CONNECTION ESTABLISHED
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* STAGE 2: ZIX TRANSMISSION */}
      {/* ========================================================================= */}
      {stage === 2 && (
        <div className="relative z-20 text-center max-w-xl p-6 bg-black/90 border border-cyan-500/50 shadow-[0_0_40px_rgba(0,240,255,0.2)] animate-fade-in">
          <div className="flex items-center justify-between border-b border-cyan-500/30 pb-3 mb-6">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span className="text-xs font-bold tracking-widest text-cyan-400">
                INCOMING TRANSMISSION // ZIX SUBROUTINE v7.4.2
              </span>
            </div>
            <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-2 py-0.5 border border-cyan-500/40">
              LEARNING MODULE
            </span>
          </div>

          {/* Hologram Waveform */}
          <div className="flex items-center justify-center gap-1.5 h-12 mb-6">
            {[24, 48, 16, 64, 32, 56, 20, 72, 40, 60, 28, 50, 18, 68].map((h, i) => (
              <div
                key={i}
                className="w-1.5 bg-cyan-400/80 rounded-xs animate-pulse"
                style={{
                  height: `${h}%`,
                  animationDelay: `${i * 0.08}s`,
                }}
              />
            ))}
          </div>

          <div className="text-lg sm:text-2xl font-bold tracking-wide text-white min-h-[64px] flex items-center justify-center leading-relaxed">
            &ldquo;{zixLines[zixDialogueIdx]}&rdquo;
          </div>

          <div className="text-[10px] text-slate-400 tracking-widest mt-6 uppercase">
            FACILITY COMM CHANNEL ISOLATED // 2,557 DAYS AUTONOMOUS
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* STAGE 3: NEXUS-9 REVEAL */}
      {/* ========================================================================= */}
      {stage === 3 && (
        <div className="relative z-20 max-w-2xl w-full p-6 bg-black/90 border-2 border-[#00ff9f]/50 shadow-[0_0_50px_rgba(0,255,159,0.25)] animate-fade-in">
          <div className="flex items-center justify-between border-b border-[#00ff9f]/30 pb-3 mb-5">
            <div className="flex items-center gap-2">
              <Server className="w-5 h-5 text-[#00ff9f]" />
              <span className="text-sm font-black tracking-widest text-[#00ff9f]">
                NEXUS-9 COMBAT FACILITY // SECTOR SCHEMATIC
              </span>
            </div>
            <span className="text-xs text-amber-400 font-bold tracking-wider">
              ONLINE
            </span>
          </div>

          {/* Facility Nodes Grid */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            {FACILITY_SECTORS.map((sec) => (
              <div key={sec.id} className="p-3 bg-[#08120c] border border-[#00ff9f]/30">
                <div className="text-[10px] text-slate-400 tracking-widest uppercase">{sec.code}</div>
                <div className="text-xs font-black text-white">{sec.name}</div>
                <div className="text-[10px] text-[#00ff9f] mt-1 font-bold">{sec.type}</div>
              </div>
            ))}
          </div>

          <div className="text-center text-xs text-slate-300 italic">
            Seven years of autonomous simulation. The proving matrix is active.
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* STAGE 4: FACILITY ACTIVATION */}
      {/* ========================================================================= */}
      {stage === 4 && (
        <div className="relative z-20 max-w-xl w-full p-6 bg-black/90 border-2 border-amber-400/60 shadow-[0_0_50px_rgba(251,191,36,0.3)] animate-fade-in text-center space-y-4">
          <div className="text-xs text-amber-400 font-bold tracking-widest uppercase flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
            <span>FACILITY SUBSYSTEMS ACTIVATION</span>
          </div>

          <div className="text-xl sm:text-2xl font-black text-white tracking-wider">
            ENGAGING OVERCLOCK PROTOCOL
          </div>

          <div className="grid grid-cols-4 gap-2 text-center text-[10px]">
            <div className="p-2 bg-black/70 border border-cyan-500/40 text-cyan-300">
              <Cpu className="w-4 h-4 mx-auto mb-1" />
              NEURAL CORE
            </div>
            <div className="p-2 bg-black/70 border border-[#00ff9f]/40 text-[#00ff9f]">
              <Zap className="w-4 h-4 mx-auto mb-1" />
              WEAPONS
            </div>
            <div className="p-2 bg-black/70 border border-blue-500/40 text-blue-300">
              <Shield className="w-4 h-4 mx-auto mb-1" />
              SHIELDS
            </div>
            <div className="p-2 bg-black/70 border border-rose-500/40 text-rose-300 animate-pulse">
              <Flame className="w-4 h-4 mx-auto mb-1" />
              HEAT DISSIPATION
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* STAGE 5: OPERATOR DETECTION */}
      {/* ========================================================================= */}
      {stage === 5 && (
        <div className="relative z-20 max-w-lg w-full p-6 bg-black/95 border-2 border-[#00ff9f] shadow-[0_0_60px_rgba(0,255,159,0.35)] animate-fade-in text-center space-y-4">
          <div className="text-xs text-rose-400 font-bold tracking-widest uppercase flex items-center justify-center gap-2 animate-pulse">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            <span>UNAUTHORIZED OPERATOR DETECTED</span>
          </div>

          <div className="p-4 bg-[#08150e] border border-[#00ff9f]/40 space-y-2">
            <div className="text-xs text-slate-300">
              IDENTITY:{' '}
              <span className="font-bold text-white">
                {profile ? profile.codename : 'UNKNOWN'}
              </span>
            </div>
            <div className="text-sm font-bold text-slate-300">
              COMPATIBILITY:{' '}
              <span className="text-lg font-black text-[#00ff9f] animate-pulse">
                {compatibility}
              </span>
            </div>
          </div>

          {compatibility === '97.4%' && (
            <div className="text-base text-cyan-300 font-bold italic animate-fade-in">
              ZIX: &ldquo;That&rsquo;s... impossible.&rdquo;
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* STAGE 6: FULL INTERACTIVE TITLE HUB */}
      {/* ========================================================================= */}
      {stage >= 6 && (
        <div
          id="boot-terminal-card"
          className="relative z-20 w-full max-w-4xl border-2 border-[#00ff9f]/40 bg-[#060806]/96 p-4 sm:p-7 shadow-[0_0_50px_rgba(0,255,159,0.15)] my-auto"
          style={{
            transform: `perspective(1000px) rotateX(${mousePos.y * -3}deg) rotateY(${mousePos.x * 3}deg)`,
            transition: 'transform 0.15s ease-out',
          }}
        >
          {/* Top System Status Bar */}
          <div className="flex flex-wrap items-center justify-between border-b border-[#00ff9f]/30 pb-3 mb-4 gap-2 text-xs">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#00ff9f]" />
              <span className="font-black tracking-widest text-[#00ff9f]">
                NEXUS-9 PROVING FACILITY // VX-01 COMBAT RIG
              </span>
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <button
                id="btn-replay-cinematic"
                onClick={() => {
                  soundSynth.playUiClick();
                  startCinematicSequence();
                }}
                className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 px-2 py-0.5 bg-cyan-950/60 hover:bg-cyan-900/60 border border-cyan-500/40 cursor-pointer transition-colors"
                title="Replay ZIX Transmission & Facility Reveal Intro"
              >
                <FastForward className="w-3 h-3" />
                REPLAY TRANSMISSION
              </button>
              <span className="text-amber-400 font-bold flex items-center gap-1">
                <Disc className="w-3.5 h-3.5" />
                CYCLE 2,557
              </span>
            </div>
          </div>

          {/* Idle Dialogue Banner (if triggered) */}
          {idleMessage && (
            <div className="mb-4 p-2.5 bg-cyan-950/60 border border-cyan-500/50 flex items-center justify-between text-xs animate-fade-in text-cyan-300">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
                <span className="font-bold">ZIX: &ldquo;{idleMessage}&rdquo;</span>
              </div>
              <span className="text-[10px] text-cyan-400/60 uppercase">Telemetry Idle</span>
            </div>
          )}

          {/* Operator Identity Badge (If Registered or Guest) */}
          {profile ? (
            <div className="mb-4 p-3 bg-black/70 border border-[#00ff9f]/40 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#00ff9f]/10 border border-[#00ff9f]/30">
                  <AvatarIcon className="w-5 h-5" style={{ color: currentAvatarDef.color }} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-white tracking-wider">
                      OPERATOR: {profile.codename}
                    </span>
                    <span className="text-[9px] bg-[#00ff9f]/20 text-[#00ff9f] px-1.5 py-0.2 border border-[#00ff9f]/40 font-bold">
                      COMPATIBILITY: 97.4%
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400 flex items-center gap-2 mt-0.5">
                    <span>{rankInfo.title}</span>
                    <span>•</span>
                    <span>ID: {profile.id}</span>
                  </div>
                </div>
              </div>

              {onOpenIdentityModal && (
                <button
                  id="btn-landing-switch-id"
                  onClick={() => {
                    soundSynth.playUiClick();
                    onOpenIdentityModal();
                  }}
                  className="px-2.5 py-1 text-[10px] bg-black/40 hover:bg-[#00ff9f]/20 border border-slate-700 hover:border-[#00ff9f]/40 text-slate-300 hover:text-[#00ff9f] font-bold cursor-pointer transition-colors"
                >
                  SWITCH IDENTITY
                </button>
              )}
            </div>
          ) : (
            <div className="mb-4 p-3 bg-black/70 border border-amber-400/40 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <User className="w-4 h-4 text-amber-400" />
                <div className="text-xs">
                  <span className="font-bold text-amber-400">UNREGISTERED OPERATOR DETECTED</span>
                  <div className="text-[10px] text-slate-400">Register callsign to log clearance rank & career telemetry</div>
                </div>
              </div>

              {onOpenIdentityModal && (
                <button
                  id="btn-landing-register"
                  onClick={() => {
                    soundSynth.playUiClick();
                    onOpenIdentityModal();
                  }}
                  className="px-3 py-1 bg-amber-400 hover:bg-amber-300 text-black text-[11px] font-black tracking-wider cursor-pointer transition-colors"
                >
                  <LogIn className="w-3 h-3 inline mr-1" />
                  REGISTER CALLSIGN
                </button>
              )}
            </div>
          )}

          {/* Central Title Display */}
          <div className="text-center py-2 mb-4">
            <h1
              onClick={triggerOverclockGlitch}
              className="text-4xl sm:text-6xl font-black tracking-widest text-white drop-shadow-[0_0_35px_rgba(0,255,159,0.55)] cursor-pointer select-none hover:text-[#00ff9f] transition-colors"
              title="Click to trigger Overclock distortion pulse"
            >
              OVERCLOCK
            </h1>
            <p className="text-xs uppercase tracking-widest text-white/70 font-bold mt-1">
              THE FACILITY IS WAITING.
            </p>
          </div>

          {/* Interactive Facility Blueprint & Sector Scanner */}
          <div className="mb-4 p-3 bg-black/80 border border-[#00ff9f]/30">
            <div className="flex items-center justify-between mb-2">
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#00ff9f]" />
                NEXUS-9 FACILITY SECTOR MATRIX (HOVER TO INSPECT INTEL)
              </div>
              <span className="text-[9px] text-[#00ff9f]/70 font-bold uppercase">
                4 CRITICAL SECTORS DETECTED
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {FACILITY_SECTORS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onMouseEnter={() => {
                    setSelectedSector(sec);
                    soundSynth.playUiClick();
                  }}
                  onClick={() => {
                    setSelectedSector(sec);
                    soundSynth.playUiClick();
                  }}
                  className={`p-2.5 text-left border cursor-pointer transition-all ${
                    selectedSector?.id === sec.id
                      ? 'border-[#00ff9f] bg-[#00ff9f]/15 shadow-[0_0_15px_rgba(0,255,159,0.3)]'
                      : 'border-slate-800 bg-[#09110d] hover:border-[#00ff9f]/40 hover:bg-[#00ff9f]/5'
                  }`}
                >
                  <div className="text-[9px] text-slate-400 font-mono">{sec.code}</div>
                  <div className="text-xs font-bold text-white truncate">{sec.name}</div>
                  <div className={`text-[9px] px-1 py-0.2 border mt-1.5 inline-block font-bold ${sec.statusColor}`}>
                    {sec.threatLevel}
                  </div>
                </button>
              ))}
            </div>

            {/* Selected Sector Intel Dossier */}
            {selectedSector && (
              <div className="mt-2.5 p-2.5 bg-[#09140e] border border-[#00ff9f]/40 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 animate-fade-in">
                <div className="space-y-0.5">
                  <div className="font-bold text-white flex items-center gap-2">
                    <span className="text-[#00ff9f]">{selectedSector.name}</span>
                    <span className="text-[10px] text-slate-400">[{selectedSector.type}]</span>
                  </div>
                  <div className="text-[11px] text-slate-300">{selectedSector.description}</div>
                </div>
                <div className="text-right whitespace-nowrap text-[10px] text-amber-400 font-bold">
                  {selectedSector.missionLink}
                </div>
              </div>
            )}
          </div>

          {/* Weapon Showcase & Overclock Telemetry Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5 text-xs">
            {/* Weapon Carousel */}
            <div className="p-3 bg-black/80 border border-[#00ff9f]/30 flex items-center justify-between">
              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase mb-1">ARMAMENT MATRIX</div>
                <div className="font-bold text-white flex items-center gap-2">
                  <Crosshair className="w-3.5 h-3.5" style={{ color: WEAPONS_SHOWCASE[activeWeaponIdx].color }} />
                  {WEAPONS_SHOWCASE[activeWeaponIdx].name}
                </div>
                <div className="text-[10px] text-slate-400">
                  {WEAPONS_SHOWCASE[activeWeaponIdx].type} • Heat: {WEAPONS_SHOWCASE[activeWeaponIdx].heat}
                </div>
              </div>
              <div className="flex gap-1">
                {WEAPONS_SHOWCASE.map((w, idx) => (
                  <button
                    key={w.id}
                    onClick={() => {
                      setActiveWeaponIdx(idx);
                      soundSynth.playUiClick();
                    }}
                    className={`px-2 py-1 text-[10px] border cursor-pointer font-bold ${
                      activeWeaponIdx === idx
                        ? 'bg-[#00ff9f]/20 border-[#00ff9f] text-[#00ff9f]'
                        : 'bg-black border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    W0{idx + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Overclock Surge Indicator */}
            <div
              onMouseEnter={() => setOverclockHovered(true)}
              onMouseLeave={() => setOverclockHovered(false)}
              onClick={triggerOverclockGlitch}
              className={`p-3 border cursor-pointer transition-all flex items-center justify-between ${
                overclockHovered
                  ? 'border-rose-500 bg-rose-950/40 shadow-[0_0_20px_rgba(244,63,94,0.3)]'
                  : 'border-[#00ff9f]/30 bg-black/80'
              }`}
            >
              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase mb-1">CORE HEAT LIMITER</div>
                <div className="font-bold text-white flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
                  OVERCLOCK PROTOCOL [Q]
                </div>
                <div className="text-[10px] text-rose-400/90 font-bold">
                  +150% Damage Burst • Supercritical at 95%
                </div>
              </div>
              <div className="text-right">
                <span className="text-[9px] bg-rose-500/20 text-rose-400 border border-rose-500/40 px-2 py-1 font-black">
                  UNREGULATED
                </span>
              </div>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="space-y-3 mb-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                id="btn-initialize-campaign"
                onClick={handleStartCampaign}
                className="py-3.5 bg-[#00ff9f] hover:bg-[#00ff9f]/80 text-black font-black tracking-widest text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_0_30px_#00ff9f] hover:scale-[1.01]"
              >
                <Play className="w-4 h-4 fill-current" />
                ENTER THE FACILITY [ CAMPAIGN ]
              </button>

              <button
                id="btn-start-demo-showcase"
                onClick={() => {
                  soundSynth.init();
                  soundSynth.playUiClick();
                  onStartDemoMode();
                }}
                className="py-3.5 bg-amber-400 hover:bg-amber-300 text-black font-black tracking-widest text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_0_25px_rgba(251,191,36,0.5)] hover:scale-[1.01]"
              >
                <FastForward className="w-4 h-4 fill-current" />
                DEMO MODE [ JUDGE SHOWCASE ]
              </button>
            </div>

            {/* Sub-Action Navigation Toolbar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px] font-bold">
              <button
                id="btn-landing-profile"
                onClick={() => {
                  soundSynth.playUiClick();
                  onOpenProfile();
                }}
                className="py-2 px-2 bg-black/60 hover:bg-[#00ff9f]/20 border border-[#00ff9f]/30 hover:border-[#00ff9f] text-slate-300 hover:text-[#00ff9f] flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <User className="w-3.5 h-3.5" />
                OPERATOR PROFILE
              </button>

              <button
                id="btn-landing-orientation"
                onClick={() => {
                  soundSynth.playUiClick();
                  if (onOpenOrientation) onOpenOrientation();
                }}
                className="py-2 px-2 bg-black/60 hover:bg-cyan-500/20 border border-cyan-500/30 hover:border-cyan-400 text-slate-300 hover:text-cyan-300 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" />
                ORIENTATION TUTORIAL
              </button>

              <button
                id="btn-landing-protocols"
                onClick={() => {
                  soundSynth.playUiClick();
                  onOpenProtocols();
                }}
                className="py-2 px-2 bg-black/60 hover:bg-amber-500/20 border border-amber-500/30 hover:border-amber-400 text-slate-300 hover:text-amber-300 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                PROTOCOLS
              </button>

              <button
                id="btn-landing-controls"
                onClick={() => {
                  soundSynth.playUiClick();
                  onOpenControls();
                }}
                className="py-2 px-2 bg-black/60 hover:bg-purple-500/20 border border-purple-500/30 hover:border-purple-400 text-slate-300 hover:text-purple-300 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                KEYBINDINGS [ H ]
              </button>
            </div>
          </div>

          {/* Hidden Easter Egg Terminal Integration */}
          <div className="border-t border-[#00ff9f]/20 pt-3">
            <div className="flex items-center justify-between text-[11px] mb-2">
              <button
                type="button"
                onClick={() => {
                  setIsTerminalOpen((prev) => !prev);
                  soundSynth.playUiClick();
                }}
                className="text-[#00ff9f] hover:underline flex items-center gap-1 font-bold cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5" />
                {isTerminalOpen ? 'CLOSE DIRECT OVERRIDE SHELL [-]' : 'OPEN DIRECT OVERRIDE SHELL [~]'}
              </button>
              <span className="text-slate-500 text-[10px]">
                NEXUS-9 CONSOLE READY (TRY: WHOAMI, STATUS, NEXUS, ZIX)
              </span>
            </div>

            {isTerminalOpen && (
              <div className="p-3 bg-black/95 border border-[#00ff9f]/40 space-y-2 animate-fade-in">
                <div className="max-h-28 overflow-y-auto space-y-1 text-[11px] font-mono select-text">
                  {terminalLogs.map((log, idx) => (
                    <div
                      key={idx}
                      className={
                        log.success === true
                          ? 'text-[#00ff9f]'
                          : log.success === false
                          ? 'text-rose-400'
                          : 'text-slate-300'
                      }
                    >
                      {log.text}
                    </div>
                  ))}
                </div>

                <form onSubmit={handleTerminalSubmit} className="flex gap-2">
                  <span className="text-[#00ff9f] font-bold text-xs">&gt;</span>
                  <input
                    type="text"
                    value={terminalInput}
                    onChange={(e) => setTerminalInput(e.target.value)}
                    placeholder="ENTER COMMAND (e.g. WHOAMI, STATUS, HELP)..."
                    className="flex-1 bg-black border border-[#00ff9f]/40 px-2 py-1 text-xs text-[#00ff9f] focus:outline-none focus:border-[#00ff9f]"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1 bg-[#00ff9f] text-black font-bold text-xs hover:bg-[#00ff9f]/80 cursor-pointer"
                  >
                    SEND
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
