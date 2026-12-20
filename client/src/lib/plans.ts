// Zaytable's packages (from the Zaytable brochure). All prices in INR.
export const PLANS = [
  {
    name: 'Starter',
    setup: '₹1,200',
    monthly: '₹299',
    for: 'Small cafés and outlets',
    features: ['5 QR table cards', 'Menu website', 'Setup and customisation', 'Custom branded table design', 'Cloud hosting included'],
  },
  {
    name: 'Business',
    setup: '₹2,199',
    monthly: '₹499',
    for: 'Growing restaurants',
    features: ['7 QR table cards', 'Menu website', 'Management dashboard', 'Live menu and content updates', 'Setup and priority support'],
    featured: true,
  },
  {
    name: 'Premium',
    setup: '₹3,299',
    monthly: '₹649',
    for: 'Modern restaurants',
    features: ['10 QR table cards', 'Menu website', 'Management suite: expenses, revenue and profit', 'Google Reviews integration', 'Setup, staff training and support'],
  },
];

export const PLANS_NOTE = 'All prices in INR. Extra QR cards available any time.';

export const CONTACT = {
  email: 'zaytable.zota@gmail.com',
  phone: '+91 93215 19514',
  phoneHref: 'tel:+919321519514',
  whatsapp: 'https://wa.me/919321519514',
  pr: '+91 79001 53894',
  prHref: 'tel:+917900153894',
  cities: 'Mumbai · Pune · Bengaluru · Delhi NCR · Goa · Pan-India',
};

export const PROBLEMS = [
  { t: 'Costly reprints', d: 'Every price swing, seasonal special or sold-out dish means pen scratch-outs or reprinting the whole stack.' },
  { t: 'Worn menus, slow tables', d: 'Creased, stained cards dull the first impression, and big tables wait minutes to pass copies around.' },
  { t: 'No pictures to crave', d: 'Plain lists and pinch-to-zoom PDFs do nothing to sell starters, signature mains, drinks and desserts.' },
];

export const FAQS = [
  { tag: 'Setup time', q: 'How fast do we go live?', a: 'Your branded menu website is ready to preview within 48 hours, and printed QR table cards reach your tables within days.' },
  { tag: 'QR cards', q: 'Need more than 10 cards?', a: 'Yes. Extra branded QR cards or acrylic stands can be added any time for larger dining rooms or outdoor seating.' },
  { tag: 'Updates', q: 'Can prices or dishes change later?', a: 'Yes. New dishes, sold-out toggles and price changes are covered by your monthly plan, and the QR on the table never changes.' },
  { tag: 'Free preview', q: 'Can I see a sample first?', a: 'Yes. Send your current menu PDF or photo on WhatsApp or email and we’ll build a free preview for your restaurant.' },
  { tag: 'No app', q: 'Do guests download an app?', a: 'No apps, no sign-ups. Guests point their camera at the table card and your menu opens in about a second in their browser.' },
  { tag: '0% commission', q: 'Do you take order commissions?', a: 'Never. Unlike aggregator platforms, Zaytable charges a flat monthly fee, so 100% of your table revenue stays yours.' },
];
