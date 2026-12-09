# DevHusTech — Website (client)

The public website for DevHusTech: Home (with the scroll-driven 3D logo), About, Services & pricing, Contact and Get a Quote.
Built with **React 18 + Vite**, **Tailwind CSS 4** and **Three.js**. Services, prices and quote requests come from the
DevHusTech API (`../server`), and are managed in the separate admin dashboard (`../admin`).

## Features

- Fixed liquid-glass navigation, light / dark theme (remembered per visitor, circular reveal animation)
- Exact DA logo with a running gradient; on Home it becomes a 3D object that moves with scroll.
  The logo is fitted into empty slots (`#slot-hero`, `#slot-statement`) so it never covers text — on phones it rides with its slot.
- Services page with a **Per month / One time** switch — every card shows the price for the chosen billing
- Get a Quote form: first & last name, email, company, country (default **South Africa**) with dialling code, phone,
  service, preferred billing and query — sent to the API and stored in MongoDB
- Contact: info@devhustech.com, +27 79 297 4487 (call / WhatsApp)
- Fully responsive; falls back to built-in services if the API can’t be reached

## Requirements

- Node.js 18 or newer
- The API running (see `../server/README.md`)

## Setup

```bash
cd client
cp .env.example .env
npm install
npm run dev          # http://localhost:5173
```

### Environment variables (`.env`)

| Variable        | Example                        | Meaning                                                                 |
|-----------------|--------------------------------|-------------------------------------------------------------------------|
| `VITE_API_URL`  | `https://api.devhustech.com`   | Address of the API. Empty = same domain (`/api`).                       |
| `VITE_ROUTER`   | `history`                      | `history` for clean URLs (`/about`), `hash` for `/#/about`.             |
| `VITE_MOCK`     | *(unset)*                      | `1` = demo mode without an API (used for previews only).                |

## Build & deploy

```bash
npm run build        # output in dist/
npm run preview      # serve the production build locally
```

**Vercel:** import the repo, set *Root Directory* to `client`, framework *Vite*, add `VITE_API_URL`. `vercel.json` already rewrites all routes to `index.html`.
**Netlify:** base directory `client`, build `npm run build`, publish `client/dist`. `public/_redirects` handles the routes.

Remember to add the website’s domain to `CORS_ORIGINS` on the API.

## Project structure

```
client/
├── index.html                 # page shell, fonts, theme bootstrap
├── public/                    # logo-mark.png, logo-shape.json (3D outline), _redirects
└── src/
    ├── main.jsx               # app entry
    ├── App.jsx                # routes, page titles, card tilt
    ├── styles.css             # Tailwind + brand tokens (dark & light), components
    ├── config/site.js         # company email, phone, WhatsApp, nav
    ├── data/                  # static copy (FAQ, process, projects…) + fallback services
    ├── lib/                   # router, API client, services context, prices, countries, theme
    ├── components/            # Nav, Footer, Logo, Logo3D, BillingToggle, ServiceCard, FitText…
    └── pages/                 # Home, About, Services, Contact, Quote, NotFound
```

## Common changes

| To change…                          | Edit                                           |
|-------------------------------------|------------------------------------------------|
| Services, descriptions, prices      | The **admin dashboard** (no code change)       |
| Email / phone / WhatsApp            | `src/config/site.js`                           |
| FAQ, process steps, showcase        | `src/data/content.js`                          |
| Colours and fonts                   | `@theme` and `html.light` in `src/styles.css`  |
| 3D logo poses / timing              | `FRAMES` in `src/components/Logo3D.jsx`        |
