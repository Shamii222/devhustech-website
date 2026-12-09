// On first start: add the starting services if the database has none,
// and create the admin from ADMIN_EMAIL / ADMIN_PASSWORD if that admin doesn't exist yet.
// Safe to run on every start — it never changes existing data.
import Service from '../models/Service.js';
import Admin from '../models/Admin.js';
import services from '../data/services.seed.js';
import Project from '../models/Project.js';
import projects from '../data/projects.seed.js';

export async function autoSeed() {
  if ((await Service.estimatedDocumentCount()) === 0) {
    for (const [i, s] of services.entries()) await Service.create({ ...s, order: i });
    console.log(`Added ${services.length} starting services.`);
  }
  if ((await Project.estimatedDocumentCount()) === 0) {
    for (const [i, p] of projects.entries()) await Project.create({ ...p, order: i });
    console.log(`Added ${projects.length} starter projects.`);
  }
  const email = String(process.env.ADMIN_EMAIL || '').toLowerCase().trim();
  if (email && process.env.ADMIN_PASSWORD && !(await Admin.exists({ email }))) {
    await Admin.create({ email, name: process.env.ADMIN_NAME || 'Admin', passwordHash: await Admin.hashPassword(process.env.ADMIN_PASSWORD) });
    console.log(`Created admin ${email}.`);
  }
}
