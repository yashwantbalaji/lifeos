# LifeOS — High-Performance Daily Routine & Life Operating System

LifeOS is an AI-powered daily routine and life operating system designed for professionals, athletes, creators, and leaders. It dynamically adapts daily routines based on user energy levels, high-leverage work focus, habit consistency, and daily reflections.

---

## 🚀 Key Features

- **Dynamic Daily Dashboard**: Interactive hour-by-hour schedule with real-time execution tracking.
- **AI Smart Adaptation**: Intelligent heuristic engine that identifies high-leverage focus tasks and suggests energy-aligned schedule swaps.
- **Mini Visual Streak Chart**: 7-day visual consistency trend tracking with interactive day-by-day tooltips.
- **Tactile Haptic Feedback**: Sensory vibration feedback on task completion for high mobile and desktop user engagement.
- **AI Coach & Nightly Review**: Gemini-powered recommendations, morning energy alignment, and evening reflection workflows.
- **Life Dashboard & Analytics**: High-level productivity metrics, weekly consistency scores, and milestone tracking.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite 6, Tailwind CSS v4, Motion (animations), Lucide React (icons), Canvas Confetti
- **Backend**: Express 4, Node.js, `@google/genai` (Gemini API Integration)
- **Build & Bundle**: `esbuild` (bundling `server.ts` to `dist/server.cjs`), TypeScript

---

## 📦 Environment Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd lifeos
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Add your **Gemini API Key**:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

---

## 🏃 Local Development

To launch the dev server (Express backend + Vite frontend on port `3000`):

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Production Build & Run

To build the application for production:

```bash
npm run build
```

This will:
- Compile the Vite frontend into `dist/`
- Bundle `server.ts` into `dist/server.cjs` via `esbuild`

To run the production server:

```bash
npm start
```

---

## 🚢 Deployment Options

### 1. Exporting & Publishing to GitHub / Vercel
- Use the **Settings / Export** menu in the top header of AI Studio to export or push directly to your connected **GitHub repository**.
- For Vercel deployment:
  - Connect your GitHub repository in Vercel.
  - Set Build Command: `npm run build`
  - Set Output Directory: `dist`
  - Add Environment Variable: `GEMINI_API_KEY`

### 2. Cloud Run / AI Studio One-Click Deployment
- Click **Deploy** in the top navigation bar of AI Studio to deploy directly to Google Cloud Run.
