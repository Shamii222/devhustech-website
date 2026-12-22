import mongoose from 'mongoose';

// One document (key "site") with the website-wide switches set from the admin dashboard:
// the launch countdown lock, the discount offer + pop-up, and seasonal decorations.
export const DEFAULT_LAUNCH_AT = new Date('2026-12-25T10:00:00.000Z'); // 25 Dec 2026, 12:00 PM South Africa time (UTC+2)

const settingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'site', unique: true },
    launch: {
      enabled: { type: Boolean, default: true }, // blur + lock the website until "at"
      at: { type: Date, default: () => DEFAULT_LAUNCH_AT }, // one fixed moment for the whole world
      tz: { type: String, trim: true, maxlength: 60, default: 'Africa/Johannesburg' }, // time zone the admin sets the time in
      title: { type: String, trim: true, maxlength: 80, default: 'Something big is opening' },
      message: { type: String, trim: true, maxlength: 240, default: 'A new web studio for websites of every level, with our biggest offer ever.' },
      previewKey: { type: String, default: () => Math.random().toString(36).slice(2, 12) }, // lets the admin see the site while it is locked
    },
    promo: {
      active: { type: Boolean, default: false }, // apply the discount to prices on the website
      percent: { type: Number, min: 0, max: 90, default: 0 },
      applyTo: { type: String, enum: ['all', 'selected'], default: 'all' },
      serviceIds: { type: [String], default: [] },
      popup: { type: Boolean, default: false }, // show the offer pop-up to visitors
      title: { type: String, trim: true, maxlength: 80, default: 'New Year launch offer' },
      text: { type: String, trim: true, maxlength: 240, default: 'Our biggest discount ever on new websites. Limited time.' },
      cta: { type: String, trim: true, maxlength: 40, default: 'See the offers' },
      endsAt: { type: Date, default: null }, // optional end of the offer
    },
    decor: {
      christmas: { type: Boolean, default: false },
      snow: { type: Boolean, default: true },
      lights: { type: Boolean, default: true },
      banner: { type: String, trim: true, maxlength: 80, default: 'Merry Christmas & a happy New Year from DevHusTech' },
    },
  },
  { timestamps: true }
);

settingsSchema.set('toJSON', {
  versionKey: false,
  transform: (_doc, ret) => {
    delete ret._id;
    delete ret.key;
    return ret;
  },
});

export default mongoose.model('Settings', settingsSchema);
