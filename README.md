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

## Google sign-in setup
The OAuth flow is scaffolded with Supabase Auth. To activate it:

1. Create a Supabase project.
2. In Supabase Authentication → Providers, enable Google.
3. Create a Google OAuth client in Google Cloud Console.
4. Add the Supabase callback URL shown in the Google provider setup to Google's Authorized redirect URIs.
5. In Supabase URL Configuration, set the local site URL to `http://localhost:3000` and add your production URL when deployed.
6. Copy the Supabase project URL and publishable/anon key into a local `.env.local` file using the names in `.env.example`.
7. Add the same values to your hosting provider's environment settings for production.

The app's callback route is `/auth/callback`. Never commit OAuth client secrets or Supabase service-role keys.

## Planned next
1. Finish authentication session handling and protected routes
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