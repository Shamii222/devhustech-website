import { Router } from 'express';
import mongoose from 'mongoose';
import rateLimit from 'express-rate-limit';
import Quote from '../models/Quote.js';
import Service from '../models/Service.js';
import { requireAdmin } from '../middleware/auth.js';
import { asyncHandler, HttpError, isEmail, str } from '../utils/http.js';
import { notifyNewQuote, sendQuoteThanks } from '../utils/mailer.js';
import { notifyWhatsApp } from '../utils/whatsapp.js';

const router = Router();

// At most 8 quote requests per IP every 15 minutes.
const submitLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: true, legacyHeaders: false });

// ---------- public ----------

// POST /api/quotes  — the website's "Get a Quote" form
router.post(
  '/',
  submitLimiter,
  asyncHandler(async (req, res) => {
    const b = req.body || {};
    // Honeypot: real visitors never fill this hidden field.
    if (str(b.website)) return res.status(201).json({ ok: true, reference: 'DHT-RECEIVED' });

    const firstName = str(b.firstName, 60);
    const lastName = str(b.lastName, 60);
    const data = {
      firstName,
      lastName,
      name: str(firstName || lastName ? `${firstName} ${lastName}` : b.name, 120),
      email: str(b.email, 160).toLowerCase(),
      country: str(b.country, 80),
      countryCode: str(b.countryCode, 2).toUpperCase(),
      dialCode: str(b.dialCode, 8),
      phone: str(b.phone, 40),
      company: str(b.company, 160),
      billing: ['monthly', 'one-time'].includes(b.billing) ? b.billing : 'not-sure',
      message: str(b.message, 5000),
      source: str(req.get('referer'), 200),
    };

    const errors = {};
    if (b.firstName !== undefined || b.lastName !== undefined) {
      if (!firstName) errors.firstName = 'Please enter your first name.';
      if (!lastName) errors.lastName = 'Please enter your last name.';
    } else if (data.name.length < 2) errors.name = 'Please enter your name.';
    if (!isEmail(data.email)) errors.email = 'Please enter a valid email.';
    if (!data.country) errors.country = 'Please choose your country.';
    if (data.phone.replace(/\D/g, '').length < 6) errors.phone = 'Please enter a phone number.';
    if (data.message.length < 10) errors.message = 'Please tell us a little more about what you need.';
    if (Object.keys(errors).length) throw new HttpError(422, 'Please check the highlighted fields', errors);

    if (b.serviceId && mongoose.isValidObjectId(b.serviceId)) {
      const s = await Service.findById(b.serviceId);
      if (s) { data.serviceId = s._id; data.service = s.title; }
    } else if (b.service) {
      data.service = str(b.service, 120);
    }

    const quote = await Quote.create(data);

    // Tell the company (email to devhustech@gmail.com + WhatsApp) and thank the visitor (email from info@devhustech.com). Awaited (max ~8s) so it also completes on serverless hosts.
    const billing = { monthly: 'Per month', 'one-time': 'One time', 'not-sure': 'Not sure yet' }[quote.billing];
    const wa = [
      `*New quote request* ${quote.reference}`,
      `Name: ${quote.name}${quote.company ? ` (${quote.company})` : ''}`,
      `Phone: ${quote.dialCode || ''} ${quote.phone}`.trim(),
      `Email: ${quote.email}`,
      `Country: ${quote.country}`,
      `Service: ${quote.service || 'Not sure yet'} | ${billing}`,
      `Query: ${quote.message.slice(0, 600)}`,
    ].join('\n');
    await Promise.race([
      Promise.allSettled([notifyNewQuote(quote), sendQuoteThanks(quote), notifyWhatsApp(wa)]),
      new Promise((r) => setTimeout(r, 8500)),
    ]);
    res.status(201).json({ ok: true, reference: quote.reference });
  })
);

// ---------- admin ----------

// GET /api/quotes?status=new&q=search&page=1&limit=20
router.get(
  '/',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));
    const filter = {};
    if (['new', 'contacted', 'won', 'closed'].includes(req.query.status)) filter.status = req.query.status;
    const q = str(req.query.q, 80);
    if (q) {
      const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ name: rx }, { firstName: rx }, { lastName: rx }, { email: rx }, { company: rx }, { reference: rx }, { service: rx }];
    }
    const [items, total, counts] = await Promise.all([
      Quote.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Quote.countDocuments(filter),
      Quote.aggregate([{ $group: { _id: '$status', n: { $sum: 1 } } }]),
    ]);
    res.json({
      quotes: items,
      total,
      page,
      pages: Math.max(1, Math.ceil(total / limit)),
      counts: Object.fromEntries(counts.map((c) => [c._id, c.n])),
    });
  })
);

// PATCH /api/quotes/:id  { status?, notes? }
router.patch(
  '/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) throw new HttpError(404, 'Quote not found');
    const update = {};
    if (['new', 'contacted', 'won', 'closed'].includes(req.body.status)) update.status = req.body.status;
    if (req.body.notes !== undefined) update.notes = str(req.body.notes, 5000);
    const quote = await Quote.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!quote) throw new HttpError(404, 'Quote not found');
    res.json({ quote });
  })
);

// DELETE /api/quotes/:id
router.delete(
  '/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) throw new HttpError(404, 'Quote not found');
    const deleted = await Quote.findByIdAndDelete(req.params.id);
    if (!deleted) throw new HttpError(404, 'Quote not found');
    res.json({ ok: true });
  })
);

export default router;
