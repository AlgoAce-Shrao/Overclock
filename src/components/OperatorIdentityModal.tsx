import React, { useState } from 'react';
import { User, Shield, Check, X, Terminal, Cpu, Zap, Crosshair, Sparkles, FastForward } from 'lucide-react';
import { soundSynth } from '../game/audio/SoundSynth';
import { saveSystem } from '../game/systems/SaveSystem';
import { PlayerProfile } from '../game/types';

interface OperatorIdentityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onIdentityConfirmed: (profile: PlayerProfile, isNewRegistration: boolean) => void;
  onStartDemoMode?: () => void;
  initialCodename?: string;
  isEditing?: boolean;
}

export const AVATAR_OPTIONS = [
  {
    id: 'AVATAR_TACTICAL',
    label: 'Tactical Recon',
    icon: Crosshair,
    color: '#00ff9f',
    desc: 'Standard high-threat combat visor'
  },
  {
    id: 'AVATAR_NEURAL',
    label: 'Neural Cortex',
    icon: Cpu,
    color: '#38bdf8',
    desc: 'Direct neural core sync'
  },
  {
    id: 'AVATAR_MECH',
    label: 'Heavy Mech',
    icon: Shield,
    color: '#fbbf24',
    desc: 'Reinforced ballistic chassis'
  },
  {
    id: 'AVATAR_CYBER',
    label: 'Overclock Core',
    icon: Zap,
    color: '#ff3e3e',
    desc: 'Supercritical reactor specialist'
  },
  {
    id: 'AVATAR_VANGUARD',
    label: 'Vanguard Ace',
    icon: Sparkles,
    color: '#d946ef',
    desc: 'Experimental cyber-infiltrator'
  },
];

