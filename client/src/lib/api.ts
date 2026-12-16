import type { Menu, Profile, RankedDish } from '@shared/index';
import { MENUS, findMenu } from '@shared/menus.js';
import { rankDishes, profileName } from '@shared/tastebud.js';

// Every call falls back to the built-in demo data, so the site still works without the API.

export async function getMenu(slug: string): Promise<Menu | null> {
  try {
    const r = await fetch(`/api/menus/${encodeURIComponent(slug)}`);
    if (r.ok) return (await r.json()) as Menu;
    if (r.status === 404) return null;
  } catch {
    /* offline: use local copy */
  }
  return findMenu(slug);
}

export async function askTasteBud(profile: Profile): Promise<{ name: string; matches: RankedDish[] }> {
  try {
    const r = await fetch('/api/tastebud', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profile),
    });
    if (r.ok) return await r.json();
  } catch {
    /* offline */
  }
  return { name: profileName(profile), matches: rankDishes(MENUS, profile, 3) };
}

export interface EnquiryPayload {
  restaurantName: string;
  ownerName: string;
  email: string;
  phone: string;
  city: string;
  restaurantType: string;
  outlets: string;
  message: string;
}

export async function sendEnquiry(data: EnquiryPayload): Promise<{ ok: boolean; message?: string; error?: string }> {
  const r = await fetch('/api/enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return r.json();
}

export const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export { MENUS };
