import React from 'react';
import {
  User,
  X,
  Cpu,
  Flame,
  Zap,
  Shield,
  Skull,
  Award,
  Crosshair,
  Terminal,
  Activity,
  HelpCircle,
  RotateCcw,
  Edit3,
  CheckCircle2,
  Trophy,
  Sparkles,
  Play,
} from 'lucide-react';
import { operatorProfileSystem } from '../game/systems/OperatorProfileSystem';
import { saveSystem } from '../game/systems/SaveSystem';
import { soundSynth } from '../game/audio/SoundSynth';
import { AVATAR_OPTIONS } from './OperatorIdentityModal';

interface OperatorProfileModalProps {
  onClose: () => void;
  onReplayOrientation?: () => void;
  onEditIdentity?: () => void;
}

export const OperatorProfileModal: React.FC<OperatorProfileModalProps> = ({
  onClose,
  onReplayOrientation,
  onEditIdentity,
}) => {
  const profile = saveSystem.getPlayerProfile() || {
    id: 'OP-1042-01',
    codename: 'OPERATOR_01',
    displayName: 'Operator 01',
    avatar: 'AVATAR_TACTICAL',
    createdAt: Date.now(),
    lastActive: Date.now(),
    orientationCompleted: true,
    accountType: 'LOCAL_OPERATOR',
  };

  const stats = operatorProfileSystem.getStats();
  const archetypeInfo = operatorProfileSystem.determineArchetype();
  const aiAssessment = operatorProfileSystem.getAIAssessment();
  const rankInfo = operatorProfileSystem.getRank();
  const overclockMastery = operatorProfileSystem.getOverclockMastery();

  const saved = saveSystem.getState();
  const completedMissionsCount = (saved.completedMissions || []).length;
  const unlockedAchievementsCount = (saved.unlockedAchievements || []).length;
  const discoveredSecretsCount = (saved.discoveredSecrets || []).length;

  const currentAvatarDef =
    AVATAR_OPTIONS.find((a) => a.id === profile.avatar) || AVATAR_OPTIONS[0];
  const AvatarIcon = currentAvatarDef.icon;

  const handleClose = () => {
    soundSynth.playUiClick();
    onClose();
  };

  const formattedDate = new Date(profile.createdAt).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div
      id="operator-profile-modal-overlay"
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 font-mono select-none"
    >
      <div
        id="operator-profile-modal-card"
        className="w-full max-w-3xl max-h-[92vh] bg-[#070907]/95 border-2 border-[#00ff9f]/40 p-6 flex flex-col shadow-[0_0_50px_rgba(0,255,159,0.15)] relative overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#00ff9f]/30 pb-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#00ff9f]/10 border border-[#00ff9f]/40">
              <AvatarIcon className="w-6 h-6" style={{ color: currentAvatarDef.color }} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black text-white tracking-widest">
                  {profile.codename}
                </h2>
                <span className="text-[10px] bg-[#00ff9f]/20 text-[#00ff9f] border border-[#00ff9f]/40 px-2 py-0.5 font-bold">
                  STATUS: ACTIVE
                </span>
              </div>
              <div className="text-xs text-slate-400 flex items-center gap-3 mt-0.5">
                <span>ID: {profile.id}</span>
                <span>•</span>
                <span>PILOT: {profile.displayName}</span>
                <span>•</span>
                <span>REGISTERED: {formattedDate}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onEditIdentity && (
              <button
                id="btn-profile-edit-identity"
                onClick={() => {
                  soundSynth.playUiClick();
                  onEditIdentity();
                }}
                className="px-2.5 py-1.5 bg-black/60 hover:bg-[#00ff9f]/20 text-[#00ff9f] border border-[#00ff9f]/30 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
                title="Edit Codename & Insignia"
              >
                <Edit3 className="w-3.5 h-3.5" />
                EDIT
              </button>
            )}

            <button
              id="btn-close-profile"
              onClick={handleClose}
              className="p-1.5 text-white/60 hover:text-[#00ff9f] hover:bg-[#00ff9f]/10 transition-colors border border-transparent hover:border-[#00ff9f]/30 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto pr-2 space-y-5 custom-scrollbar">
          {/* Key Operator Credentials Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-black/60 border border-[#00ff9f]/30">
              <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">
                OPERATOR RANK
              </span>
              <div className="text-sm font-black text-cyan-300 truncate">
                {rankInfo.title}
              </div>
              <div className="text-[9px] text-[#00ff9f] mt-0.5 font-bold">
                CLEARANCE LVL {rankInfo.level}
              </div>
            </div>

            <div className="p-3 bg-black/60 border border-[#00ff9f]/30">
              <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">
                MISSIONS CLEARED
              </span>
              <div className="text-lg font-black text-white">
                {completedMissionsCount} / 6
              </div>
              <div className="text-[9px] text-slate-400 mt-0.5">
                {completedMissionsCount === 6 ? 'SECTORS SECURED' : 'SECTOR CAMPAIGN'}
              </div>
            </div>

            <div className="p-3 bg-black/60 border border-[#00ff9f]/30">
              <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">
                ENDLESS RECORD
              </span>
              <div className="text-lg font-black text-amber-400">
                {(saved.endlessHighScore || 0).toLocaleString()}
              </div>
              <div className="text-[9px] text-slate-400 mt-0.5">
                BEST WAVE: {saved.endlessBestWave || 1}
              </div>
            </div>

            <div className="p-3 bg-black/60 border border-[#00ff9f]/30">
              <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">
                OVERCLOCK MASTERY
              </span>
              <div className="text-lg font-black text-[#ff3e3e]">
                {overclockMastery}%
              </div>
              <div className="text-[9px] text-slate-400 mt-0.5">
                SUPERCRITICAL SYNC
              </div>
            </div>
          </div>

          {/* Archetype & Evaluation Banner */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-black/60 border border-[#00ff9f]/30 flex flex-col justify-between md:col-span-1">
              <div>
                <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest block mb-1">
                  TACTICAL ARCHETYPE
                </span>
                <div
                  className="text-lg font-black tracking-wider"
                  style={{ color: archetypeInfo.color }}
                >
                  {archetypeInfo.title}
                </div>
                <p className="text-xs text-white/70 mt-2 leading-relaxed">
                  {archetypeInfo.description}
                </p>
              </div>
            </div>

            <div className="p-4 bg-black/60 border border-[#00ff9f]/30 md:col-span-2 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <Cpu className="w-4 h-4 text-[#00ff9f]" />
                  <span className="text-[10px] font-bold text-[#00ff9f] uppercase tracking-widest">
                    AI OPERATOR PSYCHOLOGICAL ASSESSMENT
                  </span>
                </div>
                <p className="text-xs text-white/90 leading-relaxed italic">
                  "{aiAssessment}"
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-[#00ff9f]/20 flex items-center justify-between text-[10px] text-white/50">
                <span>NEURAL LINK: SYNCHRONIZED</span>
                <span>STATUS: OPERATIONAL</span>
              </div>
            </div>
          </div>

          {/* Lifetime Statistics Grid */}
          <div>
            <h3 className="text-xs font-bold text-[#00ff9f] uppercase tracking-widest mb-3 flex items-center gap-2">
              <Activity className="w-4 h-4" />
              LIFETIME COMBAT TELEMETRY
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-black/40 border border-white/10">
                <span className="text-[10px] text-white/50 uppercase block">TOTAL DEPLOYMENTS</span>
                <span className="text-lg font-black text-white">{stats.totalRuns}</span>
              </div>
              <div className="p-3 bg-black/40 border border-white/10">
                <span className="text-[10px] text-white/50 uppercase block">TARGETS ELIMINATED</span>
                <span className="text-lg font-black text-[#00ff9f]">{stats.totalKills}</span>
              </div>
              <div className="p-3 bg-black/40 border border-white/10">
                <span className="text-[10px] text-white/50 uppercase block">CORE MELTDOWNS</span>
                <span className="text-lg font-black text-[#ff3e3e]">{stats.totalMeltdowns}</span>
              </div>
              <div className="p-3 bg-black/40 border border-white/10">
                <span className="text-[10px] text-white/50 uppercase block">OVERCLOCK TIME</span>
                <span className="text-lg font-black text-[#ff9f00]">
                  {Math.round(stats.totalOverclockTimeSec)}s
                </span>
              </div>
              <div className="p-3 bg-black/40 border border-white/10">
                <span className="text-[10px] text-white/50 uppercase block">PEAK HEAT RECORDED</span>
                <span className="text-lg font-black text-[#ff3e3e]">
                  {Math.round(stats.highestHeatReached)}%
                </span>
              </div>
              <div className="p-3 bg-black/40 border border-white/10">
                <span className="text-[10px] text-white/50 uppercase block">MAX COMBO STREAK</span>
                <span className="text-lg font-black text-[#38bdf8]">{stats.bestCombo}x</span>
              </div>
              <div className="p-3 bg-black/40 border border-white/10">
                <span className="text-[10px] text-white/50 uppercase block">HIGHEST SCORE</span>
                <span className="text-lg font-black text-amber-400">
                  {stats.bestScore.toLocaleString()}
                </span>
              </div>
              <div className="p-3 bg-black/40 border border-white/10">
                <span className="text-[10px] text-white/50 uppercase block">FAVORITE WEAPON</span>
                <span className="text-sm font-bold text-white truncate">{stats.favoriteWeapon}</span>
              </div>
            </div>
          </div>

          {/* Secondary Parameters */}
          <div className="p-4 bg-black/50 border border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <span className="text-[10px] text-white/50 uppercase block">NEAR-MELTDOWN ESCAPES</span>
              <span className="text-base font-bold text-[#ff9f00]">{stats.nearMeltdownSurvivals} times</span>
            </div>
            <div>
              <span className="text-[10px] text-white/50 uppercase block">SUPERCRITICAL HARMONICS</span>
              <span className="text-base font-bold text-[#39ff14]">{stats.supercriticalTriggers} surges</span>
            </div>
            <div>
              <span className="text-[10px] text-white/50 uppercase block">ACHIEVEMENTS & SECRETS</span>
              <span className="text-base font-bold text-[#d946ef]">
                {unlockedAchievementsCount} Achv / {discoveredSecretsCount} Secrets
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 pt-4 border-t border-[#00ff9f]/20 flex flex-col sm:flex-row items-center justify-between gap-3">
          {onReplayOrientation && (
            <button
              id="btn-profile-replay-orientation"
              onClick={() => {
                soundSynth.playUiClick();
                onReplayOrientation();
              }}
              className="w-full sm:w-auto px-4 py-2.5 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              REPLAY SYSTEM ORIENTATION
            </button>
          )}

          <button
            id="btn-profile-return"
            onClick={handleClose}
            className="w-full sm:w-auto sm:ml-auto px-6 py-2.5 bg-[#00ff9f]/20 hover:bg-[#00ff9f]/30 text-[#00ff9f] font-bold text-xs border border-[#00ff9f]/40 cursor-pointer transition-colors"
          >
            CONFIRM & RETURN
          </button>
        </div>
      </div>
    </div>
  );
};
