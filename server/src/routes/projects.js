import { Router } from 'express';
import mongoose from 'mongoose';
import Project, { PROJECT_TYPES } from '../models/Project.js';
import { requireAdmin } from '../middleware/auth.js';
import { asyncHandler, bool, HttpError, str } from '../utils/http.js';

const router = Router();
const MAX_IMAGE = 2.5 * 1024 * 1024; // ~2.5 MB data URL

function pick(b) {
  const out = {};
  if (b.title !== undefined) out.title = str(b.title, 80);
  if (b.subtitle !== undefined) out.subtitle = str(b.subtitle, 80);
  if (b.type !== undefined) out.type = PROJECT_TYPES.includes(b.type) ? b.type : 'single';
  if (b.description !== undefined) out.description = str(b.description, 600);
  if (b.url !== undefined) {
    let u = str(b.url, 500);
    if (u && !/^https?:\/\//i.test(u)) u = `https://${u}`;
    out.url = u;
  }
  if (b.previewMode !== undefined) out.previewMode = ['image', 'auto', 'design'].includes(b.previewMode) ? b.previewMode : 'auto';
  if (b.showOnHome !== undefined) out.showOnHome = bool(b.showOnHome, true);
  if (b.active !== undefined) out.active = bool(b.active, true);
  if (b.order !== undefined) out.order = Number(b.order) || 0;
  if (b.image !== undefined) {
    if (b.image === '' || b.image === null) { out.image = ''; out.hasImage = false; }
    else {
      const img = String(b.image);
      if (!/^data:image\/(png|jpe?g|webp);base64,/.test(img)) throw new HttpError(400, 'Preview must be a PNG, JPG or WebP image');
      if (img.length > MAX_IMAGE) throw new HttpError(413, 'Preview image is too large (max ~2 MB)');
      out.image = img; out.hasImage = true;
    }
  }
  return out;
}
const validId = (id) => { if (!mongoose.isValidObjectId(id)) throw new HttpError(404, 'Project not found'); };

// ---------- public ----------
router.get('/', asyncHandler(async (_req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ projects: await Project.find({ active: true }).sort({ order: 1, createdAt: 1 }) });
}));

// Uploaded preview image (versioned URL from the client, so it can be cached for a long time)
router.get('/:id/image', asyncHandler(async (req, res) => {
  validId(req.params.id);
  const p = await Project.findById(req.params.id).select('+image');
  const m = p?.image && /^data:(image\/[a-z]+);base64,(.+)$/.exec(p.image);
  if (!m) throw new HttpError(404, 'No image');
  res.set('Content-Type', m[1]);
  res.set('Cache-Control', 'public, max-age=31536000, immutable');
  res.set('Cross-Origin-Resource-Policy', 'cross-origin');
  res.send(Buffer.from(m[2], 'base64'));
}));

// ---------- admin ----------
router.get('/all', requireAdmin, asyncHandler(async (_req, res) => {
  res.json({ projects: await Project.find().sort({ order: 1, createdAt: 1 }) });
}));

router.post('/', requireAdmin, asyncHandler(async (req, res) => {
  const data = pick(req.body);
  if (!data.title) throw new HttpError(400, 'Title is required');
  if (data.order === undefined) {
    const last = await Project.findOne().sort({ order: -1 });
    data.order = (last?.order ?? -1) + 1;
  }
  res.status(201).json({ project: await Project.create(data) });
}));

router.put('/reorder', requireAdmin, asyncHandler(async (req, res) => {
  const ids = Array.isArray(req.body.ids) ? req.body.ids.filter((id) => mongoose.isValidObjectId(id)) : [];
  await Project.bulkWrite(ids.map((id, i) => ({ updateOne: { filter: { _id: id }, update: { $set: { order: i } } } })));
  res.json({ projects: await Project.find().sort({ order: 1, createdAt: 1 }) });
}));

router.put('/:id', requireAdmin, asyncHandler(async (req, res) => {
  validId(req.params.id);
  const p = await Project.findById(req.params.id);
  if (!p) throw new HttpError(404, 'Project not found');
  const data = pick(req.body);
  if (data.title === '') throw new HttpError(400, 'Title is required');
  if (data.image !== undefined || data.hasImage !== undefined) data.mock = data.hasImage ? '' : p.mock;
  p.set(data);
  await p.save();
  res.json({ project: p });
}));

router.delete('/:id', requireAdmin, asyncHandler(async (req, res) => {
  validId(req.params.id);
  if (!(await Project.findByIdAndDelete(req.params.id))) throw new HttpError(404, 'Project not found');
  res.json({ ok: true });
}));

export default router;
