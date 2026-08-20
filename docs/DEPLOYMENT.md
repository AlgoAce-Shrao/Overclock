# OVERCLOCK — Production Deployment & Operations Guide

This document provides complete instructions for building, running locally, configuring environments, and deploying the **OVERCLOCK** tactical combat roguelite to production hosting platforms (e.g. Vercel, Netlify, Cloudflare Pages, or static web servers).

---

## 1. Prerequisites

- **Node.js**: `v20.x` or higher (tested on `v20.19.5`)
- **Package Manager**: `npm` `v10.x` or `v11.x` (tested on `11.17.0`)
- **Modern Web Browser**: Chrome, Edge, Firefox, or Safari supporting HTML5 Canvas (2D) and Web Audio API
- **Vercel Account** (optional, for cloud deployment)

---

## 2. Architecture & Tech Stack Summary

- **Framework**: React 19 + TypeScript (ES2022 / ESNext)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) + Lucide Icons (`lucide-react`)
- **Renderer**: High-Performance 60 FPS HTML5 2D Canvas with delta-time physical simulation
- **Audio Engine**: Zero-dependency procedural Web Audio API Synthesizer (`SoundSynth.ts`)
- **State & Persistence**: Client-side localStorage persistence (`SaveSystem.ts`) for pilot identity, campaign progress, weapon matrices, and achievements
- **Build Tool**: Vite 6

---

## 3. Installation & Local Development

### Step 1: Clone Repository
```bash
git clone https://github.com/AlgoAce-Shrao/Overclock.git
cd Overclock
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```
The application will launch on `http://localhost:3000/`.

---

## 4. Production Build & Validation

### Validate TypeScript Types:
```bash
npx tsc --noEmit
# or
npm run lint
```

### Compile Production Bundle:
```bash
npm run build
```
The compiled static assets are output to the `dist/` directory:
- `dist/index.html` — Entry HTML with production meta tags and SEO
- `dist/assets/index-[hash].css` — Tailored CSS bundle
- `dist/assets/index-[hash].js` — Optimized JavaScript/React bundle

### Preview Production Build Locally:
```bash
npm run preview
```

---

## 5. Environment Variables & Security Configuration

### Overview
OVERCLOCK is built as a self-contained, client-side web application. All simulation physics, audio synthesis, save data management, and tactical AI dialogue run deterministically on the client without requiring external API keys or cloud database connections.

### Reference `.env.example`
```env
# Optional: GEMINI_API_KEY for external experimental AI expansions (if configured in AI Studio)
GEMINI_API_KEY=""

# Optional: Base hosting URL for self-referential links, embeds, and social cards
APP_URL=""
```

### Security Directives:
- **Never commit `.env` or `.env.local` files**: `.gitignore` is configured to ignore `.env*` while preserving `.env.example`.
- **Zero Exposed Secrets**: No hardcoded API keys, OAuth client secrets, or private tokens exist in client bundles.

---

## 6. Authentication & Pilot Identity Model

1. **Client-Side Operator Identity**:
   - New pilots register a callsign (`CYBER-9`, `VAPOR-7`, etc.) and select an insignia icon via `OperatorIdentityModal.tsx`.
   - Returning pilots are recognized instantly from `localStorage` (`OVERCLOCK_CAMPAIGN_SAVE_V2`) without mandatory login screens.
2. **Instant Demo Mode**:
   - Judges and evaluators can immediately access the 5-step combat simulation via the `DEMO MODE [ JUDGE SHOWCASE ]` button with zero authentication friction.
3. **Optional External OAuth / SSO (If Implemented in Backend Proxy)**:
   - If an external OAuth proxy is deployed, set `AUTH_REDIRECT_URI` to `https://<your-domain>/auth/callback` in Google Cloud Console / OAuth provider settings.

---

## 7. Vercel Deployment Instructions

### Method A: Deploy via Vercel CLI (Recommended)
1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```
2. Log in and link repository:
   ```bash
   vercel login
   vercel link
   ```
3. Deploy to production:
   ```bash
   vercel --prod
   ```

### Method B: Deploy via Vercel Web Dashboard (Git Integration)
1. Push repository to GitHub: `https://github.com/AlgoAce-Shrao/Overclock.git`
2. Open the [Vercel Dashboard](https://vercel.com/dashboard) and click **"Add New Project"**.
3. Import the `Overclock` repository.
4. Configure the Build & Development Settings:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. Click **"Deploy"**.

### Vercel Routing Configuration (`vercel.json`)
The repository includes a root `vercel.json` file ensuring seamless Single Page Application (SPA) routing:
```json
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

---

## 8. Custom Domain & DNS Setup

1. In the Vercel Project Dashboard, navigate to **Settings** → **Domains**.
2. Add your custom domain (e.g. `overclock.gg` or `overclock.yourdomain.com`).
3. Set the DNS records provided by Vercel:
   - **A Record**: Point `@` to `76.76.21.21`
   - **CNAME Record**: Point `www` to `cname.vercel-dns.com`
4. Wait for SSL certificate generation (automatic on Vercel).

---

## 9. Troubleshooting & Operations

| Issue | Potential Cause | Resolution |
|---|---|---|
| **Audio does not play on load** | Modern browsers block audio autoplay before user interaction | AudioContext initializes automatically upon the player's first click or keystroke (`soundSynth.init()`). |
| **Vercel 404 on refresh** | Missing SPA rewrite rule | Ensure `vercel.json` exists with rewrite `source: "/(.*)"` to `destination: "/index.html"`. |
| **Canvas display blur on Retina / HiDPI screens** | Pixel density scaling mismatch | GameCanvas dynamically scales viewport dimensions against `window.devicePixelRatio`. |
| **Resetting save data / fresh pilot** | Save data corrupted in local storage | Open Hidden Terminal (`` ` ``) and type `purge` or clear `localStorage` via DevTools. |

---

## 10. Release Verification Checklist

- [x] TypeScript validation clean (`npx tsc --noEmit` exits 0)
- [x] Production bundle builds successfully (`npm run build`)
- [x] `dist/` directory generated with minified bundles
- [x] `vercel.json` SPA configuration present
- [x] Production title & OpenGraph metadata set in `index.html`
- [x] Zero hardcoded secrets or exposed API keys
- [x] No breaking changes to gameplay balance, weapons, enemy AI, or boss phases
