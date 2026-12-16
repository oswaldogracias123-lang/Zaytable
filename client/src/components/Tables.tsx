import { photo } from '../lib/photo';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Label, Lines } from './Motion';

const KINDS = [
  { img: '/images/fine-dining', name: 'Bistros', note: 'Pizza to plated mains', to: '/menu/kora-bistro' },
  { img: '/images/indian-kitchen', name: 'Indian kitchens', note: 'Veg & non-veg marks', to: '/menu/kora-bistro' },
  { img: '/images/artisan-bakery', name: 'Bakeries', note: 'Daily specials', to: '/menu/crumb-and-glaze' },
];

const STATS = [
  ['~1 s', 'Menu opens'],
  ['0', 'Apps to install'],
  ['7 days', 'Card to table'],
];

export function Tables() {
  return (
    <section className="py-24 sm:py-32" aria-labelledby="studio-title">
      <div className="wrap">
        <Label n="01">The studio</Label>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 id="studio-title" className="display text-[44px] sm:text-[60px] lg:text-[72px]">
            <Lines lines={['A menu is the', 'first thing they', <>really <span className="serif-i text-burgundy">read.</span></>]} />
          </h2>
          <div>
            <p className="text-lg leading-relaxed text-ink/80">
              Zaytable designs QR menus for restaurants across India: your colours, your dishes, your categories, in English and
              Hindi. Guests scan a card on the table and the menu opens in their browser.
            </p>
            <dl className="mt-8 grid grid-cols-3 border-t border-ink/15">
              {STATS.map(([v, k]) => (
                <div key={k} className="pt-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{k}</dt>
                  <dd className="mt-1 font-display text-3xl font-black">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {KINDS.map((k, i) => (
            <Link key={k.name} to={k.to} className="zoom-img group relative block overflow-hidden rounded-4xl">
              <img {...photo(k.img, '(min-width: 768px) 33vw, 100vw')} alt={`${k.name}: ${k.note}`} width={800} height={1000} className="aspect-[4/5] w-full object-cover" loading="lazy" decoding="async" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink/80 to-transparent p-5 pt-16 text-cream">
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-cream/70">0{i + 1} · {k.note}</span>
                  <span className="display mt-1 block text-2xl">{k.name}</span>
                </span>
                <span className="grid h-10 w-10 place-items-center rounded-[2px] bg-cream text-ink transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
