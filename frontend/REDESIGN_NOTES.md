# Devsphere UI redesign: notes

## Design system
- `src/index.css`: single source of truth (colours, radius, shadows, motion). Token names unchanged, so every page inherits the new look.
- Font: Plus Jakarta Sans. Brand: indigo-violet. Canvas: soft lavender. Dark theme retained.

## New shared components (`src/components`)
- `ui/page-hero`, `stat-card`, `search-field`, `filter-pills`, `select-field`, `icon-tile`, `skeleton`, `callout-banner`
- `motion/Reveal` (Reveal, Stagger, StaggerItem), `illustrations/`
- `app/Logo`, `app/HeaderSearch` (extracted from AppHeader)
- Hooks: `lib/useApi` (GET + loading/error/reload), `lib/useCountUp`, `lib/useMyStats`

## Redesigned pages
Roadmaps, Leaderboard, Discussions, Mentorship, Explore Projects, plus the app shell (sidebar, header, page transitions).
All API calls and business logic are unchanged.

## Data
- Header streak now comes from `GET /me/dashboard` (was hardcoded 14); the fake notification dot was removed.
- Mentor filter options are derived from mentors returned by the API.
- Leaderboard "top X%" is computed from real rank / participants.
- Removed 67 unreferenced files, including all dummy data modules.

## Round 2
- `src/config/features.js`: switch Teams / Resources / Questions off in one place (user sidebar, admin sidebar, landing footer, header search, routes redirect).
- shadcn/ui (Radix) components in `src/components/ui`: dialog, alert-dialog, select, dropdown-menu, tabs, table, tooltip, switch, label, separator, textarea, sheet. `ui/modal.jsx` now wraps Dialog, so every modal gets focus-trap and animation.
- Public landing page rebuilt; dashboard rebuilt (no Teams); new StatCard; roadmap detail + discussion detail redesigned.
- Admin: new shell (sidebar/header/layout), AdminUI + ManagerPage on shadcn, Dashboard, Roadmaps, RoadmapBuilder and Settings redone; react-icons used throughout admin.
- AdminLayout distinguishes 401 (-> /login), 403 (-> /dashboard) and server-down (error screen with Retry).
