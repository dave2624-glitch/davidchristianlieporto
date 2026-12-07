# David Christian Lie — Portfolio Website

Personal portfolio built with Next.js 15 (App Router), TypeScript, Tailwind CSS 3 and Lucide icons.
Typeface: Inter, self-hosted at build time through `next/font`.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Requires Node.js 20.9+.

## Scripts

| Command             | What it does                          |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Development server                    |
| `npm run build`     | Production build                      |
| `npm run start`     | Serve the production build            |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`)     |
| `npm run lint`      | `next lint` (see “Linting” below)     |

## Where things live

```
app/
  layout.tsx            Fonts, metadata, viewport
  page.tsx              Page composition + JSON-LD (Person schema)
  globals.css           Design tokens + all component styles
  icon.svg, apple-icon.png, opengraph-image.jpg, twitter-image.jpg
  robots.ts, sitemap.ts, not-found.tsx
components/
  site-header.tsx       Sticky header, mobile menu, active-section highlight
  scroll-effects.tsx    Scroll reveal (progressive enhancement)
  section.tsx           Shared section shell (rail, heading, tags, bullets)
  sections/             Hero, Metrics, About, Experience, Projects, Skills,
                        Highlights, Contact, Footer
lib/
  site.ts               Identity, contact details, CV path, photo
  content.ts            All portfolio copy (experience, projects, skills…)
  site-url.ts           Server-only helper for the production URL
public/
  images/profile.jpeg
  David-Christian-Lie-CV.pdf
```

## Editing content

* **Contact details, CV path, photo:** `lib/site.ts`.
* **Experience, projects, skills, figures:** `lib/content.ts`. Sections render from this file; no JSX edits needed.
* **Design tokens** (colors, type scale, spacing): the `:root` block at the top of `app/globals.css`.

### Before publishing

1. **LinkedIn:** set `linkedin` in `lib/site.ts` to the full profile URL. Until then the LinkedIn link is hidden rather than pointing to a placeholder.
2. **Production URL:** set the `NEXT_PUBLIC_SITE_URL` environment variable (for example `https://your-domain.com`). It is used for canonical links, Open Graph and the sitemap. On Vercel, the production domain is picked up automatically if the variable is not set.
3. **Dates and figures:** review `lib/content.ts`. Every figure on the site comes from the CV; keep both in sync when either changes.

### Adding event photos

Each project in `lib/content.ts` accepts an optional `image`:

```ts
image: { src: "/images/projects/ai-creative-lab.jpg", alt: "Describe the photo", width: 1600, height: 1067 }
```

Put the file in `public/images/projects/`. The photo then appears at the top of that project, optimized by `next/image`. Projects without an `image` simply render without one.

## Linting

`next lint` needs ESLint, which is not installed by default. To enable it:

```bash
npm install -D eslint eslint-config-next
echo '{ "extends": "next/core-web-vitals" }' > .eslintrc.json
```

## Deploy

Import the repository into Vercel and deploy with the default Next.js settings.
