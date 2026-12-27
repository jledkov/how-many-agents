# How Many Agents: instructions for coding agents

This is a PWA built on **LEDS**, Ivan Ledkov's design system (plain CSS, no build step). The full rules live in the design-system repository (`jledkov/ledkov-design`, folder `leds/pwa/`: `RULES.md`, `META-SEO.md`, `BRIEF.md`). The essentials are repeated here so you can work without that repository.

## Before you change anything

1. **Ask the owner for what only they can supply**, in one message: the **app icon** (1024 x 1024 PNG, no transparency, artwork inside the central 80 % circle) and the **OG image** (1200 x 630, PNG/JPG, at most 300 KB). **Never draw, generate or invent either of them.** Also ask for: production URL, a 120-160 character description, language, public or private, anything that must work offline, analytics (default: none).
2. Until they arrive, the generated placeholders stay; they are listed in `.leds-placeholders.json`. Say in your first **and** last message which items are still placeholders.

## Rules

- Files: `index.html`, `app.css` (this app's own layout only), `leds.css` (a copy of the design system, never edit by hand), `manifest.webmanifest`, `sw.js`, icons, `og-cover.png`, `robots.txt`, `sitemap.xml`, `vercel.json`.
- Style only with LEDS classes (`.ds-*`) and tokens (`var(--space-3)`, `var(--accent)`). No raw colours or pixel sizes in `app.css`. Missing something: add it to the design system, then sync `leds.css`.
- No third-party requests (CDN fonts, scripts, analytics). The font is the system font. Vercel Web Analytics is the approved exception: same-origin `/_vercel/insights/` only.
- Offline-first service worker. **Bump `CACHE` in `sw.js` whenever a cached file changes.** Add every new file the first screen needs to `ASSETS`.
- State in `localStorage`/IndexedDB under the `how-many-agents.` prefix, always in try/catch. Nothing leaves the device without the owner's approval.
- Every screen keeps 40px (`var(--space-5)`) of empty padding at the bottom so links do not sit on the edge.
- Meta: one `<h1>` and at least 40 words of real text in the static HTML; title at most 60 characters; description 120-160; absolute https canonical, `og:url` equal to it; OG image 1200 x 630; JSON-LD `WebApplication`. Details: META-SEO.md.
- Accessible: real buttons and links, ARIA state (`aria-checked`, `aria-selected`), 44 px touch targets, never block zoom.
- Install prompts only after the user has completed something once; iOS gets the "Share, then Add to Home Screen" hint.

## Before you finish

- Run the checker from the design-system repository: `npm run check:pwa -- <path to this project>` (add `--launch` before shipping). Fix every error; report any warning you keep.
- Bump the version in `CHANGELOG.md` and the About screen; update the README if behaviour changed.
