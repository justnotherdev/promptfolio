# Promptfolio — CLAUDE.md

## What this project is

Sebastian Garcia's personal portfolio at justanotherdev.com. Angular 21 SPA with two modes: a retro terminal (`/terminal`) and a GUI portfolio (`/me`). Synthwave/Tron dark aesthetic. Deployed to Firebase Hosting via GitHub Actions.

## Owner

Sebastian Garcia — Senior DevOps Engineer at SAP. Experienced, moves fast, no hand-holding needed.

## Key files

- `src/app/features/website/website.component.ts` — all portfolio content (slides, experience, certs, beyond engineering cards) lives here as inline data
- `src/app/features/website/website.component.html` — full portfolio template (sections: home, about, skills, experience, projects, certs, beyond, footer)
- `src/app/features/website/website.component.scss` — all styles (~15kb, one big file, CSS variables throughout)
- `src/app/features/website/components/carousel/` — drag-follow carousel, handles both desktop pointer events and mobile touch
- `src/app/features/website/components/proj-card/` — desktop project card
- `src/app/features/website/components/proj-card-mobile/` — mobile project card (flex column layout, proportional sections)
- `src/index.html` — SEO meta, Open Graph, Twitter Card, JSON-LD Person schema

## Design system

All design tokens are CSS variables in `src/styles.scss`. No utility framework. Key vars: `--color-bg`, `--color-surface`, `--color-accent`, `--color-text`, `--color-text-2`, `--color-border`, `--space-*`, `--text-*`, `--font-mono`.

## Mobile

Mobile breakpoints use `max-width: 767px`. Some rules need `!important` to override later `min-width: 568px` blocks in the same file. Touch carousel uses `touch-action: pan-y`.

## Deploy

Push to `main` → GitHub Actions builds (`npm run build -- --configuration production`) → deploys to Firebase Hosting (`promptfolio-8f3b5`). Firebase public dir is `dist/browser` (Angular 15+ outputs here, not `dist/`).

## Angular module

Both `ProjCardComponent` and `ProjCardMobileComponent` are declared in `src/app/app.module.ts` — add new components there.

## Style budget

`anyComponentStyle` budget is 20kb warning / 25kb error in `angular.json`. `website.component.scss` is currently ~15.7kb.

## What NOT to do

- Never push to remote without explicit confirmation from Sebastian
- Don't touch `.angular/cache` — build cache, not source
- Don't add comments explaining what code does — only add comments for non-obvious WHY
- Don't add abstractions or helpers that aren't needed by an explicit request
