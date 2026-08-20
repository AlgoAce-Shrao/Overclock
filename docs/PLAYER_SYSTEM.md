# OVERCLOCK // OPERATOR IDENTITY & PLAYER PROFILE SYSTEM

## 1. Overview
The Operator Identity System provides lightweight, non-intrusive client-side persistence and player recognition for the OVERCLOCK combat simulation. It fulfills the core user design objective: **"THE GAME KNOWS WHO I AM."**

No remote database or account registration is required; the system leverages local storage synchronized seamlessly with `SaveSystem` and `OperatorProfileSystem`.

---

## 2. Data Schema (`PlayerProfile`)

The `PlayerProfile` interface is embedded directly inside `CampaignSaveState` (`src/game/types.ts`):

```typescript
export interface PlayerProfile {
  id: string;                      // Unique UUID or timestamp-derived string
  codename: string;                // Player-chosen handle (e.g. "VAPOR-9", "PHANTOM")
  registeredAt: number;            // Timestamp (ms)
  lastActiveAt: number;            // Timestamp of latest boot/session
  sessionCount: number;            // Total booted sessions
  avatarId: string;                // Selected insignia identifier
  orientationCompleted: boolean;   // Whether the first-time ZIX walkthrough was finished
  orientationCompletedAt?: number; // Timestamp of orientation completion
}
```

### Insignias
Operators can select from 6 high-contrast faction insignias:
- `APEX_CYBERNETICS` (Cyber Green)
- `THERMAL_VORTEX` (Thermal Orange)
- `NEURAL_GRID` (Neural Cyan)
- `VOID_PULSE` (Void Purple)
- `TITAN_CORE` (Titan Amber)
- `CHRONO_SHIFT` (Chrono Blue)

---

## 3. Clearance Ranks & Mastery Formulas

Clearance Rank and Overclock Mastery are dynamically computed in `OperatorProfileSystem.ts` using persistent combat telemetry and career stats:

### Clearance Ranks
1. **RECRUIT [TIER 0]**: Initial status
2. **CADET [TIER 1]**: 1+ Mission completed OR 1,000+ Credits
3. **SPECIALIST [TIER 2]**: 3+ Missions completed OR 100+ enemies eliminated
4. **VETERAN [TIER 3]**: 5+ Missions completed OR 300+ enemies eliminated
5. **ELITE OPERATOR [TIER 4]**: All 6 campaign missions completed OR 10+ Endless waves
6. **APEX CYBER-ACE [TIER 5]**: 6 missions completed with 'S' ratings OR 25+ Endless waves

### Overclock Mastery Levels
- **NOVICE (0-20% Mastery)**: < 30 seconds overclock time
- **ADEPT (21-50% Mastery)**: 30s - 120s overclock time
- **EXPERT (51-80% Mastery)**: 120s - 300s overclock time, 50+ kills during Overclock
- **MASTER (81-100% Mastery)**: 300s+ overclock time, Supercritical mastery

---

## 4. UI Components

- **`OperatorIdentityModal.tsx`**: Lightweight codename prompt with randomized callsign generator (`CYBER-9`, `VAPOR-7`, `PHANTOM-4`), insignia selector, and instant Demo Mode bypass.
- **`OperatorProfileModal.tsx`**: Comprehensive cockpit dossier displaying codename, clearance rank, overclock mastery percentage, career lifetime telemetry (missions cleared, high score, total kills, time in overclock), unlocked achievements, and orientation replay.
- **`BootScreen.tsx`**: Dual-state greeting:
  - *New Operators*: "NEW OPERATOR DETECTED // INITIALIZE REGISTRATION"
  - *Returning Operators*: "WELCOME BACK, OPERATOR [CODENAME]" + Quick Profile Dossier + Fast Launch.
