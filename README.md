# ApplyFlow — Internship & Job Application Tracker

ApplyFlow is a clean, responsive, local-first web application that helps college students organize internship and job applications, visualize their hiring pipeline, prepare for upcoming interviews, and track progress over time.

No backend, account signup, or external API key is required — all data is stored privately in browser `localStorage` and survives page refreshes.

---

## Screenshots

### Dashboard
Overview of total applications, stage counts, success rate, conversion snapshot, status distribution, monthly activity, recent applications, and upcoming interviews.

![ApplyFlow Dashboard](docs/screenshots/dashboard.png)

### Applications Management
Search, filter by status, job type, and date range, sort records, switch between Table and Card layouts, and update statuses inline.

![ApplyFlow Applications](docs/screenshots/applications.png)

### Kanban Pipeline
Visual 5-stage pipeline (`Applied`, `Shortlisted`, `Interview`, `Selected`, `Rejected`) supporting desktop drag-and-drop alongside an accessible stage selector on every card.

![ApplyFlow Kanban Pipeline](docs/screenshots/pipeline.png)

### Interviews & Analytics

| Interviews | Analytics |
| --- | --- |
| ![ApplyFlow Interviews](docs/screenshots/interviews.png) | ![ApplyFlow Analytics](docs/screenshots/analytics.png) |

---

## Features

- **Dynamic Dashboard**: Welcome header, summary stat cards (`Total Applications`, `Applied`, `Shortlisted`, `Interviews`, `Rejected`), overall success rate, pipeline conversion progress snapshot, status distribution donut chart, 6-month activity chart, recent applications list, and upcoming interviews feed. All metrics update dynamically from stored records.
- **Full CRUD Application Management**: Add, edit, and delete applications with confirmation dialogs and toast notifications. Toggle between a structured table view and responsive card grid.
- **Search, Filter & Sort**: Search across company name, role, and notes; filter by status, job type (`Internship`, `Full-time`, `Part-time`), and date range (`All time`, `Last 7 days`, `Last 30 days`, `Last 90 days`); sort by newest, oldest, or company name (`A–Z` / `Z–A`).
- **Validated Application Form**: Modal form with inline accessible validation (`aria-invalid`, `aria-describedby`), optional job posting URL validation, optional interview scheduling and prep notes, and character counters.
- **Kanban Pipeline**: Five columns (`Applied`, `Shortlisted`, `Interview`, `Selected`, `Rejected`) with HTML5 drag-and-drop on desktop, an accessible `<select>` stage switcher on every card, quick-add buttons per column, and tabbed single-column navigation on mobile.
- **Dedicated Interviews Page**: Separates upcoming and past interviews with relative countdown badges (`Today`, `Tomorrow`, `In X days`), date/time display, preparation notes, and a modal to schedule or edit interviews linked to existing applications.
- **Analytics**: Responsive Recharts visualizations including monthly application vs. interview activity, status distribution, cumulative conversion funnel, job type breakdown, and work mode breakdown.
- **Settings & Data Management**: Persistent Light/Dark theme toggle, one-click JSON backup export, removable sample data (loaded on first visit so the app can be explored immediately), and full data reset with explicit confirmation.
- **Accessible & Responsive UI**: Mobile drawer navigation, keyboard-friendly modals (`Escape` to close), subtle dark mode surfaces, zero horizontal page overflow on mobile, and clean empty states across every page.

---

## Tech Stack

- **Framework**: React 19 + Vite 6
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4
- **Routing**: React Router v7
- **Charts**: Recharts
- **Icons**: Lucide React
- **Persistence**: Browser `localStorage`

---

## Getting Started

### Prerequisites

- Node.js `18+`
- npm `9+`

### Installation & Run

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server |
| `npm run typecheck` | Runs TypeScript type-checking (`tsc --noEmit`) |
| `npm run build` | Type-checks and builds the production bundle into `dist/` |
| `npm run preview` | Serves the production build locally for preview |

---

## Folder Structure

```text
src/
├── components/        # Reusable UI building blocks
│   ├── ApplicationCard.tsx
│   ├── ApplicationForm.tsx
│   ├── ApplicationTable.tsx
│   ├── Charts.tsx
│   ├── CompanyAvatar.tsx
│   ├── ConfirmationDialog.tsx
│   ├── EmptyState.tsx
│   ├── KanbanColumn.tsx
│   ├── Modal.tsx
│   ├── Navbar.tsx
│   ├── Sidebar.tsx
│   ├── StatCard.tsx
│   ├── StatusBadge.tsx
│   └── Toast.tsx
├── data/
│   └── sampleData.ts  # Removable sample applications for first launch
├── hooks/
│   ├── useApplications.tsx
│   ├── useLocalStorage.ts
│   ├── useTheme.ts
│   └── useToast.tsx
├── layouts/
│   └── AppLayout.tsx  # Shared shell, modals, and delete confirmation state
├── pages/
│   ├── AnalyticsPage.tsx
│   ├── ApplicationsPage.tsx
│   ├── DashboardPage.tsx
│   ├── InterviewsPage.tsx
│   ├── PipelinePage.tsx
│   └── SettingsPage.tsx
├── types/
│   └── application.ts # Shared TypeScript types and constants
├── utils/
│   ├── analytics.ts   # Derived metrics, filtering, sorting, chart transforms
│   ├── cn.ts          # Class name helper
│   ├── date.ts        # Formatting and relative interview date helpers
│   └── validation.ts  # Application form validation rules
├── App.tsx
├── index.css
├── main.tsx
└── vite-env.d.ts
```

---

## AI Tools Used & How They Were Used

**ChatGPT** was used as an AI development assistant throughout the project to:

- Guide the step-by-step development of the website, from initial planning to final implementation.
- Brainstorm UI/UX design ideas, dashboard layouts, colour schemes, and visual styling.
- Help plan the application architecture and organize reusable React components.
- Assist with writing and refining TypeScript, React logic, and utility functions.
- Improve UI design, responsiveness, and overall user experience.
- Debug errors, understand implementation issues, and improve code quality.
- Review functionality, including CRUD operations, form validation, and LocalStorage persistence.

AI assistance was used for design inspiration, development guidance, and problem-solving. The implementation was reviewed and tested before submission.
---

## Known Limitations

- **Single-browser storage**: Because data lives in `localStorage`, records do not automatically sync across devices or different browsers. Clearing browser site data will erase saved entries unless exported to JSON first.
- **No authentication or multi-user support**: Designed as a personal, client-side productivity tool.
- **HTML5 Drag-and-Drop**: Native drag-and-drop works on desktop browsers; touch and keyboard users are supported via the accessible stage dropdown on every Kanban card.
- **Relative date display on sample data**: Sample records compute dates relative to the day they are first seeded into `localStorage`.

---

## Future Improvements

- **JSON Import**: Restore applications from an exported backup file directly in Settings.
- **Calendar View & `.ics` Export**: View upcoming interviews in a monthly calendar grid and download calendar invites.
- **Resume / Cover Letter Tracking**: Tag which resume version or portfolio link was submitted with each application.
- **Follow-up Reminders**: Highlight applications waiting in `Applied` or `Shortlisted` for more than 14 days.
- **Automated Unit & E2E Tests**: Add Vitest unit tests for `analytics.ts`/`validation.ts` and Playwright tests covering key user flows.
- **Optional Cloud Sync**: Add opt-in backend sync (e.g., Supabase or Firebase) while preserving offline-first behavior.
