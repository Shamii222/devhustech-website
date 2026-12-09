# DevHusTech — Admin dashboard

A separate, private web app for managing the DevHusTech website. It is **not** linked from the website and is meant to be
hosted on its own address (for example `admin.devhustech.com`). Built with **React 18 + Vite** and **Tailwind CSS 4**;
it talks to the DevHusTech API (`../server`) with a signed-in admin token.

## What you can do

**Services & pricing**
- Add, edit, delete, hide / show and reorder services (changes are live on the website right away)
- Title, URL slug, section (*Website packages* or *More services*), icon, small label, badge
- Short summary (cards), full description (Services page), “what’s included” list
- **Per month** and **One time** prices: switch each on/off, leave empty for “Custom quote”, show as “From …”, add a small note
- Currency (ZAR by default), show on home page, highlight card — with a live preview of the card

**Quote requests**
- Inbox of every “Get a Quote” submission, with search and status filters (new, contacted, won, closed)
- Full details (name, email, country, phone, company, service, billing, query), internal notes
- Reply by email, WhatsApp or call in one click; delete requests

**Account** — change your password. Light / dark theme. Works on phones, tablets and desktops.

## Requirements

- Node.js 18 or newer
- The API running, with an admin account (`npm run seed` or `npm run create-admin` in `../server`)

## Setup

```bash
cd admin
cp .env.example .env
npm install
npm run dev          # http://localhost:5174 — sign in with ADMIN_EMAIL / ADMIN_PASSWORD from the server .env
```

### Environment variables (`.env`)

| Variable         | Example                          | Meaning                                              |
|------------------|----------------------------------|------------------------------------------------------|
| `VITE_API_URL`   | `https://api.devhustech.com`     | Address of the API                                   |
| `VITE_SITE_URL`  | `https://devhustech.com`         | Used for the “View website” link                     |
| `VITE_MOCK`      | *(unset)*                        | `1` = demo mode with browser storage (previews only) |

## Build & deploy

```bash
npm run build        # output in dist/
```

Deploy as its **own** project on Vercel (root directory `admin`) or Netlify (base `admin`, publish `admin/dist`), on its
own subdomain. Add that subdomain to `CORS_ORIGINS` on the API. The page is marked `noindex`, uses hash routes
(`/#/services`) so no rewrite rules are needed, and every action requires a valid admin login.

## Admin accounts

From the `server` folder:

```bash
npm run create-admin -- name@devhustech.com "a-strong-password" "Full Name"   # creates or resets a password
```

## Project structure

```
admin/
├── index.html
├── public/logo-mark.png
└── src/
    ├── main.jsx, App.jsx      # auth gate + pages
    ├── styles.css             # Tailwind + brand tokens (dark & light)
    ├── lib/
    │   ├── api.js             # API client (JWT in localStorage)
    │   ├── app.jsx            # auth, hash routing, toasts
    │   ├── price.js           # price formatting (same rules as the website)
    │   ├── mock.js, demoStore.js   # demo mode only
    ├── components/            # Layout, ServiceEditor, ui (Modal, Switch, badges…)
    └── pages/                 # Login, Overview, Services, Quotes, Settings
```
