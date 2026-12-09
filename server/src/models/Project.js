import mongoose from 'mongoose';

export const PROJECT_TYPES = ['single', 'multi', 'moderate', 'business', 'revamp'];

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 80 },
    subtitle: { type: String, trim: true, maxlength: 80, default: '' }, // e.g. "Restaurant website"
    type: { type: String, enum: PROJECT_TYPES, default: 'single' },
    description: { type: String, trim: true, maxlength: 600, default: '' },
    url: { type: String, trim: true, maxlength: 500, default: '' }, // live site; card opens it
    previewMode: { type: String, enum: ['image', 'auto', 'design'], default: 'auto' }, // uploaded image | screenshot of url | built-in design
    image: { type: String, default: '', select: false }, // data URL (uploaded preview), served by GET /:id/image
    hasImage: { type: Boolean, default: false },
    mock: { type: String, trim: true, default: '' }, // built-in concept design key (starter projects)
    showOnHome: { type: Boolean, default: true },
    active: { type: Boolean, default: true },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true }
);

projectSchema.set('toJSON', {
  versionKey: false,
  transform: (_doc, ret) => {
    ret.id = String(ret._id);
    delete ret._id;
    delete ret.image;
    return ret;
  },
});

export default mongoose.model('Project', projectSchema);
