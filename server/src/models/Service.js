import mongoose from 'mongoose';

const slugify = (s) =>
  String(s || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);

// A price for one billing mode. amount = null means "on request" (shown as "Custom quote").
const priceSchema = new mongoose.Schema(
  {
    enabled: { type: Boolean, default: true }, // offer this billing mode at all?
    amount: { type: Number, min: 0, default: null },
    from: { type: Boolean, default: false }, // show "From R 4 500"
    setup: { type: Number, min: 0, default: null }, // once-off setup cost shown under a monthly price (null = not shown)
    note: { type: String, trim: true, maxlength: 80, default: '' }, // e.g. "billed monthly, cancel anytime"
  },
  { _id: false }
);

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 80 },
    slug: { type: String, required: true, unique: true, index: true },
    category: { type: String, enum: ['package', 'service'], default: 'service' },
    summary: { type: String, trim: true, maxlength: 220, default: '' }, // one-line description for cards
    description: { type: String, trim: true, maxlength: 2000, default: '' }, // longer text for the services page
    features: { type: [String], default: [] },
    tag: { type: String, trim: true, maxlength: 40, default: '' }, // small label, e.g. "Up to ~8 pages"
    badge: { type: String, trim: true, maxlength: 30, default: '' }, // e.g. "Most requested"
    icon: { type: String, trim: true, default: 'page' },
    currency: { type: String, trim: true, uppercase: true, default: 'ZAR', maxlength: 3 },
    pricing: {
      monthly: { type: priceSchema, default: () => ({}) },
      oneTime: { type: priceSchema, default: () => ({}) },
    },
    highlighted: { type: Boolean, default: false },
    showOnHome: { type: Boolean, default: true },
    active: { type: Boolean, default: true },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true }
);

serviceSchema.pre('validate', async function ensureSlug(next) {
  if (!this.slug && this.title) this.slug = slugify(this.title);
  if (this.isModified('slug')) this.slug = slugify(this.slug);
  if (!this.slug) return next();
  // keep slugs unique: add -2, -3 ... if taken
  const base = this.slug;
  let candidate = base;
  let i = 2;
  // eslint-disable-next-line no-await-in-loop
  while (await this.constructor.exists({ slug: candidate, _id: { $ne: this._id } })) candidate = `${base}-${i++}`;
  this.slug = candidate;
  next();
});

serviceSchema.set('toJSON', {
  versionKey: false,
  transform: (_doc, ret) => {
    ret.id = String(ret._id);
    delete ret._id;
    return ret;
  },
});

export { slugify };
export default mongoose.model('Service', serviceSchema);
