# American Writers Hub — Website + CRM + Client Portal

One app with three parts:

| Part | URL | What it does |
|---|---|---|
| Public website | `/`, `/services`, `/portfolio`, `/process`, `/contact`, `/get-published` | Marketing site, contact form, "Get Published" wizard, live chat |
| CRM (staff) | `/crm` | Leads, projects, tasks, contracts, live chat inbox, team, users |
| Client portal | `/portal` | Clients see project progress, files, invoices, messages |

**Stack:** React 19 + TanStack Start (SSR), Tailwind 4, Supabase (database, auth, file storage, edge functions), hosted on Cloudflare Workers.

---

## 1. Run it on your computer

Requires Node.js 20+.

```bash
npm install
npm run dev          # http://localhost:8080 (or the port Vite prints)
```

For the website forms and live chat to work locally, create a file called `.dev.vars` (never commit it) with:

```
SUPABASE_URL=https://<project-id>.supabase.co
SUPABASE_PUBLISHABLE_KEY=<anon / publishable key>
SUPABASE_SERVICE_ROLE_KEY=<service role key — SECRET>
```

## 2. Keys and secrets

| Name | Where it goes | Secret? | Used for |
|---|---|---|---|
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` | `.env` (already in repo) | No, public by design | Browser connects to Supabase |
| `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` | Cloudflare Worker variables | No | Server-side rendering |
| `SUPABASE_SERVICE_ROLE_KEY` | Cloudflare Worker **secret** | **YES** | Website lead form + live chat write into the CRM |
| `WISE_API_TOKEN`, `WISE_PROFILE_ID`, `WISE_ENV` | Supabase → Edge Functions → Secrets | **YES** | Wise payments (`WISE_ENV=live` for real money; default is `sandbox`) |

Never put the service role key or the Wise token in `.env`, in code, or on GitHub.

## 3. Deploy (Cloudflare Workers)

**Option A: from your computer**

```bash
npx wrangler login
npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY
npm run deploy
```

Then in the Cloudflare dashboard → Workers → `american-writer` → Settings → Variables, add `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`, and attach your domain under Domains & Routes.

**Option B: auto-deploy from GitHub.** In Cloudflare → Workers & Pages → Create → Import a repository, pick this repo. Build command: `npm run build`. Deploy command: `npx wrangler deploy`. Add the same variables and secret. Every push to `main` then goes live automatically.

## 4. Supabase (database)

- Database schema is in `supabase/migrations/`. To set up a fresh project: `npx supabase link --project-ref <id>` then `npx supabase db push`.
- Edge functions in `supabase/functions/` (`admin-users`, `wise-api`): deploy with `npx supabase functions deploy admin-users` and `npx supabase functions deploy wise-api`.
- Storage bucket `project-files` (private) holds client uploads; it is created by the migrations.
- Staff roles: `admin`, `project_manager`, `salesperson`, `production`. Clients have role `client`. Admins manage users from `/crm/users`.

## 5. Useful commands

```bash
npm run dev        # local dev server
npm run build      # production build into .output/
npm run typecheck  # TypeScript check
npm run deploy     # build + deploy to Cloudflare
```
