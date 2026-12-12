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

## Contact form

`src/components/ContactForm.tsx` validates on the client and shows a simulated confirmation. Nothing is sent.
A `TODO` comment marks where to call a Next.js route handler (`src/app/api/contact/route.ts` with Resend) or Formspree.
Note: a route handler needs a host that runs Next.js server code (see Deploying).

## Deploying

The site is fully static today (`next build` prerenders every route), so any Next.js-capable host works:

- **Vercel**: import the repo. Note the Hobby tier is for non-commercial use.
- **Cloudflare**: deploy Next.js through the OpenNext adapter (`@opennextjs/cloudflare`) on Workers / Pages, per Cloudflare's current Next.js guide.
- **Any Node host / Docker**: `npm run build && npm start`.

Set `site.url` in `src/data/site.ts` to the production domain (used for metadata, sitemap and robots).
Environment files (`.env*`) are git-ignored; none are required for v1.

## Not in v1 (on purpose)

No database, auth, payments or CMS. If a DB is needed later, MongoDB (NoSQL) is the fastest path; consider PostgreSQL if you need relational billing or reporting data.
