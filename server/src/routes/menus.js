import { Router } from 'express';
import mongoose from 'mongoose';
import { Menu } from '../models/Menu.js';
import { MENUS } from '../../../shared/menus.js';
import { rankDishes, profileName, AXES } from '../../../shared/tastebud.js';

const router = Router();
const dbReady = () => mongoose.connection.readyState === 1;

async function allMenus() {
  if (dbReady()) return Menu.find({}, { _id: 0, __v: 0, createdAt: 0, updatedAt: 0 }).lean();
  return MENUS;
}

// GET /api/menus — list of restaurants (no items)
router.get('/menus', async (_req, res) => {
  const menus = await allMenus();
  res.json(menus.map(({ items, ...m }) => ({ ...m, dishes: items.length })));
});

// GET /api/menus/:slug — one full menu
router.get('/menus/:slug', async (req, res) => {
  const slug = String(req.params.slug).toLowerCase();
  const menu = dbReady()
    ? await Menu.findOne({ slug }, { _id: 0, __v: 0 }).lean()
    : MENUS.find((m) => m.slug === slug);
  if (!menu) return res.status(404).json({ ok: false, error: 'Menu not found' });
  res.json(menu);
});

// POST /api/tastebud — { spice, sweet, tangy, rich, fresh, vegOnly } → top matches
router.post('/tastebud', async (req, res) => {
  const body = req.body || {};
  const profile = { vegOnly: Boolean(body.vegOnly) };
  for (const a of AXES) {
    const v = Number(body[a]);
    profile[a] = Number.isFinite(v) ? Math.min(5, Math.max(0, v)) : 2.5;
  }
  const menus = await allMenus();
  res.json({ name: profileName(profile), matches: rankDishes(menus, profile, 3) });
});

export async function seedMenus() {
  if (!dbReady()) return;
  for (const m of MENUS) {
    await Menu.updateOne({ slug: m.slug }, { $set: m }, { upsert: true });
  }
  await Menu.deleteMany({ slug: { $nin: MENUS.map((m) => m.slug) } });
  console.log(`[zaytable-api] Seeded ${MENUS.length} demo menus`);
}

export default router;
