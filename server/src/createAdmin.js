// Create an admin, or reset an existing admin's password.
// Usage: npm run create-admin -- you@devhustech.com "new-strong-password" "Your Name"
// (without arguments it uses ADMIN_EMAIL / ADMIN_PASSWORD / ADMIN_NAME from .env)
import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import Admin from './models/Admin.js';

const [, , argEmail, argPass, argName] = process.argv;
const email = String(argEmail || process.env.ADMIN_EMAIL || '').toLowerCase().trim();
const password = argPass || process.env.ADMIN_PASSWORD;
const name = argName || process.env.ADMIN_NAME || 'Admin';

if (!email || !password) {
  console.error('Provide an email and password: npm run create-admin -- email@example.com "password"');
  process.exit(1);
}
if (password.length < 8) {
  console.error('Password must be at least 8 characters.');
  process.exit(1);
}

await connectDB(process.env.MONGODB_URI);
const passwordHash = await Admin.hashPassword(password);
const existing = await Admin.findOne({ email });
if (existing) {
  existing.passwordHash = passwordHash;
  await existing.save();
  console.log(`Password updated for ${email}.`);
} else {
  await Admin.create({ email, name, passwordHash });
  console.log(`Admin ${email} created.`);
}
await mongoose.disconnect();
