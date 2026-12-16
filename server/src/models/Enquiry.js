import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    restaurantName: { type: String, required: true, trim: true, maxlength: 120 },
    ownerName: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    city: { type: String, required: true, trim: true, maxlength: 80 },
    restaurantType: { type: String, required: true, trim: true, maxlength: 80 },
    outlets: { type: String, default: '1', trim: true, maxlength: 30 },
    message: { type: String, default: '', trim: true, maxlength: 1200 },
  },
  { timestamps: true }
);

export const Enquiry = mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema);
