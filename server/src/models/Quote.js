import mongoose from 'mongoose';

const quoteSchema = new mongoose.Schema(
  {
    reference: { type: String, unique: true, index: true },
    firstName: { type: String, trim: true, maxlength: 60, default: '' },
    lastName: { type: String, trim: true, maxlength: 60, default: '' },
    name: { type: String, required: true, trim: true, maxlength: 120 }, // full name (first + last)
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    country: { type: String, required: true, trim: true, maxlength: 80 },
    countryCode: { type: String, trim: true, uppercase: true, maxlength: 2 },
    dialCode: { type: String, trim: true, maxlength: 8 },
    phone: { type: String, required: true, trim: true, maxlength: 40 },
    company: { type: String, trim: true, maxlength: 160, default: '' },
    service: { type: String, trim: true, maxlength: 120, default: '' },
    serviceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Service', default: null },
    billing: { type: String, enum: ['monthly', 'one-time', 'not-sure'], default: 'not-sure' },
    message: { type: String, required: true, trim: true, maxlength: 5000 },
    status: { type: String, enum: ['new', 'contacted', 'won', 'closed'], default: 'new', index: true },
    notes: { type: String, trim: true, maxlength: 5000, default: '' },
    source: { type: String, trim: true, maxlength: 200, default: '' },
  },
  { timestamps: true }
);

quoteSchema.pre('validate', function setReference(next) {
  if (!this.reference) {
    const d = new Date();
    const ymd = `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, '0')}${String(d.getUTCDate()).padStart(2, '0')}`;
    this.reference = `DHT-${ymd}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
  }
  next();
});

quoteSchema.set('toJSON', {
  versionKey: false,
  transform: (_doc, ret) => {
    ret.id = String(ret._id);
    delete ret._id;
    return ret;
  },
});

export default mongoose.model('Quote', quoteSchema);
