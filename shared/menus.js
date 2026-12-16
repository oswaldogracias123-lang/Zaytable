// Demo restaurant menus. Used by the API seed (MongoDB) and as the client's offline fallback.
// taste: 0–5 on each axis — spice, sweet, tangy, rich, fresh.
// model: a complete-dish 3D file in client/public/models (credits in the site footer).

export const MENUS = [
  {
    slug: 'kora-bistro',
    name: 'Kora Bistro',
    cuisine: 'All-day bistro · Woodfired',
    district: 'Bandra West, Mumbai',
    hours: '12 pm – 1 am',
    accent: '#6B0F1A',
    cover: '/images/fine-dining.jpg',
    categories: ['Starters', 'Pizza', 'Mains', 'Desserts', 'Bakery & Chai'],
    items: [
      { id: 'kb-1', name: 'Garden Bowl Salad', category: 'Starters', price: 320, veg: true, model: 'salad',
        description: 'Romaine, cucumber, cherry tomato, feta and toasted seeds in a lemon-herb dressing.', taste: { spice: 0, sweet: 1, tangy: 3, rich: 1, fresh: 5 } },
      { id: 'kb-2', name: 'Salmon Nigiri Pair', category: 'Starters', price: 480, veg: false, popular: true, model: 'sushi',
        description: 'Norwegian salmon over seasoned rice, wasabi and pickled ginger on the side.', taste: { spice: 1, sweet: 1, tangy: 2, rich: 3, fresh: 4 } },
      { id: 'kb-3', name: 'Woodfired Margherita', category: 'Pizza', price: 420, veg: true, popular: true, model: 'pizza2',
        description: 'San Marzano tomato, fior di latte and basil on a 48-hour sourdough base.', taste: { spice: 0, sweet: 1, tangy: 2, rich: 4, fresh: 2 } },
      { id: 'kb-4', name: 'Smoked Chicken Pizza', category: 'Pizza', price: 520, veg: false, model: 'pizza',
        description: 'Applewood-smoked chicken, jalapeños, red onion and a chilli-honey drizzle.', taste: { spice: 3, sweet: 2, tangy: 1, rich: 4, fresh: 1 } },
      { id: 'kb-5', name: 'Kora Smash Burger', category: 'Mains', price: 390, veg: false, popular: true, model: 'burger',
        description: 'Double smashed chicken patty, cheddar, lettuce, tomato and house sauce in a brioche bun.', taste: { spice: 2, sweet: 1, tangy: 2, rich: 5, fresh: 2 } },
      { id: 'kb-6', name: 'Grilled Tenderloin', category: 'Mains', price: 780, veg: false, model: 'steak',
        description: 'Char-grilled and sliced, with rosemary salt, roasted garlic and pan jus.', taste: { spice: 1, sweet: 0, tangy: 0, rich: 5, fresh: 0 } },
      { id: 'kb-7', name: 'Rosemary Roast Lamb', category: 'Mains', price: 720, veg: false, model: 'prime_rib',
        description: 'Slow-roasted leg of lamb carved on the board, mint gremolata on the side.', taste: { spice: 1, sweet: 0, tangy: 1, rich: 5, fresh: 1 } },
      { id: 'kb-8', name: 'Thai Green Curry', category: 'Mains', price: 460, veg: true, popular: true, model: 'green_curry',
        description: 'Coconut green curry with tofu, aubergine and Thai basil. Jasmine rice on the side.', taste: { spice: 4, sweet: 2, tangy: 1, rich: 3, fresh: 3 } },
      { id: 'kb-9', name: 'Pulled Chicken Sub', category: 'Mains', price: 340, veg: false, model: 'sub',
        description: 'Smoky pulled chicken, slaw and pickles in a toasted six-inch roll.', taste: { spice: 2, sweet: 2, tangy: 3, rich: 3, fresh: 2 } },
      { id: 'kb-10', name: 'Strawberry Chocolate Cake', category: 'Desserts', price: 340, veg: true, popular: true, model: 'strawberry_chocolate_cake',
        description: 'Dark chocolate sponge, Mahabaleshwar strawberries and a glossy ganache.', taste: { spice: 0, sweet: 5, tangy: 1, rich: 5, fresh: 1 } },
      { id: 'kb-11', name: 'Carrot Walnut Cake', category: 'Desserts', price: 290, veg: true, model: 'carrot_cake',
        description: 'Spiced with cinnamon and nutmeg, cream-cheese frosting, toasted walnuts.', taste: { spice: 1, sweet: 4, tangy: 1, rich: 4, fresh: 1 } },
      { id: 'kb-12', name: 'Butter Croissant', category: 'Bakery & Chai', price: 180, veg: true, model: 'croissant',
        description: 'Laminated for three days with French butter. Shatters on the first bite.', taste: { spice: 0, sweet: 2, tangy: 0, rich: 4, fresh: 1 } },
      { id: 'kb-13', name: 'Masala Chai for Two', category: 'Bakery & Chai', price: 220, veg: true, model: 'tea_set_01',
        description: 'Assam leaf boiled with fresh ginger, cardamom and black pepper, served in a pot.', taste: { spice: 3, sweet: 3, tangy: 0, rich: 2, fresh: 1 } },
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
    categories: ['Cakes', 'Pastry', 'Savoury', 'Tea'],
    items: [
      { id: 'cg-1', name: 'Strawberry Ganache Cake', category: 'Cakes', price: 320, veg: true, popular: true, model: 'strawberry_chocolate_cake',
        description: '70% single-origin chocolate, fresh strawberries, a thin mirror glaze.', taste: { spice: 0, sweet: 5, tangy: 1, rich: 5, fresh: 1 } },
      { id: 'cg-2', name: 'Spiced Carrot Cake', category: 'Cakes', price: 260, veg: true, model: 'carrot_cake',
        description: 'Jaggery-sweetened with orange zest and a brown-butter frosting.', taste: { spice: 1, sweet: 4, tangy: 1, rich: 3, fresh: 1 } },
      { id: 'cg-3', name: 'Almond Croissant', category: 'Pastry', price: 230, veg: true, popular: true, model: 'croissant',
        description: 'Twice-baked, filled with frangipane and topped with flaked almonds.', taste: { spice: 0, sweet: 4, tangy: 0, rich: 5, fresh: 0 } },
      { id: 'cg-4', name: 'Margherita by the Slice', category: 'Savoury', price: 210, veg: true, model: 'pizza2',
        description: 'Thin Roman-style slice, tomato, mozzarella and basil, baked every hour.', taste: { spice: 0, sweet: 1, tangy: 2, rich: 3, fresh: 2 } },
      { id: 'cg-5', name: 'Garden Salad Bowl', category: 'Savoury', price: 280, veg: true, model: 'salad',
        description: 'Crisp greens, feta and seeds with a honey-mustard dressing.', taste: { spice: 0, sweet: 2, tangy: 3, rich: 1, fresh: 5 } },
      { id: 'cg-6', name: 'Ginger Honey Tea', category: 'Tea', price: 150, veg: true, model: 'tea_set_01',
        description: 'Fresh ginger steeped with wildflower honey and a slice of lemon.', taste: { spice: 2, sweet: 3, tangy: 2, rich: 0, fresh: 3 } },
    ],
  },
];

export function findMenu(slug) {
  return MENUS.find((m) => m.slug === slug) || null;
}

// CC BY 4.0 models from Sketchfab (via Objaverse); the rest are CC0 from Poly Haven.
export const MODEL_CREDITS = [
  ['Burger', 'raxtrox'],
  ['Pizza', 'ponomarovmax'],
  ['Margherita', 'Gurkha'],
  ['Florence steak', 'Shahriar Shahrabi'],
  ['Roast and salad', 'alban'],
  ['Green curry', 'Luna Store'],
  ['Sushi', 'Vie Dinh'],
  ['Sub', 'Spenser C Dickerson'],
];
