# Anthrolead Marketing Website

Angular 18 (standalone components, no NgModules) marketing site for
Anthrolead — home/landing page, login page, and pricing page, built from
the product brochure content and reference designs.

## Setup

```bash
npm install
npm start          # dev server at http://localhost:4200
```

Production build:

```bash
npm run build       # outputs to dist/anthrolead-website/browser
```

Deploy the contents of `dist/anthrolead-website/browser` to any static
host. **Important:** since this is a client-side-routed app (`/login`,
`/pricing`), your host must be configured to rewrite all unknown paths
back to `index.html` (a "SPA fallback"), otherwise direct links or page
refreshes on `/login` or `/pricing` will 404:
- Netlify: add a `_redirects` file with `/* /index.html 200`
- Vercel: rewrites in `vercel.json`
- Nginx: `try_files $uri $uri/ /index.html;`
- IIS: a URL Rewrite rule to the same effect

## Pages / routes

| Route      | Component          | Notes                                          |
|------------|---------------------|-------------------------------------------------|
| `/`        | `HomeComponent`      | Full landing page (hero, features, etc.)        |
| `/login`   | `LoginComponent`     | Calls the NestJS backend's `POST /auth/login`   |
| `/pricing` | `PricingComponent`   | Static pricing plans, no backend call yet       |

Routes are lazy-loaded (`loadComponent`) so each page only ships the JS
it needs.

## Structure

```
src/app/
├── app.component.ts          # just <router-outlet />
├── app.routes.ts              # route table (lazy-loaded pages)
├── app.config.ts              # providers: router, animations, HttpClient
├── core/
│   └── config.ts              # API_BASE_URL — point this at your backend
├── components/                 # shared building blocks used on the home page
│   ├── header/ hero/ overview/ features/ why-choose/ get-started/ footer/
└── pages/
    ├── home/                   # composes the components above
    ├── login/                  # split-screen login, calls the backend
    └── pricing/                 # pricing plans page
```

## Logo assets
The real Anthrolead logo (from `anthrolead-logo.jpeg`) had a checkerboard
matte baked into the JPEG instead of real transparency — it's been
cleaned up (background removed, exported as PNG with alpha) into three
variants under `public/assets/`:
- `logo-mark.png` — icon only, used in the header/footer/pricing page
- `logo-no-tagline.png` — icon + wordmark, stacked, no tagline
- `logo-full.png` — icon + wordmark + "Smart CRM. Easy Management." tagline

## Login page — wiring to the backend
`login.component.ts` already calls `POST {API_BASE_URL}/auth/login` via
`HttpClient` (see `src/app/core/config.ts` for the base URL — defaults to
`http://localhost:3000/api`, matching the NestJS backend built earlier).

A couple of things to finish before this is production-ready:
- The backend's `usp_Users_GetByUsername` proc looks up by **username**;
  this form collects **email**. It's passed straight through for now —
  either add a `usp_Users_GetByEmail` proc, or treat email as the
  username in your `Users` table. Your call.
- On successful login, `onSubmit()` currently does nothing with the
  returned `accessToken` — wire up a small auth service (signal +
  `localStorage`/`sessionStorage` depending on "Remember me") and
  redirect into the actual CRM app once that's built.
- "Login with Google" is UI-only — needs real OAuth wiring (Google
  Identity Services) when you're ready for it.

## Pricing page
Fully static — the plan cards, "What's Included" list, and example
pricing table are all hardcoded from the brochure/reference image.
"Book Free Demo" and "Contact Sales" currently link to `#demo` / `#contact`
placeholders — point these at your booking tool (Calendly, etc.) or a
contact form/route when ready.

## Design tokens
All colors, fonts, spacing live in `src/styles.css` under `:root`.
- Display font: **Space Grotesk** (headings only)
- Body font: **Inter**
- Data/label font: **JetBrains Mono** (stats, prices, eyebrows)
- Brand navy: `--ink` · Brand blue: `--accent`
- Pipeline stage colors: `--stage-new/contacted/followup/qualified/converted`
  — also reused as plan colors on the pricing page (green/blue/violet)

## Notes / things to swap before going live
- Phone numbers, email, and address in `get-started.component.html` were
  taken from the brochure — confirm they're still current.
- Fonts load from Google Fonts CDN via `index.html`. Self-host if needed.
- "Forgot Password?" on the login page and "Contact your administrator"
  are placeholder links — no destination page yet.

