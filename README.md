# Bernalforge

Front-facing company site for **Bernalforge**: Web, Mobile and AI templates plus custom software engineering.
v1 is a static marketing site with no database. Copy marked `[Placeholder]` or Lorem ipsum is a draft to be replaced.

## Stack

| Tool | Version |
| --- | --- |
| Next.js (App Router, Turbopack) | 16.5.1 |
| React | 19.3.1 |
| Tailwind CSS (`@tailwindcss/postcss`) | 4.3.5 |
| TypeScript (strict) | 5.9 |
| ESLint (`eslint-config-next`) | 10 / 16.5.1 |

Requires Node.js 20.9+ (developed on Node 24).

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint       # ESLint
npm run typecheck  # next typegen && tsc --noEmit
npm run build      # production build (all pages are statically prerendered)
npm start          # serve the production build
```

## Pages

| Route | What it is |
| --- | --- |
| `/` | Hero, services grid, featured templates, process, CTA |
| `/services` | Productized service cards (placeholder scope / timeline / price) + FAQ |
| `/templates` | Template catalog with All / AI / Web / Mobile filter |
| `/demo` | Interactive Forge Console preview (simulated chat, token budget meter, accent switcher). No API keys |
| `/about` | Company overview, founder section, tech stack |
| `/contact` | Inquiry form with client-side validation (simulated submit) + Cal.com link |

## Theming (Tailwind v4 tokens)

All colors live in **`src/app/globals.css`** and nowhere else. Components only use semantic utilities
(`bg-bg`, `bg-surface`, `bg-surface-muted`, `border-border`, `text-text`, `text-text-muted`, `bg-accent`, `text-accent-fg`, `rounded-md`, ...).

1. **Palette**: edit the CSS variables in `:root` (light) and `[data-theme="dark"]` (dark).
2. **Mapping**: `@theme inline` exposes them as Tailwind utilities (`--color-accent: var(--accent)` -> `bg-accent`).
3. **Radius / fonts**: `--radius-sm|md|lg|xl` and `--font-sans|mono` are also in `@theme inline`.
4. **Dark mode**: toggled via `data-theme="dark"` on `<html>`. The choice is saved in `localStorage` (`bf-theme`) and applied by an inline script (`src/lib/theme.ts`) before first paint, so there is no flash. `dark:` utilities also work.
5. **Accent presets**: `[data-accent="cyan|emerald|violet"]` blocks override the accent tokens for any subtree (used by the demo).

To use your own custom Tailwind styling, replace the variable values (or the whole file) and keep the token names.

## Editing content

Everything lives in typed modules under **`src/data/`**, so it is easy to swap for a DB or CMS later:

- `site.ts`: brand name, URL, GitHub / portfolio links, Cal.com link (`calUrl`, placeholder), nav links
- `services.ts`: services, scope bullets, timelines, starting prices (placeholders)
- `templates.ts`: template catalog, tiers, status, demo and GitHub links
- `process.ts`, `faq.ts`, `about.ts`, `contact.ts`, `demo.ts`

Layout pieces are in `src/components/` (`Navbar.tsx`, `Footer.tsx`, cards, `TemplatesBrowser.tsx`, `DemoConsole.tsx`, `ContactForm.tsx`).

## Contact Form & Email Setup (Resend)

The contact page (`/contact`) posts JSON to `POST /api/contact` (`src/app/api/contact/route.ts`).
Validation lives in `src/lib/contact.ts` and is shared by the form and the API.

Spam defenses: a hidden honeypot field (`website`; filled = silently accepted, nothing sent),
a minimum fill-time check (`startedAt`, rejects submissions under 1.5s), and an in-memory
sliding-window rate limit (5 requests / 15 min / IP, returns `429` + `Retry-After`).
The in-memory limiter is per instance; for multi-instance or serverless production, use a shared
store such as Upstash Redis.

**Preview mode (default, no setup):** if `RESEND_API_KEY` or `CONTACT_TO_EMAIL` is missing, the API
validates the inquiry, logs a short summary to the server console and returns
`{ ok: true, mode: "preview" }`. The confirmation card notes it ran in preview mode. No email is sent.

**Live email delivery (about 2 minutes):**
1. Create a free account at [resend.com](https://resend.com) and create an API key.
2. Copy `.env.example` to `.env.local` and set:
   - `RESEND_API_KEY`: your Resend API key
   - `CONTACT_TO_EMAIL`: the inbox that should receive inquiries
   - `CONTACT_FROM_EMAIL`: optional; defaults to `Bernalforge <onboarding@resend.dev>`, which only
     delivers to your own Resend account email. For real visitors, verify `bernalforge.dev` in Resend
     and use e.g. `Bernalforge <hello@bernalforge.dev>`.
3. Restart the server (`npm run dev`, or rebuild/redeploy). On a host, add the same variables in its
   environment settings. Emails set `reply_to` to the sender, so replying goes straight to the lead.

The API route needs a host that runs Next.js server code (Vercel, a Node server/Docker, or
Cloudflare via the OpenNext adapter). A purely static export cannot serve `/api/contact`.

## Deploying

Every page is statically prerendered by `next build`, but the contact form posts to the `/api/contact` route handler, so the host must run Next.js server code:

- **Vercel**: import the repo. Note the Hobby tier is for non-commercial use.
- **Cloudflare**: deploy Next.js through the OpenNext adapter (`@opennextjs/cloudflare`) on Workers / Pages, per Cloudflare's current Next.js guide.
- **Any Node host / Docker**: `npm run build && npm start`.

Set `site.url` in `src/data/site.ts` to the production domain (used for metadata, sitemap and robots).
Environment files (`.env*`) are git-ignored; none are required for v1.

## Not in v1 (on purpose)

No database, auth, payments or CMS. If a DB is needed later, MongoDB (NoSQL) is the fastest path; consider PostgreSQL if you need relational billing or reporting data.
