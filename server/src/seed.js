// Usage: npm run seed            → adds the starting services if there are none, and creates the admin account
//        npm run seed -- --reset → deletes ALL services first, then adds the starting services
import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import Service from './models/Service.js';
import Admin from './models/Admin.js';
import services from './data/services.seed.js';

const reset = process.argv.includes('--reset');

await connectDB(process.env.MONGODB_URI);

if (reset) {
  await Service.deleteMany({});
  console.log('Removed existing services.');
}

if ((await Service.countDocuments()) === 0) {
  for (const [i, s] of services.entries()) await Service.create({ ...s, order: i });
  console.log(`Added ${services.length} services.`);
} else {
  console.log('Services already exist — skipped (use --reset to replace them).');
}

const email = (process.env.ADMIN_EMAIL || '').toLowerCase();
if (email && process.env.ADMIN_PASSWORD) {
  if (await Admin.exists({ email })) {
    console.log(`Admin ${email} already exists.`);
  } else {
    await Admin.create({ email, name: process.env.ADMIN_NAME || 'Admin', passwordHash: await Admin.hashPassword(process.env.ADMIN_PASSWORD) });
    console.log(`Created admin ${email}.`);
  }
}

await mongoose.disconnect();
