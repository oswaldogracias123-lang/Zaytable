import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import QRCode from 'qrcode';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Move3d, Star } from 'lucide-react';
import type { Menu, MenuItem } from '@shared/index';
import { MENUS, getMenu, inr } from '../lib/api';
import { AXIS_COLOURS } from '../lib/taste';
import { InView, finePointer } from '../three/InView';
import { thumbUrl } from '../three/thumbs';
import { Label, Lines } from './Motion';
import { MenuApp, VegMark } from './MenuApp';

const DishViewer = lazy(() => import('../three/DishViewer'));

const preloadModel = (name: string) => import('../three/FoodModel').then((m) => m.preloadModel(name));
const firstFeatured = (m: Menu) => m.items.find((i) => i.popular && i.model) ?? m.items[0];

export function LiveDemo() {
  const [slug, setSlug] = useState(MENUS[0].slug);
  const [menu, setMenu] = useState<Menu>(MENUS[0]);
  const [dish, setDish] = useState<MenuItem>(firstFeatured(MENUS[0]));
  const [qr, setQr] = useState('');
  const [touch] = useState(() => !finePointer());

  useEffect(() => {
    let live = true;
    getMenu(slug).then((m) => {
      if (!live || !m) return;
      setMenu(m);
      setDish(firstFeatured(m));
    });
    QRCode.toDataURL(`${window.location.origin}/menu/${slug}`, { width: 240, margin: 1, color: { dark: '#21150F', light: '#FFF8EE' } }).then(
      (u) => live && setQr(u)
    );
    return () => {
      live = false;
    };
  }, [slug]);

  return (
    <section id="demo" className="bg-sand/60 py-24 sm:py-32" aria-labelledby="demo-title">
      <div className="wrap">
        {/* heading row */}
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <Label n="03">Live menu</Label>
            <h2 id="demo-title" className="h2 mt-8">
              <Lines lines={['Scan the table.', <><span className="serif-i text-burgundy">Taste</span> the menu.</>]} />
            </h2>
          </div>
          <div>
            <p className="max-w-md text-lg leading-relaxed text-ink/75">
              This is the real menu your guests get, not a mock-up. Use the phone: every dish is a complete 3D model they can turn
              before ordering.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-2" role="tablist" aria-label="Demo restaurants">
              {MENUS.map((m) => {
                const on = m.slug === slug;
                return (
                  <button
                    key={m.slug}
                    role="tab"
                    aria-selected={on}
                    onClick={() => setSlug(m.slug)}
                    className={`group flex min-h-[64px] flex-col justify-center rounded-[4px] border px-4 py-3 text-left transition-all duration-300 ${
                      on ? 'border-ink bg-ink text-cream' : 'border-ink/15 bg-cream hover:-translate-y-0.5 hover:border-ink/50'
                    }`}
                  >
                    <span className="font-display text-lg font-black uppercase leading-none">{m.name}</span>
                    <span className={`mt-1 font-mono text-[10px] uppercase tracking-[0.14em] ${on ? 'text-cream/60' : 'text-muted'}`}>
                      {m.cuisine.split('·')[0]} · {m.items.length} dishes
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* phone + stage */}
        <div className="mt-14 grid grid-cols-[minmax(0,1fr)] items-stretch gap-6 lg:grid-cols-[auto_1fr]">
          <div className="mx-auto w-full min-w-0 max-w-[330px] rounded-[48px] bg-ink p-3 sm:max-w-none shadow-[0_40px_80px_-30px_rgba(33,21,15,0.55)] sm:w-[360px]">
            <div className="relative h-[660px] overflow-hidden rounded-[38px] bg-cream">
              <div className="absolute left-1/2 top-2 z-50 h-6 w-24 -translate-x-1/2 rounded-full bg-ink" />
              <MenuApp key={menu.slug} menu={menu} mode="phone" onPeek={(d) => d.model && setDish(d)} />
            </div>
          </div>

          <div className="hidden min-w-0 flex-col gap-3 md:flex">
            <div className="relative min-h-[580px] flex-1 overflow-hidden rounded-4xl border border-ink/10 bg-cream lg:min-h-0">
              {/* soft spotlight behind the dish */}
              <div aria-hidden className="absolute left-1/2 top-[56%] aspect-square h-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#F4E4DF_0%,#F4E4DF_45%,transparent_70%)]" />
              <InView className="absolute inset-0" margin="900px 0px">
                <Suspense
                  fallback={
                    <div className="grid h-full place-items-center">
                      <span className="h-9 w-9 animate-spin rounded-full border-2 border-burgundy/15 border-t-burgundy" />
                    </div>
                  }
                >
                  {dish.model && <DishViewer model={dish.model} size={1.3} lift={0.2} />}
                </Suspense>
              </InView>

              {/* dish details */}
              <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-6 p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={dish.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                      <VegMark veg={dish.veg} /> {dish.category}
                      {dish.popular && (
                        <span className="inline-flex items-center gap-1 text-burgundy">
                          · <Star className="h-3 w-3 fill-current" /> Popular
                        </span>
                      )}
                    </p>
                    <h3 className="display mt-3 max-w-md text-4xl xl:text-5xl">{dish.name}</h3>
                    <p className="mt-2 font-display text-2xl font-black text-burgundy">{inr(dish.price)}</p>
                  </motion.div>
                </AnimatePresence>
                {qr && (
                  <div className="pointer-events-auto flex shrink-0 items-center gap-3 rounded-[4px] border border-ink/10 bg-cream/90 p-2.5 pr-4 backdrop-blur">
                    <img src={qr} alt={`QR code that opens the ${menu.name} menu`} className="h-16 w-16" />
                    <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                      Scan with
                      <br />
                      your phone
                    </span>
                  </div>
                )}
              </div>

              {/* taste + actions */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-8">
                <div className="w-72">
                  <p className="pointer-events-none max-w-xs text-sm leading-relaxed text-ink/70">{dish.description}</p>
                  <div className="mt-4 grid grid-cols-5 gap-2">
                    {Object.entries(dish.taste).map(([axis, v]) => (
                      <div key={axis}>
                        <div className="h-1 overflow-hidden rounded-full bg-line">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: AXIS_COLOURS[axis] }}
                            animate={{ width: `${(v / 5) * 100}%` }}
                            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                          />
                        </div>
                        <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">{axis}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-3">
                  <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    <Move3d className="h-3.5 w-3.5" /> {touch ? 'Drag to turn · pinch to zoom' : 'Drag to turn · scroll to zoom'}
                  </span>
                  <Link to={`/menu/${slug}`} className="btn-ghost bg-cream">
                    Open full menu <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* dish rail: pick any dish without using the phone */}
            <div className="flex gap-2 overflow-x-auto pb-1" role="listbox" aria-label={`${menu.name} dishes`} data-lenis-prevent>
              {menu.items
                .filter((it) => it.model)
                .map((it) => {
                  const on = it.id === dish.id;
                  return (
                    <button
                      key={it.id}
                      role="option"
                      aria-selected={on}
                      onClick={() => setDish(it)}
                      onMouseEnter={() => preloadModel(it.model!)}
                      className={`group flex shrink-0 items-center gap-2.5 rounded-[4px] border py-1.5 pl-1.5 pr-4 text-left transition-all duration-300 ${
                        on ? 'border-ink bg-ink text-cream' : 'border-ink/10 bg-cream hover:-translate-y-0.5 hover:border-ink/40'
                      }`}
                    >
                      <img src={thumbUrl(it.model)!} alt="" width={44} height={44} loading="lazy" className={`h-11 w-11 rounded-[3px] object-contain ${on ? 'bg-cream/10' : 'bg-sand'}`} />
                      <span className="whitespace-nowrap text-[13px] font-semibold">{it.name}</span>
                    </button>
                  );
                })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
