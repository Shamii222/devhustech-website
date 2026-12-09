import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import Admin from '../models/Admin.js';
import { requireAdmin, signToken } from '../middleware/auth.js';
import { asyncHandler, HttpError, str } from '../utils/http.js';

const router = Router();

const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false });

// POST /api/auth/login  { email, password }
router.post(
  '/login',
  loginLimiter,
  asyncHandler(async (req, res) => {
    const email = str(req.body.email, 160).toLowerCase();
    const password = String(req.body.password || '');
    if (!email || !password) throw new HttpError(400, 'Email and password are required');
    const admin = await Admin.findOne({ email });
    if (!admin || !(await admin.checkPassword(password))) throw new HttpError(401, 'Wrong email or password');
    res.json({ token: signToken(admin), admin });
  })
);

// GET /api/auth/me
router.get('/me', requireAdmin, (req, res) => res.json({ admin: req.admin }));

// PUT /api/auth/password  { currentPassword, newPassword }
router.put(
  '/password',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    if (!(await req.admin.checkPassword(currentPassword))) throw new HttpError(400, 'Current password is wrong');
    if (String(newPassword || '').length < 8) throw new HttpError(400, 'New password must be at least 8 characters');
    req.admin.passwordHash = await Admin.hashPassword(newPassword);
    await req.admin.save();
    res.json({ ok: true });
  })
);

export default router;
