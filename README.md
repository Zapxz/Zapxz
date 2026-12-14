# Neighborly

Local community + small-jobs marketplace connecting neighbors who need help with independent workers nearby.

This repo currently ships a **mock frontend** (no Supabase yet): Next.js App Router, TypeScript, Tailwind, and realistic demo data so every main flow is clickable.

## Stack

- Next.js App Router (React 19)
- TypeScript
- Tailwind CSS v4
- Zod (form validation)
- Lucide icons

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build + typecheck
npm run lint
```

## What’s included (mock)

- Home, Find Jobs (search/filters), Job detail + interest, Post a Job
- Community feed (likes, comments, composer)
- Messages inbox + chat threads
- Profile (own + public), Login / Signup forms
- Demo badges and toasts so mock behavior is obvious

## What’s next

Supabase auth, schema/RLS, realtime messaging, and storage — see the project architecture plan.
