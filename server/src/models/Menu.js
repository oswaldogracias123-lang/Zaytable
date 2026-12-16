import mongoose from 'mongoose';

const tasteSchema = new mongoose.Schema(
  {
    spice: { type: Number, min: 0, max: 5, default: 0 },
    sweet: { type: Number, min: 0, max: 5, default: 0 },
    tangy: { type: Number, min: 0, max: 5, default: 0 },
    rich: { type: Number, min: 0, max: 5, default: 0 },
    fresh: { type: Number, min: 0, max: 5, default: 0 },
  },
  { _id: false }
);

const itemSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    category: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    veg: { type: Boolean, default: true },
    popular: { type: Boolean, default: false },
    model: { type: String, default: '' },
    description: { type: String, default: '', maxlength: 400 },
    taste: { type: tasteSchema, default: () => ({}) },
  },
  { _id: false }
);

const menuSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    cuisine: String,
    district: String,
    hours: String,
    accent: { type: String, default: '#6B0F1A' },
    cover: String,
    categories: [String],
    items: [itemSchema],
  },
  { timestamps: true }
);

export const Menu = mongoose.models.Menu || mongoose.model('Menu', menuSchema);
