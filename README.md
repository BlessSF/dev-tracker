# Dev Tracker

My personal tracker for the systems (projects) I'm building. Each system has tasks, and the app shows how close each system is to done, plus an overall progress bar across everything.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Supabase (database + login) · Vercel

## Features

- **Dashboard:** overall progress bar (all tasks combined; paused systems are left out) and a card with a progress bar for each system
- **Systems:** create with name, description and color; set status to Active, Paused or Done; delete
- **Tasks:** add, check off and delete; the progress % updates right away
- **History:** every completed task, grouped by day
- **Login:** only you can see your data (Supabase Auth + Row Level Security)

## Setup

### 1. Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Go to **SQL Editor → New query**, paste the contents of `supabase/schema.sql` and click **Run**.
3. Go to **Authentication → Users → Add user → Create new user**. Enter your email and a password, and tick **Auto Confirm User**.
4. Recommended, since the app is only for you: go to **Authentication → Sign In / Providers** and turn off **Allow new users to sign up**.
5. Go to **Project Settings → API Keys** and copy the **Project URL** and the **publishable key**.

### 2. Run locally

```bash
cp .env.example .env.local   # then fill in your Supabase URL and key
npm install
npm run dev
```

Open http://localhost:3000 and log in with the user you created.

### 3. Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel, click **Add New → Project** and import the repo.
3. Under **Environment Variables**, add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` and `APP_TIMEZONE`.
4. Click **Deploy**.

## Project structure

```
src/
  app/
    (app)/                 pages behind login (share the header)
      page.tsx             dashboard
      systems/new/         create a system
      systems/[id]/        one system + its tasks
      history/             completed tasks by day
    login/                 login page
  components/              progress bar, task item, forms, header
  lib/
    actions.ts             server actions (create, update, delete)
    data.ts                database reads
    progress.ts            % calculations
    supabase/server.ts     Supabase client
  proxy.ts                 refreshes the session, redirects to /login
supabase/schema.sql        database tables + security rules
```

## Turning on weighted progress later

Each task already has a `weight` column (default 1). To make big tasks count more, set `USE_WEIGHTS = true` in `src/lib/progress.ts` and add a weight picker to the add-task form.
