import { useEffect, useState } from 'react';
import { Label } from './Motion';
import { Link } from 'react-router-dom';
import QRCode from 'qrcode';
import { ArrowRight, Check } from 'lucide-react';
import type { Menu } from '@shared/index';
import { MENUS, getMenu } from '../lib/api';
import { MenuApp } from './MenuApp';

const FEATURES = [
  'Tap any dish to turn it in 3D',
  'Veg filter, search and categories',
  'Guests build a list to show the waiter',
  'Prices and dishes update the same minute',
];

export function LiveDemo() {
  const [slug, setSlug] = useState(MENUS[0].slug);
  const [menu, setMenu] = useState<Menu>(MENUS[0]);
  const [qr, setQr] = useState('');

  useEffect(() => {
    let live = true;
    getMenu(slug).then((m) => live && m && setMenu(m));
    QRCode.toDataURL(`${window.location.origin}/menu/${slug}`, { width: 280, margin: 1, color: { dark: '#21150F', light: '#FFFFFF' } }).then(
      (u) => live && setQr(u)
    );
    return () => {
      live = false;
    };
  }, [slug]);

  return (
    <section id="demo" className="flex min-h-[100svh] items-center bg-sand/60 py-24" aria-labelledby="demo-title">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_auto_0.8fr]">
        <div>
          <Label n="03">Live menu</Label>
          <h2 id="demo-title" className="display mt-6 text-[40px] sm:text-[56px] lg:text-[64px]">
            Scan the table. <span className="serif-i text-burgundy">Taste</span> the menu.
          </h2>
          <p className="mt-5 max-w-md text-muted">This is the real menu your guests get. Pick a restaurant and use the phone.</p>
          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Demo restaurants">
            {MENUS.map((m) => (
              <button
                key={m.slug}
                role="tab"
                aria-selected={m.slug === slug}
                onClick={() => setSlug(m.slug)}
                className={`chip !min-h-[44px] !rounded-[3px] font-mono !text-[11px] uppercase tracking-[0.12em] ${m.slug === slug ? 'border-burgundy bg-burgundy text-cream' : 'border-line bg-white hover:border-burgundy/40'}`}
              >
                {m.name}
              </button>
            ))}
          </div>
          <ul className="mt-8 space-y-3">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm font-semibold">
                <span className="grid h-6 w-6 place-items-center rounded-[2px] bg-burgundy-soft text-burgundy">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* phone */}
        <div className="mx-auto w-[330px] rounded-[48px] bg-ink p-3 shadow-[0_40px_80px_-30px_rgba(33,21,15,0.55)] sm:w-[360px]">
          <div className="relative h-[640px] overflow-hidden rounded-[38px] bg-cream sm:h-[660px]">
            <div className="absolute left-1/2 top-2 z-50 h-6 w-24 -translate-x-1/2 rounded-full bg-ink" />
            <MenuApp key={menu.slug} menu={menu} mode="phone" />
          </div>
        </div>

        <div className="card hidden flex-col items-center p-8 text-center lg:flex">
          {qr && <img src={qr} alt={`QR code that opens the ${menu.name} menu`} className="h-44 w-44 rounded-2xl" />}
          <p className="mt-5 font-serif text-3xl leading-tight">Try it on your phone</p>
          <p className="mt-2 text-sm text-muted">Point your camera here. This is exactly what a table card does.</p>
          <Link to={`/menu/${slug}`} className="btn-ghost mt-6 w-full">
            Open full menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
