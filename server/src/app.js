// The Express app, shared by every way of running the server:
//  - src/index.js  → a normal long-running server (local, Hostinger, Render, VPS)
//  - api/index.js  → a serverless function (Vercel)
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { connectDB } from './config/db.js';
import { autoSeed } from './utils/autoSeed.js';
import authRoutes from './routes/auth.js';
import serviceRoutes from './routes/services.js';
import quoteRoutes from './routes/quotes.js';
import projectRoutes from './routes/projects.js';
import settingsRoutes from './routes/settings.js';

const app = express();
app.set('trust proxy', 1); // correct client IPs behind Vercel / Render / Nginx (rate limiting)

const origins = (process.env.CORS_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(
  cors({
    origin: (origin, cb) => (!origin || origins.length === 0 || origins.includes(origin) ? cb(null, true) : cb(new Error('Not allowed by CORS'))),
  })
);
app.use(express.json({ limit: '3mb' })); // project preview images are sent as data URLs

app.get('/', (_req, res) => res.json({ name: 'DevHusTech API', health: '/api/health' }));

// Connect to MongoDB once (reused between requests), and add starting data the first time.
let ready = null;
export function ensureReady() {
  if (!ready) {
    ready = (async () => {
      if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is not set');
      await connectDB(process.env.MONGODB_URI);
      await autoSeed();
    })().catch((e) => { ready = null; throw e; });
  }
  return ready;
}
app.use('/api', async (_req, res, next) => {
  try { await ensureReady(); next(); }
  catch (e) { console.error('Startup failed:', e.message); res.status(503).json({ error: 'Server is not configured correctly', detail: e.message }); }
});

app.get('/api/health', (_req, res) => res.json({ ok: true, time: new Date().toISOString() }));
app.use('/api/auth', authRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/quotes', quoteRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found' }));

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  if (err?.name === 'ValidationError') return res.status(422).json({ error: 'Invalid data', details: Object.fromEntries(Object.entries(err.errors).map(([k, v]) => [k, v.message])) });
  if (err?.code === 11000) return res.status(409).json({ error: 'That slug is already used by another service' });
  if (err?.message === 'Not allowed by CORS') return res.status(403).json({ error: 'Origin not allowed' });
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ error: status >= 500 ? 'Something went wrong' : err.message, details: err.details });
});

export default app;
