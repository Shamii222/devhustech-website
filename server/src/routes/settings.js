import { Router } from 'express';
import Settings from '../models/Settings.js';
import { requireAdmin } from '../middleware/auth.js';
import { asyncHandler, bool, HttpError, str } from '../utils/http.js';

const router = Router();

async function current() {
  return (await Settings.findOne({ key: 'site' })) || Settings.create({ key: 'site' });
}

const date = (v, field) => {
  if (v === null || v === '') return null;
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) throw new HttpError(400, `${field} is not a valid date`);
  return d;
};

// What the public website may see (no preview key).
function publicView(s, preview) {
  const o = s.toJSON();
  delete o.launch.previewKey;
  return { ...o, preview: !!preview, serverTime: new Date().toISOString() };
}

// GET /api/settings?preview=KEY → launch / offer / decor settings for the website
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const s = await current();
    const preview = req.query.preview && req.query.preview === s.launch.previewKey;
    res.set('Cache-Control', 'no-store');
    res.json({ settings: publicView(s, preview) });
  })
);

// GET /api/settings/admin → everything, including the preview key
router.get(
  '/admin',
  requireAdmin,
  asyncHandler(async (_req, res) => {
    const s = await current();
    res.json({ settings: { ...s.toJSON(), serverTime: new Date().toISOString() } });
  })
);

// PUT /api/settings  { launch?, promo?, decor? } — only known fields are copied
router.put(
  '/',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const s = await current();
    const { launch, promo, decor } = req.body || {};
    if (launch) {
      if (launch.enabled !== undefined) s.launch.enabled = bool(launch.enabled);
      if (launch.at !== undefined) s.launch.at = date(launch.at, 'Launch time') || s.launch.at;
      if (launch.tz !== undefined) {
        const tz = str(launch.tz, 60);
        try { new Intl.DateTimeFormat('en-US', { timeZone: tz }); } catch { throw new HttpError(400, 'Unknown time zone'); }
        s.launch.tz = tz;
      }
      if (launch.title !== undefined) s.launch.title = str(launch.title, 80);
      if (launch.message !== undefined) s.launch.message = str(launch.message, 240);
      if (launch.newPreviewKey) s.launch.previewKey = Math.random().toString(36).slice(2, 12);
    }
    if (promo) {
      if (promo.active !== undefined) s.promo.active = bool(promo.active);
      if (promo.percent !== undefined) {
        const p = Math.round(Number(promo.percent));
        if (!Number.isFinite(p) || p < 0 || p > 90) throw new HttpError(400, 'Discount must be between 0 and 90%');
        s.promo.percent = p;
      }
      if (promo.applyTo !== undefined) s.promo.applyTo = promo.applyTo === 'selected' ? 'selected' : 'all';
      if (promo.serviceIds !== undefined) s.promo.serviceIds = (Array.isArray(promo.serviceIds) ? promo.serviceIds : []).map((x) => str(x, 40)).filter(Boolean).slice(0, 100);
      if (promo.popup !== undefined) s.promo.popup = bool(promo.popup);
      if (promo.title !== undefined) s.promo.title = str(promo.title, 80);
      if (promo.text !== undefined) s.promo.text = str(promo.text, 240);
      if (promo.cta !== undefined) s.promo.cta = str(promo.cta, 40);
      if (promo.endsAt !== undefined) s.promo.endsAt = date(promo.endsAt, 'Offer end');
    }
    if (decor) {
      if (decor.christmas !== undefined) s.decor.christmas = bool(decor.christmas);
      if (decor.snow !== undefined) s.decor.snow = bool(decor.snow, true);
      if (decor.lights !== undefined) s.decor.lights = bool(decor.lights, true);
      if (decor.banner !== undefined) s.decor.banner = str(decor.banner, 80);
    }
    s.markModified('launch'); s.markModified('promo'); s.markModified('decor');
    await s.save();
    res.json({ settings: { ...s.toJSON(), serverTime: new Date().toISOString() } });
  })
);

export default router;
