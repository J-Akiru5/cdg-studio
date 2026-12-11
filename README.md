# CDG — Concept Studio Site

A high-fidelity concept prototype for **CDG — Architecture, Design & Print** (Iloilo, Philippines). Editorial, restrained, and built around motion rather than decoration.

The original single-file brief was a static hash-routed page. This version turns it into a production-shaped Next.js application with real routes, a shared layout, and a considered motion system.

## Stack

- **Next.js 16** (App Router) + **React 19**
- **Tailwind CSS 4** with a small custom design-token layer
- **GSAP + ScrollTrigger** for entrance, scroll, SVG drawing and modal choreography
- **Lenis** for smooth scrolling
- **next/font** — Instrument Serif (display), DM Sans (body), DM Mono (labels)
- TypeScript strict mode

## Run

```bash
pnpm install
pnpm dev
```

Open **http://localhost:3000**.

Production check:

```bash
pnpm typecheck
pnpm build
pnpm start
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero, capability overview, approach band with animated elevation drawing, selected work, inquiry CTA |
| `/services` | Accordion service list with cursor-following previews, process track, specification table |
| `/work` | Filterable study grid, accessible study modal, full-bleed image break |
| `/studio` | Studio profile, animated stats placeholders, principles, rotating seal, pull quote |
| `/contact` | Inquiry experience with validation and a non-sending confirmation state |

## Motion details

- Masked line reveals on hero and page intros
- Clip-path hero image reveal and scroll parallax
- Scroll-triggered section reveals, rules, process line and SVG elevation drawing
- Magnetic footer CTA, custom cursor with "view" state
- Hover-following service previews
- Filter + modal transitions with focus trapping, ESC close and scroll locking
- Full `prefers-reduced-motion` fallback

## Important: this is a prototype

- All company specifics — services, scope, contact details, hours, credentials, stats, project names, imagery and captions — are **placeholders** and require confirmation.
- The inquiry form **does not send or store anything**. It demonstrates validation and the confirmation state only.
- The site is marked `noindex` in metadata.
- Photography is sourced from Unsplash under the Unsplash License. Replace with approved client/project photography before launch.

## Structure

```
app/                  routes, layout, template, global styles
components/           header, footer, motion, interactive modules
lib/content.ts        all copy, services, studies, specs and stats
public/images/        local optimized photography
```

Copy and placeholders are centralised in `lib/content.ts` so the discovery-meeting revisions stay quick.

## Deployment

- GitHub: [J-Akiru5/cdg-studio](https://github.com/J-Akiru5/cdg-studio) (private)
- Vercel project: `cdg-studio` under `j-akiru5s-projects`
- Production branch: `main`; `develop` is also eligible
- All other branches are blocked from automatic deployment by `vercel.json`
- No environment variables or backend are required
