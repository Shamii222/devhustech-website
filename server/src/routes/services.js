import { Router } from 'express';
import mongoose from 'mongoose';
import Service from '../models/Service.js';
import { requireAdmin } from '../middleware/auth.js';
import { asyncHandler, bool, HttpError, num, str } from '../utils/http.js';

const router = Router();

const ICONS = ['page', 'pages', 'business', 'revamp', 'server', 'code', 'wrench', 'cart', 'rocket'];

// Only copy known fields from the request body.
function pick(body, existing) {
  const out = {};
  if (body.title !== undefined) out.title = str(body.title, 80);
  if (body.slug !== undefined) out.slug = str(body.slug, 80);
  if (body.category !== undefined) out.category = body.category === 'package' ? 'package' : 'service';
  if (body.summary !== undefined) out.summary = str(body.summary, 220);
  if (body.description !== undefined) out.description = str(body.description, 2000);
  if (body.features !== undefined) {
    const list = Array.isArray(body.features) ? body.features : String(body.features).split('\n');
    out.features = list.map((f) => str(f, 140)).filter(Boolean).slice(0, 20);
  }
  if (body.tag !== undefined) out.tag = str(body.tag, 40);
  if (body.badge !== undefined) out.badge = str(body.badge, 30);
  if (body.icon !== undefined) out.icon = ICONS.includes(body.icon) ? body.icon : 'page';
  if (body.currency !== undefined) out.currency = str(body.currency, 3).toUpperCase() || 'ZAR';
  if (body.highlighted !== undefined) out.highlighted = bool(body.highlighted);
  if (body.showOnHome !== undefined) out.showOnHome = bool(body.showOnHome, true);
  if (body.active !== undefined) out.active = bool(body.active, true);
  if (body.order !== undefined) out.order = Number(body.order) || 0;
  if (body.pricing !== undefined) {
    const prev = existing?.pricing || {};
    const price = (p = {}, old = {}) => ({
      enabled: bool(p.enabled, old.enabled ?? true),
      amount: p.amount !== undefined ? num(p.amount) : old.amount ?? null,
      from: bool(p.from, old.from ?? false),
      setup: p.setup !== undefined ? num(p.setup) : old.setup ?? null,
      note: p.note !== undefined ? str(p.note, 80) : old.note ?? '',
    });
    out.pricing = { monthly: price(body.pricing.monthly, prev.monthly), oneTime: price(body.pricing.oneTime, prev.oneTime) };
  }
  return out;
}

const validId = (id) => {
  if (!mongoose.isValidObjectId(id)) throw new HttpError(404, 'Service not found');
};

// ---------- public ----------

// GET /api/services  → active services for the website, in display order
router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const services = await Service.find({ active: true }).sort({ order: 1, createdAt: 1 });
    res.set('Cache-Control', 'no-store'); // edits from the admin dashboard show immediately
    res.json({ services });
  })
);

// ---------- admin ----------

// GET /api/services/all  → every service, including hidden ones
router.get(
  '/all',
  requireAdmin,
  asyncHandler(async (_req, res) => {
    res.json({ services: await Service.find().sort({ order: 1, createdAt: 1 }) });
  })
);

// POST /api/services
router.post(
  '/',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const data = pick(req.body);
    if (!data.title) throw new HttpError(400, 'Title is required');
    if (data.order === undefined) {
      const last = await Service.findOne().sort({ order: -1 });
      data.order = (last?.order ?? -1) + 1;
    }
    const service = await Service.create(data);
    res.status(201).json({ service });
  })
);

// PUT /api/services/reorder  { ids: [id, id, ...] } — must be before /:id
router.put(
  '/reorder',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const ids = Array.isArray(req.body.ids) ? req.body.ids.filter((id) => mongoose.isValidObjectId(id)) : [];
    await Service.bulkWrite(ids.map((id, i) => ({ updateOne: { filter: { _id: id }, update: { $set: { order: i } } } })));
    res.json({ services: await Service.find().sort({ order: 1, createdAt: 1 }) });
  })
);

// PUT /api/services/:id
router.put(
  '/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    validId(req.params.id);
    const service = await Service.findById(req.params.id);
    if (!service) throw new HttpError(404, 'Service not found');
    const data = pick(req.body, service.toObject());
    if (data.title === '') throw new HttpError(400, 'Title is required');
    service.set(data);
    await service.save();
    res.json({ service });
  })
);

// DELETE /api/services/:id
router.delete(
  '/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    validId(req.params.id);
    const deleted = await Service.findByIdAndDelete(req.params.id);
    if (!deleted) throw new HttpError(404, 'Service not found');
    res.json({ ok: true });
  })
);

export default router;
