# Redwood Expenses

A simple cross-platform expense tracker for iOS, Android, and web.
Built with **Expo + React Native + TypeScript**, with **SQLite** for
local storage and a UI inspired by **Oracle Redwood** (warm neutrals,
signature redwood red, calm data-viz palette).

## Why this stack

- **Expo** — single codebase for iOS / Android / web, runs in Expo Go
  for instant device testing without Xcode or Android Studio.
- **expo-sqlite** — fully local, free, offline-first, real SQL for
  category/period reports. No backend, no accounts, no API keys.
- **react-native-svg** — hand-rolled donut and bar charts so the app
  has no heavy chart dependency and the visuals match the Redwood theme.
- **expo-router** — file-system routing with typed routes.

## Getting started

```bash
npm install
npm run start
```

Then scan the QR code with the **Expo Go** app on your phone, or press
`i` for iOS simulator, `a` for Android, `w` for web.

## Project layout

```
app/                       expo-router screens
├── _layout.tsx            root stack + safe area + theme
├── (tabs)/                bottom tab navigator
│   ├── _layout.tsx
│   ├── index.tsx          Dashboard (stats + charts)
│   ├── expenses.tsx       History list grouped by day
│   └── add.tsx            Quick-add form
└── expense/[id].tsx       Edit / delete (modal)

src/
├── theme/                 Redwood palette, typography, spacing
├── components/            Rw* design-system primitives + charts
├── db/                    expo-sqlite client + queries
├── hooks/                 useDashboard, useExpenses
└── utils/                 dates, currency
```

## Data model

```sql
CREATE TABLE expenses (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  amount     REAL    NOT NULL,
  category   TEXT    NOT NULL,
  note       TEXT,
  spent_at   TEXT    NOT NULL,
  created_at TEXT    NOT NULL DEFAULT (datetime('now'))
);
```

Indices on `spent_at` and `category` keep dashboard queries fast.

## Design language

Redwood-inspired components live under `src/components/Rw*.tsx`:

- `RwScreen`, `RwCard` — surfaces with warm canvas + soft shadow
- `RwText` — typography variants (display, h1/h2/h3, body, caption, overline, metric)
- `RwButton`, `RwInput`, `RwChip` — form primitives with focus + pressed states
- `RwStatCard` — KPI tile with accent bar + trend
- `RwDonutChart`, `RwBarChart`, `RwLegend` — analytics visuals

The palette is centralized in `src/theme/colors.ts`. Swap the brand
red for any accent and the whole app retheme follows.

## Roadmap (not built yet)

- CSV export via the system share sheet
- Budget targets per category
- Cloud sync (Supabase free tier) — optional, opt-in
- Recurring expenses
- Multi-currency