export const OperatorIdentityModal: React.FC<OperatorIdentityModalProps> = ({
  isOpen,
  onClose,
  onIdentityConfirmed,
  onStartDemoMode,
  initialCodename = '',
  isEditing = false,
}) => {
  const existingProfile = saveSystem.getPlayerProfile();
  const [codename, setCodename] = useState<string>(
    initialCodename || (existingProfile ? existingProfile.codename : 'SHRAO_01')
  );
  const [displayName, setDisplayName] = useState<string>(
    existingProfile ? existingProfile.displayName : ''
  );
  const [selectedAvatar, setSelectedAvatar] = useState<string>(
    existingProfile ? existingProfile.avatar : 'AVATAR_TACTICAL'
  );
  const [errorMsg, setErrorMsg] = useState<string>('');

  if (!isOpen) return null;

  const handleCodenameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 14);
    setCodename(val);
    setErrorMsg('');
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = codename.trim();
    if (!clean || clean.length < 2) {
      setErrorMsg('CODENAME REQUIRES AT LEAST 2 CHARACTERS');
      soundSynth.playHacked();
      return;
    }

    soundSynth.playUiClick();
    soundSynth.playPowerRoute();

    const isNew = !existingProfile || !existingProfile.codename;
    let updatedProfile: PlayerProfile;

    if (existingProfile) {
      updatedProfile = saveSystem.updatePlayerProfile({
        codename: clean,
        displayName: displayName.trim() || clean,
        avatar: selectedAvatar,
      });
    } else {
      updatedProfile = saveSystem.registerOperator(
        clean,
        displayName.trim() || clean,
        selectedAvatar
      );
    }

    onIdentityConfirmed(updatedProfile, isNew);
  };

  return (
    <div
      id="operator-identity-modal-overlay"
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 font-mono select-none overflow-y-auto"
    >
      <div
        id="operator-identity-modal-card"
        className="w-full max-w-xl bg-[#060a0f] border-2 border-[#00ff9f]/60 p-6 sm:p-8 shadow-[0_0_50px_rgba(0,255,159,0.25)] relative text-white"
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-[#00ff9f]/30 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#00ff9f]/10 border border-[#00ff9f]/40">
              <Terminal className="w-5 h-5 text-[#00ff9f]" />
            </div>
            <div>
              <div className="text-[10px] text-[#00ff9f]/80 uppercase tracking-widest">
                FACILITY SECURITY PROTOCOL // IDENT_VERIFY
              </div>
              <h2 className="text-lg sm:text-xl font-black tracking-wider text-white">
                {isEditing ? 'UPDATE OPERATOR IDENTITY' : 'REGISTER OPERATOR IDENTITY'}
              </h2>
            </div>
          </div>
          {isEditing && (
            <button
              onClick={onClose}
              className="p-1.5 text-white/50 hover:text-[#00ff9f] border border-transparent hover:border-[#00ff9f]/30 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* System Prompt / Identity Message */}
        <div className="p-3.5 bg-black/60 border border-[#00ff9f]/30 mb-6 text-xs text-white/80 leading-relaxed">
          <div className="text-[10px] text-[#00ff9f] font-bold uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-[#00ff9f] animate-pulse" />
            SYSTEM: {isEditing ? 'OPERATOR PROFILE MODIFICATION' : 'IDENTITY UNREGISTERED'}
          </div>
          <p className="text-slate-300">
            {isEditing
              ? 'Modify your neural telemetry callsign and combat insignia.'
              : 'Choose your operator codename before neural link calibration. This identity will record your mission clearances, combat ratings, and Overclock telemetry.'}
          </p>
        </div>

        <form onSubmit={handleConfirm} className="space-y-5">
          {/* Codename Input */}
          <div>
            <label className="block text-xs font-bold text-[#00ff9f] uppercase tracking-wider mb-1.5">
              Operator Codename <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <input
                id="input-operator-codename"
                type="text"
                value={codename}
                onChange={handleCodenameChange}
                placeholder="e.g. SHRAO_01, ZIX-07, VIPER"
                maxLength={14}
                autoFocus
                className="w-full bg-black/80 border-2 border-[#00ff9f]/40 px-4 py-3 text-lg font-black text-[#00ff9f] tracking-widest focus:outline-none focus:border-[#00ff9f] focus:shadow-[0_0_15px_rgba(0,255,159,0.3)] placeholder-slate-600"
              />
              <div className="absolute right-3 top-3 text-[10px] font-bold text-slate-500">
                {codename.length} / 14
              </div>
            </div>
            {errorMsg && (
              <div className="text-[11px] text-red-400 font-bold mt-1.5 animate-pulse">
                ! {errorMsg}
              </div>
            )}
          </div>

          {/* Display Name Input (Optional) */}
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
              Display Name / Pilot Record <span className="text-slate-500 font-normal text-[10px]">(Optional)</span>
            </label>
            <input
              id="input-operator-displayname"
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value.slice(0, 24))}
              placeholder={codename ? `Pilot ${codename}` : 'e.g. Shraojit Das'}
              maxLength={24}
              className="w-full bg-black/60 border border-slate-700 px-3.5 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-400 placeholder-slate-600"
            />
          </div>

          {/* Avatar Icon Selection */}
          <div>
            <label className="block text-xs font-bold text-[#00ff9f] uppercase tracking-wider mb-2">
              Select Combat Insignia & Avatar
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {AVATAR_OPTIONS.map((opt) => {
                const IconComponent = opt.icon;
                const isSelected = selectedAvatar === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      soundSynth.playUiClick();
                      setSelectedAvatar(opt.id);
                    }}
                    className={`p-2.5 border flex flex-col items-center justify-center gap-1.5 text-center transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#00ff9f]/20 border-[#00ff9f] shadow-[0_0_15px_rgba(0,255,159,0.3)]'
                        : 'bg-black/50 border-slate-800 hover:border-slate-600 text-slate-400 hover:text-white'
                    }`}
                  >
                    <IconComponent className="w-5 h-5" style={{ color: opt.color }} />
                    <span className="text-[10px] font-bold truncate w-full">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-3 border-t border-[#00ff9f]/20 flex flex-col sm:flex-row items-center justify-between gap-3">
            {!isEditing && onStartDemoMode && (
              <button
                type="button"
                id="btn-identity-guest-demo"
                onClick={() => {
                  soundSynth.playUiClick();
                  onStartDemoMode();
                }}
                className="w-full sm:w-auto px-4 py-2.5 bg-amber-400/10 hover:bg-amber-400/20 text-amber-400 border border-amber-400/40 text-xs font-bold tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <FastForward className="w-3.5 h-3.5" />
                PLAY AS GUEST [ DEMO MODE ]
              </button>
            )}

            <button
              type="submit"
              id="btn-confirm-identity"
              className="w-full sm:w-auto sm:ml-auto px-6 py-3 bg-[#00ff9f] hover:bg-[#00ff9f]/90 text-black text-xs font-black tracking-widest flex items-center justify-center gap-2 shadow-[0_0_20px_#00ff9f] cursor-pointer transition-all"
            >
              <Check className="w-4 h-4 stroke-[3]" />
              {isEditing ? 'SAVE PROFILE CHANGES' : 'CONFIRM IDENTITY & ENTER'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
