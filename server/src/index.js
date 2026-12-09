import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { connectDB } from './config/db.js';
import authRoutes from './routes/auth.js';
import serviceRoutes from './routes/services.js';
import quoteRoutes from './routes/quotes.js';

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET is not set. Copy .env.example to .env and fill it in.');
  process.exit(1);
}

const app = express();
app.set('trust proxy', 1); // correct client IPs behind Render/Railway/Nginx (for rate limiting)

const origins = (process.env.CORS_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
app.use(helmet());
app.use(
  cors({
    origin: (origin, cb) => (!origin || origins.length === 0 || origins.includes(origin) ? cb(null, true) : cb(new Error('Not allowed by CORS'))),
  })
);
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true, time: new Date().toISOString() }));
app.use('/api/auth', authRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/quotes', quoteRoutes);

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

const port = Number(process.env.PORT) || 5000;
connectDB(process.env.MONGODB_URI)
  .then(() => app.listen(port, () => console.log(`DevHusTech API listening on :${port}`)))
  .catch((e) => {
    console.error('Could not start:', e.message);
    process.exit(1);
  });
