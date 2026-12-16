// Demo restaurant menus. Used by the API seed (MongoDB) and as the client's offline fallback.
// taste: 0–5 on each axis — spice, sweet, tangy, rich, fresh.
// model: a photo-scanned 3D dish in client/public/models, with a still in client/public/thumbs (credits in the site footer).

export const MENUS = [
  {
    slug: 'kora-bistro',
    name: 'Kora Bistro',
    cuisine: 'Modern Indian · Grill',
    district: 'Bandra West, Mumbai',
    hours: '12 pm – 1 am',
    accent: '#6B0F1A',
    cover: '/images/fine-dining.jpg',
    categories: ['Starters', 'Mains', 'Grill & Pizza', 'Desserts', 'Coffee'],
    items: [
      { id: 'kb-1', name: 'Punjabi Samosa Pair', category: 'Starters', price: 180, veg: true, popular: true, model: 'samosa',
        description: 'Hand-folded pastry, spiced potato and green peas. Mint and tamarind chutneys.', taste: { spice: 3, sweet: 1, tangy: 3, rich: 3, fresh: 2 } },
      { id: 'kb-2', name: 'Tandoori Prawns', category: 'Starters', price: 620, veg: false, popular: true, model: 'tandoori_prawns',
        description: 'Tiger prawns in Kashmiri chilli and ajwain, charred in the tandoor, onion salad.', taste: { spice: 4, sweet: 0, tangy: 2, rich: 3, fresh: 3 } },
      { id: 'kb-3', name: 'Hyderabadi Chicken Biryani', category: 'Mains', price: 480, veg: false, popular: true, model: 'biryani',
        description: 'Aged basmati and saffron, layered over marinated chicken and sealed with dough.', taste: { spice: 4, sweet: 1, tangy: 1, rich: 4, fresh: 1 } },
      { id: 'kb-4', name: 'Chicken Katsu Curry', category: 'Mains', price: 520, veg: false, model: 'katsu_curry',
        description: 'Panko-crusted chicken, mild golden curry and steamed rice.', taste: { spice: 2, sweet: 2, tangy: 1, rich: 4, fresh: 1 } },
      { id: 'kb-5', name: 'Clams & Linguine', category: 'Mains', price: 560, veg: false, model: 'seafood_pasta',
        description: 'Fresh clams, garlic, white wine and chilli tossed through linguine.', taste: { spice: 2, sweet: 0, tangy: 2, rich: 4, fresh: 3 } },
      { id: 'kb-6', name: 'Prosciutto & Rocket Pizza', category: 'Grill & Pizza', price: 560, veg: false, popular: true, model: 'pizza',
        description: 'Tomato, fior di latte, prosciutto and wild rocket on a 48-hour sourdough base.', taste: { spice: 1, sweet: 1, tangy: 2, rich: 4, fresh: 2 } },
      { id: 'kb-7', name: 'Kora Burger & Fries', category: 'Grill & Pizza', price: 420, veg: false, model: 'burger',
        description: 'Grilled chicken patty, cheddar, lettuce and house sauce. Skin-on fries.', taste: { spice: 2, sweet: 1, tangy: 2, rich: 5, fresh: 2 } },
      { id: 'kb-8', name: 'Bistecca Fiorentina', category: 'Grill & Pizza', price: 1450, veg: false, model: 'steak',
        description: 'T-bone grilled rare over charcoal, sliced on the bone, rosemary salt.', taste: { spice: 1, sweet: 0, tangy: 0, rich: 5, fresh: 0 } },
      { id: 'kb-9', name: 'Chocolate Fondant', category: 'Desserts', price: 340, veg: true, popular: true, model: 'chocolate_fondant',
        description: 'Warm dark-chocolate cake with a molten centre. Vanilla bean ice cream.', taste: { spice: 0, sweet: 5, tangy: 0, rich: 5, fresh: 0 } },
      { id: 'kb-10', name: 'Raspberry Tart', category: 'Desserts', price: 310, veg: true, model: 'raspberry_cake',
        description: 'Crisp sablé, vanilla crème pâtissière and a crown of fresh raspberries.', taste: { spice: 0, sweet: 4, tangy: 3, rich: 3, fresh: 3 } },
      { id: 'kb-11', name: 'Vienna Coffee', category: 'Coffee', price: 220, veg: true, model: 'vienna_coffee',
        description: 'Double espresso under a cap of whipped cream and cocoa.', taste: { spice: 0, sweet: 3, tangy: 0, rich: 4, fresh: 0 } },
    ],
  },
  {
    slug: 'crumb-and-glaze',
    name: 'Crumb & Glaze',
    cuisine: 'Patisserie · Dessert bar',
    district: 'Koramangala, Bengaluru',
    hours: '10 am – 10 pm',
    accent: '#7A2E3A',
    cover: '/images/artisan-bakery.jpg',
    categories: ['Cakes', 'Pastry', 'Coffee'],
    items: [
      { id: 'cg-1', name: 'Raspberry Crown Tart', category: 'Cakes', price: 320, veg: true, popular: true, model: 'raspberry_cake',
        description: 'Vanilla custard piled high with Mahabaleshwar raspberries.', taste: { spice: 0, sweet: 4, tangy: 3, rich: 3, fresh: 3 } },
      { id: 'cg-2', name: 'Blueberry Custard Cake', category: 'Cakes', price: 260, veg: true, model: 'fruit_cake',
        description: 'Soft butter sponge baked with blueberries and a vanilla custard ripple.', taste: { spice: 1, sweet: 4, tangy: 2, rich: 3, fresh: 1 } },
      { id: 'cg-3', name: 'Chocolate Fondant', category: 'Cakes', price: 300, veg: true, model: 'chocolate_fondant',
        description: '70% single-origin chocolate with a soft, molten middle.', taste: { spice: 0, sweet: 5, tangy: 0, rich: 5, fresh: 0 } },
      { id: 'cg-4', name: 'Almond Croissant', category: 'Pastry', price: 230, veg: true, popular: true, model: 'almond_croissant',
        description: 'Twice-baked, filled with frangipane and topped with flaked almonds.', taste: { spice: 0, sweet: 4, tangy: 0, rich: 5, fresh: 0 } },
      { id: 'cg-5', name: 'Caramel Hazelnut Tart', category: 'Pastry', price: 280, veg: true, model: 'hazelnut_tart',
        description: 'Salted caramel and whole roasted hazelnuts in a cocoa shell.', taste: { spice: 0, sweet: 5, tangy: 0, rich: 5, fresh: 0 } },
      { id: 'cg-6', name: 'Vienna Coffee', category: 'Coffee', price: 200, veg: true, model: 'vienna_coffee',
        description: 'Espresso, whipped cream and a dusting of cocoa.', taste: { spice: 0, sweet: 3, tangy: 0, rich: 4, fresh: 0 } },
    ],
  },
];

export function findMenu(slug) {
  return MENUS.find((m) => m.slug === slug) || null;
}

// CC BY 4.0 models from Sketchfab (via Objaverse); the rest are CC0 from Poly Haven.
export const MODEL_CREDITS = [
  ['Pizza', 'Rigsters'],
  ['Burger', 'Keith Ito'],
  ['Biryani, samosa, katsu curry, tandoori prawns', 'seirogan'],
  ['Florence steak', 'Alejandro Soriano'],
  ['Chocolate fondant, Vienna coffee', 'alban'],
  ['Seafood pasta, raspberry tart, almond croissant', 'Emm'],
  ['Hazelnut tart', 'yanix'],
  ['Blueberry cake', 'matousekfoto'],
];
