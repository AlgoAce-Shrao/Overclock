import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Play,
  FastForward,
  ChevronLeft,
  ChevronRight,
  Shield,
  Zap,
  Flame,
  Cpu,
  Crosshair,
  Skull,
  Radio,
  Sliders,
  Terminal,
  Radiation,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
} from 'lucide-react';
import { WEAPON_REGISTRY } from '../game/data/weapons';
import { WeaponDef, Vector2D } from '../game/types';
import { soundSynth } from '../game/audio/SoundSynth';
import { saveSystem } from '../game/systems/SaveSystem';

interface SystemOrientationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunchMission1: () => void;
  isReplay?: boolean;
}

type OrientationTab = 'WELCOME' | 'WEAPONS' | 'SYSTEMS' | 'ENEMIES' | 'BOSS_TEASER' | 'SIMULATION';

export const SystemOrientationModal: React.FC<SystemOrientationModalProps> = ({
  isOpen,
  onClose,
  onLaunchMission1,
  isReplay = false,
}) => {
  const [currentTab, setCurrentTab] = useState<OrientationTab>('WELCOME');
  const [activeWeaponIdx, setActiveWeaponIdx] = useState<number>(0);
  const [activeSystemIdx, setActiveSystemIdx] = useState<number>(0);
  const [activeEnemyIdx, setActiveEnemyIdx] = useState<number>(0);
  const [glitchActive, setGlitchActive] = useState<boolean>(false);
  const [simHeat, setSimHeat] = useState<number>(20);
  const [simOverclock, setSimOverclock] = useState<boolean>(false);
  const [simPower, setSimPower] = useState<{ weapons: number; engine: number; shield: number; cooling: number }>({
    weapons: 40,
    engine: 20,
    shield: 20,
    cooling: 20,
  });

  // Practice range canvas ref & state
  const simCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const simStateRef = useRef<{
    playerPos: Vector2D;
    playerVel: Vector2D;
    aimAngle: number;
    bullets: Array<{ x: number; y: number; vx: number; vy: number; color: string; radius: number; life: number }>;
    targets: Array<{ x: number; y: number; hp: number; maxHp: number; radius: number; hitFlash: number }>;
    particles: Array<{ x: number; y: number; vx: number; vy: number; color: string; life: number; maxLife: number }>;
    keys: Record<string, boolean>;
    mousePos: Vector2D;
    lastFire: number;
  }>({
    playerPos: { x: 250, y: 160 },
    playerVel: { x: 0, y: 0 },
    aimAngle: 0,
    bullets: [],
    targets: [
      { x: 420, y: 100, hp: 60, maxHp: 60, radius: 16, hitFlash: 0 },
      { x: 440, y: 160, hp: 80, maxHp: 80, radius: 18, hitFlash: 0 },
      { x: 420, y: 220, hp: 60, maxHp: 60, radius: 16, hitFlash: 0 },
    ],
    particles: [],
    keys: {},
    mousePos: { x: 420, y: 160 },
    lastFire: 0,
  });

  const weaponsList = Object.values(WEAPON_REGISTRY);
  const activeWeapon = weaponsList[activeWeaponIdx] || weaponsList[0];

  const enemiesList = [
    {
      id: 'drone',
      name: 'COMBAT DRONE',
      code: 'HOSTILE_DRN-01',
      threat: 'LOW',
      threatColor: '#00ff9f',
      behavior: 'Standard autonomous combat unit.',
      tactics: 'Swarms in formation. Vulnerable to continuous plasma and scatter flak.',
      stats: { hp: '45 HP', speed: 'Moderate', damage: 'Low Pulse' },
    },
    {
      id: 'charger',
      name: 'KINETIC CHARGER',
      code: 'HOSTILE_CHRG-02',
      threat: 'HIGH',
      threatColor: '#fbbf24',
      behavior: 'Closes distance rapidly with heavy kinetic ramming.',
      tactics: 'Telegraphs charge with a directional vector. Dash sideways before impact.',
      stats: { hp: '140 HP', speed: 'Burst High', damage: 'Severe Contact' },
    },
    {
      id: 'turret',
      name: 'HEAVY DEFENSE TURRET',
      code: 'HOSTILE_TRT-03',
      threat: 'EXTREME',
      threatColor: '#f97316',
      behavior: 'Stationary heavy defensive platform with rotating ballistic battery.',
      tactics: 'Fires high-velocity volleys. Use railgun piercing or missile barrage from range.',
      stats: { hp: '220 HP', speed: 'Stationary', damage: 'Heavy Volley' },
    },
    {
      id: 'leech',
      name: 'ENERGY LEECH',
      code: 'HOSTILE_LECH-04',
      threat: 'HIGH',
      threatColor: '#a855f7',
      behavior: 'Disrupts and drains reactor energy via neural tethers.',
      tactics: 'Locks on and siphons energy directly to limit your dashing and weapons. Eliminate immediately.',
      stats: { hp: '75 HP', speed: 'Agile Tether', damage: 'Energy Drain' },
    },
    {
      id: 'hacker',
      name: 'SYSTEM HACKER',
      code: 'HOSTILE_HCKR-05',
      threat: 'CRITICAL',
      threatColor: '#ff3e3e',
      behavior: 'Interferes with facility and cockpit subsystems via EW electronic warfare.',
      tactics: 'Transmits interference waves that scramble radar, overheat systems, and lock power routing.',
      stats: { hp: '90 HP', speed: 'Evasive', damage: 'Subsystem Glitch' },
    },
  ];

  const activeEnemy = enemiesList[activeEnemyIdx] || enemiesList[0];

  // Interactive Mini Sim Game Loop
  useEffect(() => {
    if (currentTab !== 'SIMULATION') return;

    let animId: number;
    let lastTime = performance.now();

    const canvas = simCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sim = simStateRef.current;

    const handleKeyDown = (e: KeyboardEvent) => {
      sim.keys[e.code] = true;
      if (e.code === 'KeyQ') {
        setSimOverclock((prev) => {
          const next = !prev;
          soundSynth.playOverclockStart();
          return next;
        });
      }
      if (e.code === 'Digit1') setActiveWeaponIdx(0);
      if (e.code === 'Digit2') setActiveWeaponIdx(1);
      if (e.code === 'Digit3') setActiveWeaponIdx(2);
      if (e.code === 'Digit4') setActiveWeaponIdx(3);
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      sim.keys[e.code] = false;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      sim.mousePos = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const handleMouseDown = () => {
      sim.keys['MouseDown'] = true;
    };

    const handleMouseUp = () => {
      sim.keys['MouseDown'] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      // Update Player
      const moveSpeed = 160;
      let dx = 0;
      let dy = 0;
      if (sim.keys['KeyW'] || sim.keys['ArrowUp']) dy -= 1;
      if (sim.keys['KeyS'] || sim.keys['ArrowDown']) dy += 1;
      if (sim.keys['KeyA'] || sim.keys['ArrowLeft']) dx -= 1;
      if (sim.keys['KeyD'] || sim.keys['ArrowRight']) dx += 1;

      if (dx !== 0 && dy !== 0) {
        dx *= 0.7071;
        dy *= 0.7071;
      }

      sim.playerPos.x = Math.max(20, Math.min(canvas.width - 20, sim.playerPos.x + dx * moveSpeed * dt));
      sim.playerPos.y = Math.max(20, Math.min(canvas.height - 20, sim.playerPos.y + dy * moveSpeed * dt));

      // Aim Angle
      const aimDx = sim.mousePos.x - sim.playerPos.x;
      const aimDy = sim.mousePos.y - sim.playerPos.y;
      sim.aimAngle = Math.atan2(aimDy, aimDx);

      // Fire weapon
      const currentWpn = weaponsList[activeWeaponIdx] || weaponsList[0];
      const fireInterval = 1 / (currentWpn.fireRate * (simOverclock ? 1.8 : 1.0));
      if ((sim.keys['MouseDown'] || sim.keys['Space']) && now - sim.lastFire > fireInterval * 1000) {
        sim.lastFire = now;
        soundSynth.playShoot(currentWpn.id, simOverclock);

        // Heat accumulation
        setSimHeat((prev) => Math.min(99, prev + (currentWpn.heatPerShot * 0.4)));

        const bSpeed = currentWpn.projectileSpeed * 0.8;
        sim.bullets.push({
          x: sim.playerPos.x + Math.cos(sim.aimAngle) * 16,
          y: sim.playerPos.y + Math.sin(sim.aimAngle) * 16,
          vx: Math.cos(sim.aimAngle) * bSpeed,
          vy: Math.sin(sim.aimAngle) * bSpeed,
          color: currentWpn.color,
          radius: currentWpn.projectileRadius,
          life: 1.5,
        });
      }

      // Heat dissipation
      setSimHeat((prev) => Math.max(0, prev - dt * 12));

      // Update Bullets
      for (let i = sim.bullets.length - 1; i >= 0; i--) {
        const b = sim.bullets[i];
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.life -= dt;

        // Check target collision
        for (const t of sim.targets) {
          const dist = Math.hypot(b.x - t.x, b.y - t.y);
          if (dist < b.radius + t.radius) {
            t.hp -= currentWpn.damage;
            t.hitFlash = 0.15;
            soundSynth.playHit();

            // Particles
            for (let p = 0; p < 4; p++) {
              sim.particles.push({
                x: b.x,
                y: b.y,
                vx: (Math.random() - 0.5) * 120,
                vy: (Math.random() - 0.5) * 120,
                color: b.color,
                life: 0.3,
                maxLife: 0.3,
              });
            }

            if (t.hp <= 0) {
              soundSynth.playExplosion(false);
              t.hp = t.maxHp;
            }

            b.life = 0;
            break;
          }
        }

        if (b.life <= 0 || b.x < 0 || b.x > canvas.width || b.y < 0 || b.y > canvas.height) {
          sim.bullets.splice(i, 1);
        }
      }

      // Update Targets Flash
      for (const t of sim.targets) {
        if (t.hitFlash > 0) t.hitFlash -= dt;
      }

      // Update Particles
      for (let i = sim.particles.length - 1; i >= 0; i--) {
        const p = sim.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        if (p.life <= 0) sim.particles.splice(i, 1);
      }

      // DRAWING
      ctx.fillStyle = '#05080c';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Grid
      ctx.strokeStyle = 'rgba(0, 255, 159, 0.08)';
      ctx.lineWidth = 1;
      const gridSize = 24;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw Targets
      for (const t of sim.targets) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(t.x, t.y, t.radius, 0, Math.PI * 2);
        ctx.fillStyle = t.hitFlash > 0 ? '#ffffff' : 'rgba(255, 62, 62, 0.2)';
        ctx.fill();
        ctx.strokeStyle = t.hitFlash > 0 ? '#ffffff' : '#ff3e3e';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Target HP bar
        const barW = 28;
        const hpPct = Math.max(0, t.hp / t.maxHp);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
        ctx.fillRect(t.x - barW / 2, t.y - t.radius - 8, barW, 4);
        ctx.fillStyle = '#ff3e3e';
        ctx.fillRect(t.x - barW / 2, t.y - t.radius - 8, barW * hpPct, 4);
        ctx.restore();
      }

      // Draw Particles
      for (const p of sim.particles) {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
      }
      ctx.globalAlpha = 1;

      // Draw Bullets
      for (const b of sim.bullets) {
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fillStyle = b.color;
        ctx.shadowColor = b.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Draw Player Ship
      ctx.save();
      ctx.translate(sim.playerPos.x, sim.playerPos.y);
      ctx.rotate(sim.aimAngle);

      // Overclock Aura
      if (simOverclock) {
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 62, 62, 0.25)';
        ctx.fill();
        ctx.strokeStyle = '#ff3e3e';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Player Triangle Body
      ctx.beginPath();
      ctx.moveTo(14, 0);
      ctx.lineTo(-10, -9);
      ctx.lineTo(-6, 0);
      ctx.lineTo(-10, 9);
      ctx.closePath();
      ctx.fillStyle = '#00ff9f';
      ctx.shadowColor = '#00ff9f';
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.restore();

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [currentTab, activeWeaponIdx, simOverclock, weaponsList]);

  if (!isOpen) return null;

  const handleFinishOrientation = (launchMission1: boolean = true) => {
    soundSynth.playUiClick();
    soundSynth.playRewardCollect();
    saveSystem.setOrientationCompleted(true);
    onClose();
    if (launchMission1) {
      onLaunchMission1();
    }
  };

  const handleSkip = () => {
    soundSynth.playUiClick();
    saveSystem.setOrientationCompleted(true);
    onClose();
    onLaunchMission1();
  };

  const triggerGlitchEffect = () => {
    soundSynth.playHacked();
    setGlitchActive(true);
    setTimeout(() => setGlitchActive(false), 700);
  };

  return (
    <div
      id="system-orientation-overlay"
      className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 font-mono select-none overflow-y-auto"
    >
      <div
        id="system-orientation-modal"
        className={`w-full max-w-4xl max-h-[92vh] bg-[#060a0f] border-2 border-[#00ff9f]/60 flex flex-col shadow-[0_0_60px_rgba(0,255,159,0.2)] relative overflow-hidden text-white ${
          glitchActive ? 'animate-pulse border-red-500 shadow-[0_0_60px_rgba(255,62,62,0.5)]' : ''
        }`}
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between border-b border-[#00ff9f]/30 px-6 py-4 bg-[#080d14]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#00ff9f]/10 border border-[#00ff9f]/30">
              <Cpu className="w-5 h-5 text-[#00ff9f]" />
            </div>
            <div>
              <div className="text-[10px] text-[#00ff9f]/80 uppercase tracking-widest flex items-center gap-2">
                <span>NEURAL RIG SIMULATION</span>
                <span>//</span>
                <span className="text-amber-400">ORIENTATION PROTOCOL</span>
              </div>
              <h2 className="text-lg sm:text-xl font-black tracking-wider text-white">
                OVERCLOCK COMBAT ORIENTATION
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="btn-orientation-skip"
              onClick={handleSkip}
              className="px-3.5 py-1.5 bg-black/60 hover:bg-[#00ff9f]/20 text-[#00ff9f] border border-[#00ff9f]/30 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <FastForward className="w-3.5 h-3.5" />
              SKIP ORIENTATION
            </button>
            <button
              onClick={() => {
                soundSynth.playUiClick();
                onClose();
              }}
              className="p-1.5 text-white/50 hover:text-[#00ff9f] border border-transparent hover:border-[#00ff9f]/30 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Step Navigation Tabs */}
        <div className="flex border-b border-[#00ff9f]/20 bg-black/40 overflow-x-auto text-xs font-bold">
          {[
            { id: 'WELCOME', label: '1. ZIX BRIEF' },
            { id: 'WEAPONS', label: '2. ARSENAL' },
            { id: 'SYSTEMS', label: '3. CORE SYSTEMS' },
            { id: 'ENEMIES', label: '4. HOSTILES' },
            { id: 'BOSS_TEASER', label: '5. CLASSIFIED' },
            { id: 'SIMULATION', label: '6. COMBAT RANGE' },
          ].map((tab) => {
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  soundSynth.playUiClick();
                  if (tab.id === 'BOSS_TEASER') triggerGlitchEffect();
                  setCurrentTab(tab.id as OrientationTab);
                }}
                className={`px-4 py-3 border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#00ff9f] text-[#00ff9f] bg-[#00ff9f]/10 shadow-[inset_0_-2px_0_#00ff9f]'
                    : 'border-transparent text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Tab Body */}
        <div className="flex-1 p-6 overflow-y-auto space-y-6">
          {/* TAB 1: WELCOME & ZIX INTRO */}
          {currentTab === 'WELCOME' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row items-center gap-6 p-5 bg-black/60 border border-[#00ff9f]/40">
                <div className="w-24 h-24 rounded-xs border-2 border-[#00ff9f] bg-[#091512] flex flex-col items-center justify-center relative overflow-hidden shrink-0 shadow-[0_0_20px_rgba(0,255,159,0.3)]">
                  <Cpu className="w-10 h-10 text-[#00ff9f] animate-pulse" />
                  <div className="text-[9px] font-black text-[#00ff9f] mt-1 tracking-widest">
                    ZIX // TACTICAL AI
                  </div>
                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent animate-scanline" />
                </div>

                <div className="space-y-2 text-sm text-slate-200">
                  <div className="text-xs text-[#00ff9f] font-bold tracking-widest uppercase flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#00ff9f] animate-ping" />
                    INCOMING TACTICAL FEED: ZIX
                  </div>
                  <p className="text-base font-bold text-white italic">
                    "Operator detected. Neural harmonics synchronized."
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    "Before we throw you into the facility corridors... you should probably know what you're carrying.
                    The VX-01 Combat Rig is an experimental hyper-lethal chassis with an unregulated reactor core."
                  </p>
                  <p className="text-xs text-amber-400 font-bold">
                    SYSTEM: INITIALIZING COMBAT ORIENTATION PROTOCOL
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="p-4 bg-black/40 border border-slate-800">
                  <div className="text-[#00ff9f] font-bold mb-1">01. ADVANCED ARSENAL</div>
                  <p className="text-slate-400">
                    8 distinct high-tech weapon platforms designed for multi-range demolition.
                  </p>
                </div>
                <div className="p-4 bg-black/40 border border-slate-800">
                  <div className="text-amber-400 font-bold mb-1">02. THERMAL RISK</div>
                  <p className="text-slate-400">
                    Pushing the core generates heat. Reach 100% and catastrophic meltdown occurs.
                  </p>
                </div>
                <div className="p-4 bg-black/40 border border-slate-800">
                  <div className="text-[#38bdf8] font-bold mb-1">03. SUPERCRITICAL SURGE</div>
                  <p className="text-slate-400">
                    Operate at 95–99% heat during Overclock to unleash maximum Supercritical devastation.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: WEAPONS SHOWCASE */}
          {currentTab === 'WEAPONS' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-[#00ff9f] tracking-wider uppercase">
                    WEAPONS MATRIX // WEAPON {activeWeaponIdx + 1} OF {weaponsList.length}
                  </h3>
                  <div className="text-xs text-slate-400">
                    Inspect technical specs, ballistic roles, and thermal characteristics.
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      soundSynth.playUiClick();
                      setActiveWeaponIdx((prev) => (prev > 0 ? prev - 1 : weaponsList.length - 1));
                    }}
                    className="px-3 py-1.5 bg-black/60 hover:bg-[#00ff9f]/20 border border-[#00ff9f]/30 text-xs font-bold cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      soundSynth.playUiClick();
                      setActiveWeaponIdx((prev) => (prev < weaponsList.length - 1 ? prev + 1 : 0));
                    }}
                    className="px-3 py-1.5 bg-black/60 hover:bg-[#00ff9f]/20 border border-[#00ff9f]/30 text-xs font-bold cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Weapon Display Card */}
              <div className="p-5 bg-black/60 border-2 border-[#00ff9f]/40 relative overflow-hidden">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4 pb-4 border-b border-slate-800">
                  <div>
                    <div className="text-xs font-bold tracking-widest text-[#00ff9f]">
                      {activeWeapon.code}
                    </div>
                    <h4 className="text-2xl font-black text-white">{activeWeapon.name}</h4>
                  </div>
                  <div
                    className="px-3 py-1 text-xs font-bold border"
                    style={{ borderColor: activeWeapon.color, color: activeWeapon.color }}
                  >
                    COLOR SIGNATURE: {activeWeapon.color}
                  </div>
                </div>

                <p className="text-sm text-slate-200 mb-6 italic leading-relaxed">
                  "{activeWeapon.description}"
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 bg-black/40 border border-slate-800">
                    <span className="text-[10px] text-slate-500 uppercase block">DAMAGE / ROUND</span>
                    <span className="text-lg font-black text-white">{activeWeapon.damage} DMG</span>
                  </div>
                  <div className="p-3 bg-black/40 border border-slate-800">
                    <span className="text-[10px] text-slate-500 uppercase block">FIRE RATE</span>
                    <span className="text-lg font-black text-[#00ff9f]">{activeWeapon.fireRate} rps</span>
                  </div>
                  <div className="p-3 bg-black/40 border border-slate-800">
                    <span className="text-[10px] text-slate-500 uppercase block">HEAT ACCUMULATION</span>
                    <span className="text-lg font-black text-[#ff3e3e]">+{activeWeapon.heatPerShot}%</span>
                  </div>
                  <div className="p-3 bg-black/40 border border-slate-800">
                    <span className="text-[10px] text-slate-500 uppercase block">EFFECTIVE RANGE</span>
                    <span className="text-lg font-black text-[#38bdf8]">{activeWeapon.range}m</span>
                  </div>
                </div>

                {/* Quick weapon picker pills */}
                <div className="mt-5 pt-4 border-t border-slate-800 flex flex-wrap gap-2">
                  {weaponsList.map((w, idx) => (
                    <button
                      key={w.id}
                      onClick={() => {
                        soundSynth.playUiClick();
                        setActiveWeaponIdx(idx);
                      }}
                      className={`px-2.5 py-1 text-[11px] font-bold border transition-colors cursor-pointer ${
                        activeWeaponIdx === idx
                          ? 'bg-[#00ff9f]/20 border-[#00ff9f] text-[#00ff9f]'
                          : 'bg-black/40 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {w.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CORE SYSTEMS */}
          {currentTab === 'SYSTEMS' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#00ff9f] tracking-wider uppercase">
                COCKPIT & REACTOR MECHANICS
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* 1. HEAT SYSTEM */}
                <div className="p-4 bg-black/60 border border-[#ff3e3e]/40 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-[#ff3e3e] font-bold text-xs uppercase mb-2">
                      <Flame className="w-4 h-4 text-[#ff3e3e]" />
                      HEAT & MELTDOWN
                    </div>
                    {/* Simulated Gauge */}
                    <div className="w-full bg-slate-900 h-4 border border-slate-700 mb-3 relative overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-red-500 w-3/4" />
                    </div>
                    <div className="text-xs space-y-1 text-slate-300 font-bold">
                      <p className="text-white">WEAPONS GENERATE HEAT.</p>
                      <p className="text-red-400">TOO MUCH HEAT → 100% MELTDOWN</p>
                      <p className="text-slate-400 font-normal mt-2">
                        Release the trigger or divert power to COOLING to dissipate accumulated thermal energy.
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2. OVERCLOCK */}
                <div className="p-4 bg-black/60 border border-amber-400/40 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase mb-2">
                      <Zap className="w-4 h-4 text-amber-400" />
                      OVERCLOCK [Q]
                    </div>
                    <div className="w-full bg-slate-900 h-4 border border-slate-700 mb-3 relative overflow-hidden">
                      <div className="h-full bg-amber-400 w-full animate-pulse" />
                    </div>
                    <div className="text-xs space-y-1 text-slate-300 font-bold">
                      <p className="text-white">PUSH PAST LIMITS.</p>
                      <p className="text-amber-300">+150% DMG // +100% FIRE RATE</p>
                      <p className="text-slate-400 font-normal mt-2">
                        Supercritical window at 95–99% heat triggers maximum damage cascades. High power, extreme risk.
                      </p>
                    </div>
                  </div>
                </div>

                {/* 3. POWER ROUTING */}
                <div className="p-4 bg-black/60 border border-[#38bdf8]/40 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-[#38bdf8] font-bold text-xs uppercase mb-2">
                      <Sliders className="w-4 h-4 text-[#38bdf8]" />
                      POWER ROUTING [R]
                    </div>
                    <div className="grid grid-cols-4 gap-1 h-4 mb-3 text-[9px] text-center font-bold">
                      <div className="bg-red-500/80 text-white leading-4">WPN</div>
                      <div className="bg-emerald-500/80 text-white leading-4">ENG</div>
                      <div className="bg-cyan-500/80 text-white leading-4">SHD</div>
                      <div className="bg-blue-500/80 text-white leading-4">COL</div>
                    </div>
                    <div className="text-xs space-y-1 text-slate-300 font-bold">
                      <p className="text-white">REACTOR POWER: 100%</p>
                      <p className="text-cyan-300">WEAPONS • ENGINE • SHIELD • COOLING</p>
                      <p className="text-slate-400 font-normal mt-2">
                        Adjust distribution sliders mid-combat to adapt to shield emergencies or high-speed evasion.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: ENEMY ECOSYSTEM */}
          {currentTab === 'ENEMIES' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-[#00ff9f] tracking-wider uppercase">
                    ENEMY THREAT DATABASE // {activeEnemy.name}
                  </h3>
                  <div className="text-xs text-slate-400">
                    Analyze behavioral algorithms and counter-tactics.
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      soundSynth.playUiClick();
                      setActiveEnemyIdx((prev) => (prev > 0 ? prev - 1 : enemiesList.length - 1));
                    }}
                    className="px-3 py-1.5 bg-black/60 hover:bg-[#00ff9f]/20 border border-[#00ff9f]/30 text-xs font-bold cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      soundSynth.playUiClick();
                      setActiveEnemyIdx((prev) => (prev < enemiesList.length - 1 ? prev + 1 : 0));
                    }}
                    className="px-3 py-1.5 bg-black/60 hover:bg-[#00ff9f]/20 border border-[#00ff9f]/30 text-xs font-bold cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-5 bg-black/60 border border-slate-700 relative">
                <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-3">
                  <div>
                    <div className="text-xs font-bold text-slate-500">{activeEnemy.code}</div>
                    <div className="text-xl font-black text-white">{activeEnemy.name}</div>
                  </div>
                  <span
                    className="px-2.5 py-1 text-xs font-bold border"
                    style={{ borderColor: activeEnemy.threatColor, color: activeEnemy.threatColor }}
                  >
                    THREAT: {activeEnemy.threat}
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block font-bold">BEHAVIORAL PROFILE</span>
                    <p className="text-sm text-slate-200 italic font-bold">"{activeEnemy.behavior}"</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#00ff9f] uppercase block font-bold">TACTICAL COUNTERMEASURES</span>
                    <p className="text-xs text-slate-300 leading-relaxed">{activeEnemy.tactics}</p>
                  </div>
                </div>

                {/* Quick enemy pills */}
                <div className="mt-5 pt-3 border-t border-slate-800 flex flex-wrap gap-2">
                  {enemiesList.map((e, idx) => (
                    <button
                      key={e.id}
                      onClick={() => {
                        soundSynth.playUiClick();
                        setActiveEnemyIdx(idx);
                      }}
                      className={`px-2.5 py-1 text-[11px] font-bold border transition-colors cursor-pointer ${
                        activeEnemyIdx === idx
                          ? 'bg-[#00ff9f]/20 border-[#00ff9f] text-[#00ff9f]'
                          : 'bg-black/40 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {e.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: BOSS TEASER */}
          {currentTab === 'BOSS_TEASER' && (
            <div className="p-6 bg-[#0c0507] border-2 border-red-500/60 text-center space-y-5 relative overflow-hidden">
              <div className="flex items-center justify-center gap-2 text-red-400 text-xs font-bold tracking-widest uppercase">
                <AlertTriangle className="w-4 h-4 text-red-400 animate-bounce" />
                SECURITY CLEARANCE: TOP SECRET // LEVEL 6
              </div>

              <div className="w-24 h-24 mx-auto border-2 border-red-500/60 bg-black/80 flex items-center justify-center relative">
                <Skull className="w-12 h-12 text-red-500 animate-pulse" />
                <div className="absolute inset-0 bg-red-500/10" />
              </div>

              <div>
                <div className="text-xs text-red-400/80 uppercase font-bold tracking-widest">
                  SECTOR 06 APEX ENCOUNTER
                </div>
                <h4 className="text-2xl sm:text-3xl font-black text-white tracking-wider">
                  FACILITY ADMINISTRATOR
                </h4>
                <div className="text-sm font-bold text-red-400 mt-1 tracking-widest">
                  STATUS: [ ████████████ CLASSIFIED ]
                </div>
              </div>

              <div className="max-w-md mx-auto p-3.5 bg-black/80 border border-red-500/30 text-xs text-slate-300 italic">
                ZIX: "Let's just say... you'll know when you meet it. Four combat phases, orbital lasers, and zero mercy."
              </div>

              <button
                onClick={triggerGlitchEffect}
                className="px-4 py-2 bg-red-500/20 hover:bg-red-500/40 text-red-400 border border-red-500/50 text-xs font-bold cursor-pointer transition-colors"
              >
                PROBE SUBSYSTEM ENCRYPTION [ GLITCH ]
              </button>
            </div>
          )}

          {/* TAB 6: SIMULATION RANGE */}
          {currentTab === 'SIMULATION' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-[#00ff9f] tracking-wider uppercase">
                    SIMULATION RANGE // LIVE FIRE TEST
                  </h3>
                  <div className="text-xs text-slate-400">
                    WASD to Move | Mouse to Aim | Left Click/Space to Fire | Q for Overclock | 1-4 Switch Weapons
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-400">
                    HEAT:{' '}
                    <span
                      className={`font-black ${
                        simHeat > 85 ? 'text-red-500 animate-pulse' : simHeat > 60 ? 'text-amber-400' : 'text-[#00ff9f]'
                      }`}
                    >
                      {Math.round(simHeat)}%
                    </span>
                  </span>
                  <span
                    className={`px-2 py-0.5 text-[10px] font-bold border ${
                      simOverclock ? 'bg-red-500/20 border-red-500 text-red-400 animate-pulse' : 'border-slate-700 text-slate-500'
                    }`}
                  >
                    OVERCLOCK: {simOverclock ? 'ENGAGED' : 'OFF'}
                  </span>
                </div>
              </div>

              {/* Canvas Viewport */}
              <div className="border-2 border-[#00ff9f]/40 bg-[#05080c] relative">
                <canvas
                  ref={simCanvasRef}
                  width={750}
                  height={300}
                  className="w-full h-[280px] block cursor-crosshair"
                />
              </div>

              {/* Controls Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 font-bold">WEAPONS:</span>
                  {weaponsList.slice(0, 4).map((w, idx) => (
                    <button
                      key={w.id}
                      onClick={() => {
                        soundSynth.playUiClick();
                        setActiveWeaponIdx(idx);
                      }}
                      className={`px-2 py-1 text-[10px] font-bold border cursor-pointer ${
                        activeWeaponIdx === idx
                          ? 'bg-[#00ff9f]/20 border-[#00ff9f] text-[#00ff9f]'
                          : 'bg-black/40 border-slate-800 text-slate-400'
                      }`}
                    >
                      [{idx + 1}] {w.name}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => {
                    setSimOverclock((prev) => !prev);
                    soundSynth.playOverclockStart();
                  }}
                  className="px-3 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/40 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5" />
                  TOGGLE OVERCLOCK [Q]
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Footer Navigation */}
        <div className="border-t border-[#00ff9f]/30 px-6 py-4 bg-[#080d14] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            {currentTab !== 'WELCOME' && (
              <button
                onClick={() => {
                  soundSynth.playUiClick();
                  const tabs: OrientationTab[] = ['WELCOME', 'WEAPONS', 'SYSTEMS', 'ENEMIES', 'BOSS_TEASER', 'SIMULATION'];
                  const curIdx = tabs.indexOf(currentTab);
                  if (curIdx > 0) setCurrentTab(tabs[curIdx - 1]);
                }}
                className="px-4 py-2.5 bg-black/60 hover:bg-white/10 text-slate-300 border border-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                PREVIOUS
              </button>
            )}

            {currentTab !== 'SIMULATION' && (
              <button
                onClick={() => {
                  soundSynth.playUiClick();
                  const tabs: OrientationTab[] = ['WELCOME', 'WEAPONS', 'SYSTEMS', 'ENEMIES', 'BOSS_TEASER', 'SIMULATION'];
                  const curIdx = tabs.indexOf(currentTab);
                  if (curIdx < tabs.length - 1) {
                    if (tabs[curIdx + 1] === 'BOSS_TEASER') triggerGlitchEffect();
                    setCurrentTab(tabs[curIdx + 1]);
                  }
                }}
                className="px-4 py-2.5 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/50 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                NEXT SECTION
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto sm:ml-auto">
            <button
              id="btn-orientation-deploy"
              onClick={() => handleFinishOrientation(true)}
              className="w-full sm:w-auto px-6 py-2.5 bg-[#00ff9f] hover:bg-[#00ff9f]/90 text-black text-xs font-black tracking-widest flex items-center justify-center gap-2 shadow-[0_0_20px_#00ff9f] cursor-pointer transition-all"
            >
              <Play className="w-4 h-4 fill-current" />
              BEGIN MISSION 01 [ DEPLOY ]
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
