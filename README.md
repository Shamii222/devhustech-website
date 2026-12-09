# DevHusTech — MERN website + admin dashboard

Detailed guides: [`client/README.md`](client/README.md) · [`admin/README.md`](admin/README.md) · [`server/README.md`](server/README.md)

Three apps, each deployed on its own:

| Folder    | What it is                                                                 | Stack                                      | Typical host                  |
|-----------|----------------------------------------------------------------------------|--------------------------------------------|-------------------------------|
| `server/` | REST API: services, quote requests, admin login                            | Node, Express, MongoDB (Mongoose), JWT     | Render / Railway / any VPS    |
| `client/` | Public website (Home, About, Services, Contact, Get a Quote, 3D logo)      | React 18, Vite, Tailwind CSS 4, Three.js   | Vercel / Netlify              |
| `admin/`  | Separate admin dashboard (not linked from the website)                     | React 18, Vite, Tailwind CSS 4             | Vercel / Netlify (own domain) |

```
website (devhustech.com) ──GET /api/services──▶  API  ◀──JWT── admin (admin.devhustech.com)
                         ──POST /api/quotes──▶   │            add / edit / hide / reorder services,
                                                 ▼            per-month & one-time prices, quote inbox
                                              MongoDB
```

## 1. Run locally

Requirements: Node 18+, a MongoDB database (free MongoDB Atlas cluster or local `mongod`).

```bash
# API
cd server
cp .env.example .env        # fill in MONGODB_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm install
npm run seed                # adds the starting services + your admin account
npm run dev                 # http://localhost:5000/api/health

# Website
cd ../client
cp .env.example .env        # VITE_API_URL=http://localhost:5000
npm install
npm run dev                 # http://localhost:5173

# Admin dashboard
cd ../admin
cp .env.example .env        # VITE_API_URL=http://localhost:5000, VITE_SITE_URL=http://localhost:5173
npm install
npm run dev                 # http://localhost:5174  → sign in with ADMIN_EMAIL / ADMIN_PASSWORD
```

## 2. Deploy

1. **Database** — create a MongoDB Atlas cluster, add a database user, allow your API host's IPs, copy the connection string into `MONGODB_URI`.
2. **API (`server/`)** — on Render/Railway: root directory `server`, build `npm install`, start `npm start`. Set every variable from `.env.example`. Set `CORS_ORIGINS=https://devhustech.com,https://www.devhustech.com,https://admin.devhustech.com`. Run `npm run seed` once (Render shell / Railway run).
3. **Website (`client/`)** — on Vercel/Netlify: root `client`, build `npm run build`, output `dist`, env `VITE_API_URL=https://api.devhustech.com`. SPA rewrites are included (`vercel.json`, `public/_redirects`).
4. **Admin (`admin/`)** — a second Vercel/Netlify project: root `admin`, build `npm run build`, output `dist`, env `VITE_API_URL` and `VITE_SITE_URL`. Put it on its own subdomain, e.g. `admin.devhustech.com`. The page is `noindex` and every change needs a signed-in admin.

## 3. Managing services (admin dashboard)

*Services* → **Add service** or **Edit**:
- title, URL slug, “Website packages” or “More services” section, icon, small label, badge
- short summary (cards) and full description (Services page), “what’s included” list
- **Per month** and **One time** prices — each can be switched off, left empty (“Custom quote”), shown as “From …”, with a small note
- currency (ZAR by default), show/hide on website, show on home page, highlight
- reorder with the arrows; the switch hides a service without deleting it

Changes are live on the website immediately (the API sends a 60-second cache header).

*Quote requests* → every “Get a Quote” form submission: status (new / contacted / won / closed), internal notes, reply by email, WhatsApp or call, delete. Set the `SMTP_*` variables to also get each request by email at `info@devhustech.com`.

Admin accounts: `npm run create-admin -- name@devhustech.com "strong-password" "Name"` (also resets a password).

## 4. Where to change things

- Company email / phone / WhatsApp: `client/src/config/site.js`
- Starting services and placeholder prices: `server/src/data/services.seed.js` (after seeding, use the dashboard)
- Website copy (process, FAQ, projects, tech list): `client/src/data/content.js`
- Colours, fonts, light/dark tokens: `client/src/styles.css`
- 3D logo choreography: `client/src/components/Logo3D.jsx` (the logo is fitted into the empty `#slot-hero` / `#slot-statement` boxes on the home page, so it never sits under text)

## API reference

| Method | Path                     | Auth  | Purpose                                  |
|--------|--------------------------|-------|------------------------------------------|
| GET    | `/api/services`          | —     | Active services in display order         |
| POST   | `/api/quotes`            | —     | Submit quote form (rate-limited, honeypot) |
| POST   | `/api/auth/login`        | —     | `{ email, password }` → `{ token }`      |
| GET    | `/api/auth/me`           | admin | Current admin                            |
| PUT    | `/api/auth/password`     | admin | Change password                          |
| GET    | `/api/services/all`      | admin | All services incl. hidden                |
| POST   | `/api/services`          | admin | Create                                   |
| PUT    | `/api/services/reorder`  | admin | `{ ids: [...] }`                         |
| PUT    | `/api/services/:id`      | admin | Update                                   |
| DELETE | `/api/services/:id`      | admin | Delete                                   |
| GET    | `/api/quotes`            | admin | `?status=&q=&page=&limit=`               |
| PATCH  | `/api/quotes/:id`        | admin | `{ status?, notes? }`                    |
| DELETE | `/api/quotes/:id`        | admin | Delete                                   |
