# OVERCLOCK // Tactical Combat Roguelite

> *How far can you push the machine before it pushes back?*

**OVERCLOCK** is a high-octane browser combat roguelite built with React 19, TypeScript, Tailwind CSS, and HTML5 2D Canvas. Piloting the experimental **VX-01** combat machine in the autonomous proving grounds of NEXUS-9, operators must balance devastating firepower against runaway thermal buildup and imminent reactor meltdown.

---

## ⚡ Key Features

- **The Overclock Protocol (`Q`)**: Push reactor coolant governors beyond safe thresholds for +150% damage burst, doubled fire rate, and heightened mobility.
- **Supercritical Window (95%–99.9% Heat)**: Master the knife-edge threshold right before 100% meltdown to unleash maximum destruction without detonating.
- **Modular Weapon Matrix**: 4 distinct combat systems (Plasma Pulse Blaster, Piercing Railgun, Micro-Missile Swarm, EMP Disruptor) with socketed cyberware mods.
- **Real-Time 4-Channel Power Router (`1`–`4`)**: Dynamically allocate 100% reactor energy between Weapons, Engines, Shields, and Active Cooling.
- **Full Campaign & Endless Overdrive**: 6 challenging sectors culminating in a multi-phase mainframe showdown against **The Administrator**, plus an endless wave survival mode with procedural mutations.
- **Zero-Dependency Procedural Audio**: 100% procedural sound synthesis powered by Web Audio API oscillators and filters.
- **Deterministic Tactical AI (ZIX)**: Companion neural interface providing live combat commentary, telemetry analysis, and facility lore.

---

## 🕹️ Controls

| Action | Primary Key | Secondary / Alternative |
|---|---|---|
| **Move / Thrusters** | `W` `A` `S` `D` | Arrow Keys |
| **Aim & Fire** | `Mouse Aim` + `Left Click` | Touch Screen (Mobile) |
| **Emergency Dash** | `Spacebar` | Right Mouse Click |
| **Activate Overclock** | `Q` | On-Screen HUD Button |
| **Power Presets** | `1` (Weapons), `2` (Engines), `3` (Shields), `4` (Cooling) | `R` (Power Router Modal) |
| **Weapon Matrix & Mods** | `U` | Top System Nav |
| **Keybindings Guide** | `H` or `?` | Top System Nav |
| **Pause / Resume** | `Escape` or `P` | Pause Button |
| **Tactical Terminal** | `` ` `` (Backquote / Tilde) | Easter Egg Shell |

---

## 🚀 Quick Start (Run Locally)

**Prerequisites:** Node.js v20+ and npm v10+

1. **Clone the repository:**
   ```bash
   git clone https://github.com/AlgoAce-Shrao/Overclock.git
   cd Overclock
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start local development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000/` in your browser.

---

## 🛠️ Build & Typecheck

- **TypeScript Typecheck:**
  ```bash
  npx tsc --noEmit
  # or
  npm run lint
  ```

- **Production Build:**
  ```bash
  npm run build
  ```
  Generates production static assets into the `dist/` directory.

- **Local Preview:**
  ```bash
  npm run preview
  ```

---

## 🌐 Production Deployment (Vercel)

OVERCLOCK is configured for zero-config Vercel deployment with single-page application routing via `vercel.json`.

### Option 1: Deploy with Vercel CLI
```bash
npm install -g vercel
vercel --prod
```

### Option 2: Deploy via GitHub & Vercel Dashboard
1. Push repository to GitHub.
2. Import project into [Vercel](https://vercel.com).
3. Framework preset: **Vite** (Build command: `npm run build`, Output directory: `dist`).
4. Click **Deploy**.

For full deployment documentation, see [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).

---

## 🔒 Environment Variables

No external API keys or secrets are required for local play or standard production hosting.
Optional variables defined in `.env.example`:
- `GEMINI_API_KEY`: Optional key for experimental Google AI Studio integration.
- `APP_URL`: Optional root URL for canonical meta tags.

---

## 📖 Architecture & Lore Documentation

- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) — Production Operations & Hosting Manual
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — Software Architecture & Class Diagram
- [`docs/GAME_DESIGN.md`](docs/GAME_DESIGN.md) — Comprehensive Game Design Document
- [`docs/STORY.md`](docs/STORY.md) — Narrative Bible, Sector Lore & ZIX Dossier
- [`docs/CONTROLS.md`](docs/CONTROLS.md) — Tactical Keybinding Reference
- [`docs/FEATURE_PRESERVATION.md`](docs/FEATURE_PRESERVATION.md) — Core Mechanics & Integrity Guarantee
