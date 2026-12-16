import { Router } from 'express';
import mongoose from 'mongoose';
import { Enquiry } from '../models/Enquiry.js';

const router = Router();
const inMemoryEnquiries = [];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post('/', async (req, res) => {
  try {
    const {
      restaurantName = '',
      ownerName = '',
      email = '',
      phone = '',
      city = '',
      restaurantType = '',
      outlets = '1',
      message = '',
    } = req.body || {};

    if (!restaurantName.trim() || !ownerName.trim() || !email.trim() || !phone.trim() || !city.trim() || !restaurantType.trim()) {
      return res.status(400).json({
        ok: false,
        error: 'Please complete all required restaurant and contact fields.',
      });
    }

    if (!EMAIL_RE.test(email.trim())) {
      return res.status(400).json({
        ok: false,
        error: 'Please enter a valid email address.',
      });
    }

    const payload = {
      restaurantName: restaurantName.trim(),
      ownerName: ownerName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      city: city.trim(),
      restaurantType: restaurantType.trim(),
      outlets: String(outlets || '1').trim(),
      message: String(message || '').trim(),
    };

    if (mongoose.connection.readyState === 1) {
      const saved = await Enquiry.create(payload);
      return res.status(201).json({
        ok: true,
        storage: 'mongodb',
        enquiryId: saved._id,
        message: 'Enquiry received. Our hospitality onboarding team will reach out shortly.',
      });
    }

    const fallbackRecord = {
      id: `inq_${Date.now()}`,
      ...payload,
      createdAt: new Date().toISOString(),
    };
    inMemoryEnquiries.push(fallbackRecord);

    return res.status(201).json({
      ok: true,
      storage: 'memory',
      enquiryId: fallbackRecord.id,
      message: 'Enquiry received. Our hospitality onboarding team will reach out shortly.',
    });
  } catch (err) {
    console.error('Enquiry submission error:', err);
    return res.status(500).json({
      ok: false,
      error: 'Unable to record your enquiry right now. Please try again.',
    });
  }
});

router.get('/health', (_req, res) => {
  res.json({
    ok: true,
    database: mongoose.connection.readyState === 1 ? 'connected' : 'in-memory-fallback',
    count: inMemoryEnquiries.length,
  });
});

export default router;
