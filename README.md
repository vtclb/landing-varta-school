# LASERTAG School Landing

One-page advertising landing for laser tag graduation programs for 5-11 classes in Ivano-Frankivsk.

## Local Run

```bash
npm ci
npm run dev
npm run build
```

The production build is created in `dist/`.

## GitHub Pages

Repository:

```txt
https://github.com/vtclb/landing-varta-school
```

GitHub Pages:

```txt
https://vtclb.github.io/landing-varta-school/
```

For GitHub Pages builds, Vite uses:

```ts
base: "/landing-varta-school/"
```

This is enabled only when the build runs with:

```bash
GITHUB_PAGES=true npm run build
```

The workflow file is:

```txt
.github/workflows/deploy-pages.yml
```

## Content

Main editable content:

```txt
src/data/content.ts
```

Asset paths:

```txt
src/data/assets.ts
src/data/media.ts
```

Analytics placeholders:

```txt
src/lib/analytics.ts
```

## Booking

The `#booking` section uses `contacts.phoneHref` and displays the copyable number
from `contacts.phone`. Selected package, price and outgoing-game indication remain
visible. Other booking CTAs still link here.

There is no online submission or booking confirmation. The page does not read,
write or delete old `varta_school_leads` localStorage records. Phone clicks log
`cta_click` with `action: "phone_click"` in the development-only analytics
placeholder, not a lead or confirmed booking.

## Prices

Prices are centralized in `src/data/content.ts`.

```txt
Стандарт — 450 грн / учасник
Топ — 600 грн / учасник
Максимум — 750 грн / учасник
```

Before launching ads, re-check that 450 / 600 / 750 грн are still current.

## Contacts

Current visible phone:

```txt
050 188 20 03
tel:+380501882003
```

## Assets And Context

Real photos and optimized webp files live in:

```txt
public/assets/photos
public/assets/optimized
public/assets/generated
```

Important context:

- Video on the site may be used only as an example of the tournament/game format, not as proof of the main location.
- Photos from outbound games must not be used as “Наша територія” photos.
- Territory section should use only images that honestly show the location, game field, covers, play area, or rest zone.

Do not commit `dist`, `node_modules`, `test-results`, `reports`, `backstop_data`, or temporary Chrome folders.

## Checks

```bash
npm run build
npm run lint
npm run test:e2e
npm run test:a11y -- --project=desktop-chrome
npm run test:screenshots -- --project=desktop-chrome
```

To check the published GitHub Pages build (PowerShell):

```powershell
$env:PLAYWRIGHT_BASE_URL = 'https://vtclb.github.io/landing-varta-school/'
$env:PLAYWRIGHT_PRODUCTION = 'true'
npm run test:e2e -- --workers=2
```

Tests cover desktop/mobile booking links, every package, outgoing-game selection,
preservation of existing localStorage records, accessibility and screenshots.
Production mode does not expect development-only analytics console messages.

## Before Production Launch

- Prices: confirm 450 / 600 / 750 грн for `Стандарт`, `Топ`, and `Максимум`.
- Phone: verify `050 188 20 03`.
- Messengers: add real Telegram, Viber, WhatsApp, Instagram and/or Facebook links where needed.
- Booking: test the phone link and confirm the administrator answers this number; actual calls and bookings cannot be verified by browser tests.
- Analytics: wire `src/lib/analytics.ts` to GA4, Meta Pixel, and Google Ads conversions after IDs are available.
- Ads: add Google Ads conversions if Google Ads traffic will be used.
- Domain: connect the production domain or keep GitHub Pages only for test deployment.
- QA: run Lighthouse and browser checks against the deployed URL.
