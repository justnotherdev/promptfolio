# Promptfolio

Personal portfolio for Sebastian Garcia ([@justnotherdev](https://github.com/justnotherdev)) — live at [justanotherdev.com](https://www.justanotherdev.com).

## Stack

- **Angular 21** — single-page app with two modes
- **Firebase Hosting** — deployed via GitHub Actions on push to `main`
- **SCSS** — custom design system (CSS variables, no framework)

## Modes

- `/me` — GUI portfolio: about, skills, experience timeline, projects carousel, certs, beyond engineering
- `/terminal` — fake Linux terminal with commands (`help`, `about`, `launch`)

## Dev

```bash
npm install
npm start          # serves on http://localhost:4200
npm run build      # production build to dist/browser/
```

## Deploy

Automatic on push to `main` via `.github/workflows/deploy.yml`. Requires `FIREBASE_SERVICE_ACCOUNT` secret in GitHub repo settings.

Manual deploy:
```bash
npm run build
npx firebase deploy --only hosting
```

## Project structure

```
src/
  app/
    features/
      website/          # GUI portfolio (WebsiteComponent + sub-components)
        components/
          carousel/     # Drag-follow card carousel (desktop + mobile)
          proj-card/    # Desktop project card
          proj-card-mobile/  # Mobile project card
          accordion/    # Skills accordion
          tab/          # Tab switcher
      terminal/         # Fake terminal (TerminalComponent)
  assets/images/        # All local images (certs, logos, project previews)
  index.html            # SEO meta, JSON-LD schema, OG/Twitter tags
  robots.txt
  sitemap.xml
```
