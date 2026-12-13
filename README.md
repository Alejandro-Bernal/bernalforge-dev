# Bernalforge · Cosmic Forge

A single-page site for **Bernalforge**, an independent studio building custom web, mobile and AI software.
It uses the "Cosmic Forge" look: the dark **Dying Star** theme by default, plus a light **Brushed Titanium** theme.
All art and copy are original.

## Stack

| Tool | Version |
| --- | --- |
| Next.js (App Router, Turbopack) | 16.5.1 |
| React | 19.3.1 |
| Tailwind CSS (`@tailwindcss/postcss`) | 4.3.5 |
| TypeScript (strict) | 5.9 |
| Fonts (`next/font/google`) | Space Grotesk (display), Inter (body), JetBrains Mono (code/HUD) |

Requires Node.js 20.9+ (developed on Node 24).

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck  # next typegen && tsc --noEmit
npm run build && npm start
```

## Site map

`/` is the whole site, with anchor navigation:

| Anchor | Section | Component |
| --- | --- | --- |
| `#top` | Hero: Forge Aperture rings, free-consult pill, CTAs | `src/components/sections/HeroSection.tsx` |
| `#forge` | What is the Forge? + Crucible Readout stack panel | `ForgeSection.tsx` |
| `#services` | Free 1-hour consultation + 4 packages | `ServicesSection.tsx` |
| `#built` | Built by the Forge: filterable showcase + live Forge Console | `BuiltSection.tsx`, `BuiltShowcase.tsx`, `DemoConsole.tsx` |
| `#contact` | Info column + 6-field contact form | `ContactSection.tsx`, `ContactForm.tsx` |

Other routes:
- `/demo` shows the Forge Console full screen.
- `/privacy` explains how contact submissions are handled.
- `/icon.svg` is the favicon and `/opengraph-image` is the 1200×630 social share card.
- `/services`, `/templates`, `/about` and `/contact` redirect (307) to `/#services`, `/#built`, `/#forge` and `/#contact` (see `next.config.ts`).

The "Book" and "Discuss this package" buttons scroll to `#contact` and pre-select the matching **Subject**. They do this with a window event (`SUBJECT_EVENT` in `src/lib/contact.ts`) through `src/components/SubjectLink.tsx`.

## Edit content and prices

Everything lives in typed modules under **`src/data/`**:

- `services.ts`: the free consultation card and the **packages** (title, summary, `startingAt` price, bullets, linked subject).
  Prices are drafts. Set `priceIsPlaceholder: false` once a price is final, and the `[Placeholder]` tag disappears.
- `templates.ts`: projects in "Built by the Forge" (category, status, stack, demo and source links).
- `site.ts`: brand, tagline, founder, location, GitHub, portfolio, **Cal.com link (`calUrl`, placeholder)** and section nav.
- `demo.ts`: Forge Console demo script and budget.
- Contact subjects: `subjectOptions` in `src/lib/contact.ts`.

## Theming (Tailwind v4 tokens)

All raw colors live in **`src/app/globals.css`**. Components only use semantic utilities.

| Token | Dying Star (dark, default) | Role |
| --- | --- | --- |
| `--bg` | `#07080D` | deep space obsidian |
| `--surface` / `--surface-muted` | `#10131C` / `#171B27` | forged gunmetal / elevated |
| `--accent` / `--accent-2` | `#F59E0B` / `#FB923C` | molten gold-amber / solar plasma |
| `--core` | `#FFFBEB` | white-hot core |
| `--signal` | `#38BDF8` | starlight cyan (code/telemetry labels) |
| `--text` / `--text-muted` | `#F8FAFC` / `#94A3B8` | text |
| `--border` / `--input-border` | `#252B3B` / `#64748B` | hairlines / form controls (≈3.9:1 on surface) |

- The light theme overrides the same tokens under `[data-theme="light"]`.
- `@theme inline` maps the tokens to utilities such as `bg-surface`, `text-signal` and `border-input-border`.
- Fonts map to `font-sans`, `font-display` and `font-mono`.
- First-time visitors get `data-theme="dark"`. The toggle saves the choice in `localStorage` (`bf-theme`), and an inline script (`src/lib/theme.ts`) applies it before first paint.
- **Effects** (all in `globals.css`):
  - `.forge-core` is the molten glow.
  - `.orbit-spin*` rotates the rings.
  - `.molten-card` gives cards a hover glow and a cursor spotlight, driven by `src/components/MoltenCard.tsx`.
  - `.text-molten` is the gradient headline text, and `.bg-stars` / `.bg-grid` are the backgrounds.
  - All animation stops under `prefers-reduced-motion`.

## Contact form (6 fields) & email setup (Resend)

| Field | Rule |
| --- | --- |
| Name | required, 2–100 chars |
| Email | required, valid format, ≤ 254 chars |
| Phone | required, 7–15 digits; digits, spaces, `()`, `.`, `-`, optional leading `+`; ≤ 20 chars |
| Company | optional, ≤ 120 chars |
| Subject | required: Free 1-Hour Virtual Consultation, Custom Web or Mobile App, AI Integration & Control Panel, Template License or Customization, Production Readiness Audit, General Inquiry |
| Note | required, 10–250 chars (`maxLength={250}`, live counter) |

- **Shared validation:** `src/lib/contact.ts` is used by both the form and `POST /api/contact` (`src/app/api/contact/route.ts`).
- **Spam defenses:**
  - A hidden `website` honeypot: if it is filled, the API returns a silent `200` and sends nothing.
  - A `startedAt` minimum fill time of 1.5s.
  - An in-memory limit of 5 requests per 15 minutes per IP, returning `429` with `Retry-After`. Each instance keeps its own count, so use Upstash Redis on multi-instance or serverless hosting.

**Preview mode (default):** if `RESEND_API_KEY` or `CONTACT_TO_EMAIL` is missing, the API validates the inquiry, logs a summary to the server console and returns `{ ok: true, mode: "preview" }`. The confirmation card notes that it ran in preview mode.

**Live delivery (about 2 minutes):**

1. Create a [Resend](https://resend.com) API key.
2. Copy `.env.example` to `.env.local` and set:
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL`
   - `CONTACT_FROM_EMAIL` (optional): the default `Bernalforge <onboarding@resend.dev>` only delivers to your own Resend account email. Verify `bernalforge.dev` in Resend to use e.g. `hello@bernalforge.dev`.
3. Restart or redeploy, and add the same variables in your host's settings.

Emails include every field in both the HTML and plain-text bodies. `reply_to` is set to the lead's address, so hitting Reply answers them directly.

## Deploying

Pages are statically prerendered, but `/api/contact` is a route handler, so the host must run Next.js server code:

- Vercel. The Hobby tier is for non-commercial use.
- A Node server or Docker (`npm run build && npm start`).
- Cloudflare, using the OpenNext adapter (`@opennextjs/cloudflare`).

Set `site.url` in `src/data/site.ts` to the production domain. It is used for metadata, the sitemap and the OG image.
