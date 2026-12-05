# Genç Turizmciler — Next.js + Netlify + Supabase

The site has been migrated to a Next.js app with a Supabase-backed article editor at `/admin`. The editor supports admin sign-in, drafts/publishing, image uploads, article editing/deletion, and drag-and-drop ordering. Public pages show published articles.

## Required one-time setup

This repository change cannot create third-party accounts or configure secrets on your behalf. Create a free Supabase project and a Netlify site connected to this repository, then:

1. In Supabase, open **SQL Editor** and run `supabase/schema.sql`.
2. In **Authentication → Users**, invite the administrator's email. Copy that user's UUID and run `insert into public.admin_users (user_id) values ('AUTH_USER_UUID');` in SQL Editor. Do not enable public sign-ups.
3. In Supabase **Project Settings → API**, copy the Project URL and the publishable/anon key. These are public client values protected by the RLS policies in the SQL script; never place a `service_role` key in the browser or commit it.
4. In Netlify, set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` under **Site configuration → Environment variables**.
5. Deploy the branch `copilot/netlify-editor` from Netlify, or merge it into the production branch and let Netlify deploy. Netlify reads `netlify.toml` and builds the Next.js application.
6. Visit `/admin`, sign in with the invited administrator, and add your first article.

For local development, copy `.env.example` to `.env.local`, fill in the two public Supabase values, then run `npm install` and `npm run dev`. Use `npm run typecheck` to check TypeScript.

The existing GitHub Pages workflow still deploys the original static HTML from `main`. Netlify deployment is separate; switch the production domain/hosting to Netlify only after configuring and verifying the Netlify site. No Supabase credentials are included in this repository.
