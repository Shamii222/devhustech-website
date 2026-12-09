# DevHusTech — API (server)

REST API behind the DevHusTech website and admin dashboard. **Node.js, Express, MongoDB (Mongoose)**, JWT admin auth.

- Public: list active services, submit quote requests (rate-limited, spam honeypot, optional email copy)
- Admin (JWT): manage services & prices, read and update quote requests, change password

## Setup

```bash
cd server
cp .env.example .env     # fill in MONGODB_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD, CORS_ORIGINS
npm install
npm run seed             # adds the starting services (placeholder ZAR prices) + the admin account
npm run dev              # http://localhost:5000/api/health
```

| Script                  | What it does                                                   |
|-------------------------|----------------------------------------------------------------|
| `npm run dev`           | Start with auto-reload                                         |
| `npm start`             | Start (production)                                             |
| `npm run seed`          | Add starting services if none exist + create admin             |
| `npm run seed -- --reset` | Replace **all** services with the starting set               |
| `npm run create-admin -- email "password" "Name"` | Create an admin or reset a password  |

### Environment variables

| Variable          | Meaning                                                                  |
|-------------------|--------------------------------------------------------------------------|
| `PORT`            | Port (default 5000)                                                      |
| `MONGODB_URI`     | MongoDB / Atlas connection string                                        |
| `JWT_SECRET`      | Long random string for signing admin tokens                              |
| `JWT_EXPIRES_IN`  | Login lifetime (default `7d`)                                            |
| `CORS_ORIGINS`    | Comma-separated website + admin addresses allowed to call the API        |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` / `ADMIN_NAME` | First admin account (used by seed)         |
| `SMTP_*`, `MAIL_FROM`, `QUOTE_NOTIFY_TO` | Optional: email a copy of each quote request (to info@devhustech.com) |

## Deploy

Render / Railway: root directory `server`, build `npm install`, start `npm start`, add all variables, then run
`npm run seed` once from the service shell. MongoDB Atlas: allow the host’s outbound IPs in *Network Access*.

## Endpoints

See the table in the root `README.md`. Data models: `src/models/Service.js`, `src/models/Quote.js`, `src/models/Admin.js`.
