# Action Copilot

Prototype UI for **next-best-action** workflows: ask a question in plain language, review segment context, ranked recommendations, rationale and impact, then drill into a sample account list or export short text artifacts.

This repo is **front-end only**. Data is **mocked in TypeScript**; there is no LLM API, server, or database.

---

## Preview

<p align="center">
  <img src="docs/screenshots/overview-next-actions.png" alt="Overview: Next actions tab with segment summary and insight cards" width="720" /><br/>
  <sub>Next actions tab · strategy cards and exports</sub>
</p>

<p align="center">
  <img src="docs/screenshots/accounts-tab.png" alt="Accounts tab with filters and sample rows" width="720" /><br/>
  <sub>Accounts tab · filters and sample rows</sub>
</p>

---

## Features

- Prompt box plus four **sample scenarios** (insurance retention, hospitality win-back, banking upsell, service recovery)
- **Next actions** tab: segment overview, insight, snapshot metrics, ranked actions, “why,” impact; **Campaign brief** / **CRM note** download as `.txt` in the browser
- **Accounts** tab: filters that only slice the sample grid
- Custom prompts mapped to the nearest scenario via a small keyword heuristic (`src/lib/matchScenario.ts`)

---

## Prerequisites

- [Node.js](https://nodejs.org/) 20.x or newer (LTS recommended)
- npm (ships with Node)

---

## Getting started

1. Clone the repo using the URL from GitHub’s green **Code** button (HTTPS or SSH, whichever you use).
2. From the project folder:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm run start
```

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |

---

## Tech stack

- [Next.js](https://nextjs.org/) (App Router)
- React + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) v4

---

## Project layout

```
src/
├── app/                  # Routes, layout, global styles
├── components/
│   └── action-copilot/   # Dashboard UI
├── data/
│   └── scenarios.ts      # Mock scenarios + synthetic rows
├── lib/
│   └── matchScenario.ts  # Prompt → scenario matching
└── types/                # Shared TypeScript types

docs/screenshots/         # README preview images
```

Mock content for demos lives in **`src/data/scenarios.ts`**.
