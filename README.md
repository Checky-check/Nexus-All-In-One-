# NEXUS — Personal Command Centre

A responsive productivity workspace for study and life.

## Stack
- Next.js App Router + React + TypeScript
- Custom CSS design system
- Sora display typography and Inter interface typography
- Lucide icons

## Run locally
1. Install Node.js 20.9 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` when configuring Supabase.
4. Run `npm run dev`.
5. Open http://localhost:3000.

## Current prototype
The first interface includes:
- Obsidian dark theme and warm ivory light theme
- Responsive sidebar and mobile navigation
- Overview dashboard and summary cards
- Interactive task completion and task creation
- Focus timer with start, pause and reset
- Calendar month navigation
- Quick note preview

The initial data is demonstration data stored in the browser session. It is not synced or backed up.

## Planned next
1. Supabase project and Google OAuth authentication
2. Persistent user data and row-level security
3. Full tasks, notes and calendar modules
4. Configurable widgets and dashboard layout
5. Focus history, world clock and focus tree
6. Academic planner, syllabus and analytics
7. Device notifications and installable PWA

## Security
Never commit real credentials, API keys, service-role keys, OAuth client secrets, or private user data. Use environment variables and deployment secret settings. The public Supabase anon/publishable key is designed for client use only when Row Level Security is correctly configured.

## Design note
The NEXUS identity uses original angular geometry and an engraved circular motif. It takes broad inspiration from classical architecture and Afrofuturist design language; it does not use Marvel movie assets or reproduce a proprietary film typeface.