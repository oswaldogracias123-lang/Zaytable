// Taste Bud: ranks dishes against a guest's taste profile.
// profile: { spice, sweet, tangy, rich, fresh } each 0–5, plus vegOnly (boolean).

export const AXES = ['spice', 'sweet', 'tangy', 'rich', 'fresh'];

export function matchScore(profile, taste) {
  // Weighted distance: axes the guest cares strongly about (far from the middle) weigh more.
  let dist = 0;
  let max = 0;
  for (const a of AXES) {
    const want = Number(profile[a] ?? 2.5);
    const w = 1 + Math.abs(want - 2.5) / 2.5;
    dist += w * (want - taste[a]) ** 2;
    max += w * 25;
  }
  return Math.round((1 - Math.sqrt(dist / max)) * 100);
}

export function rankDishes(menus, profile, limit = 3) {
  const out = [];
  for (const m of menus) {
    for (const item of m.items) {
      if (profile.vegOnly && !item.veg) continue;
      out.push({ ...item, restaurant: m.name, slug: m.slug, match: matchScore(profile, item.taste) });
    }
  }
  return out.sort((a, b) => b.match - a.match).slice(0, limit);
}

// A one-line name for the profile, shown above the results.
export function profileName(p) {
  const top = [...AXES].sort((a, b) => (p[b] ?? 0) - (p[a] ?? 0));
  const names = {
    spice: 'Heat seeker',
    sweet: 'Sweet tooth',
    tangy: 'Tang chaser',
    rich: 'Comfort lover',
    fresh: 'Fresh picker',
  };
  if ((p[top[0]] ?? 0) - (p[top[4]] ?? 0) < 1.5) return 'Balanced palate';
  return names[top[0]];
}
