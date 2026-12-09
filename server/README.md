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

## Quote notifications

Every quote request is saved in MongoDB and shown in the admin dashboard. The server can also notify the company:

- **Email** to every address in `QUOTE_NOTIFY_TO` (comma-separated, default `info@devhustech.com`). Set `SMTP_USER` to
  the company Gmail address and `SMTP_PASS` to a Gmail App password (Google Account, Security, 2-Step Verification,
  App passwords). Other mail servers: also set `SMTP_HOST` / `SMTP_PORT`.
- **WhatsApp** to `WHATSAPP_NOTIFY_PHONE` (for example `+27792974487`) through CallMeBot: from that WhatsApp number send
  `I allow callmebot to send me messages` to the bot number shown on callmebot.com, then put the API key you receive
  in `CALLMEBOT_APIKEY`.

Leave a channel's variables empty to switch it off.

## First start

On every start the server checks the database: if there are no services yet it adds the starting set, and if the
admin from `ADMIN_EMAIL` / `ADMIN_PASSWORD` doesn't exist it creates it. Existing data is never changed, so
`npm run seed` is optional.

## Deploy

**Vercel (free, no card):** import the repo, set *Root Directory* to `server`, framework preset *Other*, add the
environment variables, deploy. `api/index.js` + `vercel.json` run the Express app as a serverless function.

**Hostinger (Business / Cloud plans):** Websites → Add website → Node.js web app → import the GitHub repo,
root `server`, start command `npm start`, add the environment variables.

Render / Railway: root directory `server`, build `npm install`, start `npm start`, add all variables, then run
`npm run seed` once from the service shell. MongoDB Atlas: allow the host’s outbound IPs in *Network Access*.

## Endpoints

See the table in the root `README.md`. Data models: `src/models/Service.js`, `src/models/Quote.js`, `src/models/Admin.js`.
