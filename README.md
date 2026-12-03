# KetikKilat

A minimal, low-latency typing speed test platform focused on raw keyboard telemetry and hardware mechanical switch audio synthesis.

Live Deployment: [ketikkilat.naan.my.id](https://ketikkilat.naan.my.id)

---

## Overview

KetikKilat provides an uninterrupted typing benchmark environment. It calculates real-time typing speed and accuracy metrics per keystroke without reliance on external heavy audio assets, utilizing native browser audio synthesis to simulate mechanical switch tactile feedback.

---

## Core Features

- **Real-Time Telemetry Engine**: Computes Gross WPM, Net WPM, CPM, and instantaneous character accuracy.
- **Synthesized Audio Feedback**: Native Web Audio API implementation generating mechanical click acoustics dynamically at runtime without media file downloads.
- **Configurable Test Modes**: Timed intervals (15s, 30s, 60s) and variable text buffers.
- **Global Leaderboard**: Session score logging with client-server validation to mitigate tampered telemetry submissions.
- **Zero-Distraction Interface**: High-contrast, dark-mode default UI built for optimal readability and rapid key registration.

---

## Architecture & Tech Stack

- **Framework**: Next.js (App Router, TypeScript)
- **Styling**: Tailwind CSS
- **Audio Synthesis**: Web Audio API (OscillatorNode & GainNode profiling)
- **State Management & Telemetry**: React Hooks (`useReducer`, custom telemetry dispatcher)
- **Database / API**: Supabase / Serverless Route Handlers
- **Hosting**: Vercel

---

## Project Structure

```text
ketikkilat/
├── app/                    # Next.js App Router pages, layout, and API routes
│   ├── api/                # Leaderboard and real-time SSE presence endpoints
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/             # Interactive UI components
│   ├── KeyboardVisualizer.tsx
│   ├── LiveStats.tsx
│   ├── Navbar.tsx
│   ├── OnlineLeaderboardPanel.tsx
│   ├── PerformanceChart.tsx
│   ├── ResultsView.tsx
│   └── TypingArea.tsx
├── hooks/                  # Custom React hooks
├── lib/                    # Sound synthesis, storage, theme engine, word bank
├── public/                 # Static assets
├── types/                  # TypeScript telemetry & state definitions
├── next.config.ts
├── tsconfig.json
├── pnpm-lock.yaml
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js >= 18.17.0
- pnpm >= 10 (recommended: `corepack enable`)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/hananchaliq/ketikkilat.git
   cd ketikkilat
   ```

2. Install dependencies with pnpm:
   ```bash
   pnpm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```

4. Run the development server:
   ```bash
   pnpm dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Production Build

To generate an optimized production bundle:

```bash
pnpm build
pnpm start
```

---

## License

Distributed under the MIT License. See `LICENSE` for details.