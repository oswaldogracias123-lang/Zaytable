import { photo } from '../lib/photo';
import { lazy, Suspense, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Flame, Leaf, Minus, Plus, Search, ShoppingBag, Star, X, Rotate3d } from 'lucide-react';
import type { Menu, MenuItem } from '@shared/index';
import { inr } from '../lib/api';
import { useThumb } from '../three/thumbs';
import { AXIS_COLOURS } from '../lib/taste';

const DishViewer = lazy(() => import('../three/DishViewer'));

export function VegMark({ veg }: { veg: boolean }) {
  return (
    <span
      title={veg ? 'Vegetarian' : 'Non-vegetarian'}
      className={`grid h-4 w-4 shrink-0 place-items-center rounded-[3px] border-[1.5px] ${veg ? 'border-leaf' : 'border-burgundy'}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${veg ? 'bg-leaf' : 'bg-burgundy'}`} />
    </span>
  );
}

export function DishThumb({ item, className = '' }: { item: Pick<MenuItem, 'model' | 'name'>; className?: string }) {
  const url = useThumb(item.model);
  return (
    <div className={`relative grid place-items-center overflow-hidden rounded-2xl bg-sand ${className}`}>
      {url ? (
        <img src={url} alt={item.name} width={240} height={240} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-contain p-1" draggable={false} />
      ) : (
        <span className="font-serif text-3xl italic text-burgundy/70">{item.name.charAt(0)}</span>
      )}
      {item.model && (
        <span className="absolute bottom-1.5 right-1.5 grid h-5 w-5 place-items-center rounded-full bg-white/90 text-burgundy">
          <Rotate3d className="h-3 w-3" />
        </span>
      )}
    </div>
  );
}

type Picks = Record<string, number>;

export function MenuApp({
  menu,
  mode = 'page',
  onPeek,
  flat3d = false,
}: {
  menu: Menu;
  mode?: 'phone' | 'page';
  /** Called when a dish is hovered or opened (the homepage demo shows it large beside the phone). */
  onPeek?: (item: MenuItem) => void;
  /** Show a still picture in the dish sheet instead of a live 3D view. */
  flat3d?: boolean;
}) {
  const [cat, setCat] = useState<string>('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<MenuItem | null>(null);
  const [picks, setPicks] = useState<Picks>({});
  const [showPicks, setShowPicks] = useState(false);
  const phone = mode === 'phone';
  const openItem = (item: MenuItem) => {
    setOpen(item);
    onPeek?.(item);
  };
  const layer = phone ? 'absolute' : 'fixed';

  const items = useMemo(
    () =>
      menu.items.filter(
        (i) =>
          (cat === 'All' || i.category === cat) &&
          (!vegOnly || i.veg) &&
          (!q || `${i.name} ${i.description}`.toLowerCase().includes(q.toLowerCase()))
      ),
    [menu, cat, vegOnly, q]
  );

  const count = Object.values(picks).reduce((a, b) => a + b, 0);
  const total = Object.entries(picks).reduce((s, [id, n]) => s + (menu.items.find((i) => i.id === id)?.price ?? 0) * n, 0);
  const change = (id: string, d: number) =>
    setPicks((p) => {
      const n = Math.max(0, (p[id] ?? 0) + d);
      const next = { ...p, [id]: n };
      if (!n) delete next[id];
      return next;
    });

  return (
    <div className={`relative flex h-full flex-col bg-cream ${phone ? 'overflow-hidden' : 'min-h-screen'}`}>
      <div className={phone ? 'no-scrollbar flex-1 overflow-y-auto overscroll-contain pb-24' : 'pb-28'} data-lenis-prevent={phone || undefined}>
        {/* header */}
        <div className="relative h-40 overflow-hidden sm:h-48">
          <img {...photo(menu.cover, phone ? '360px' : '(min-width: 640px) 640px, 100vw')} alt={`${menu.name} interior`} className="h-full w-full object-cover" decoding="async" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4 text-cream">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cream/80">{menu.cuisine}</p>
            <h3 className="font-serif text-[34px] leading-none">{menu.name}</h3>
            <p className="mt-1 text-xs text-cream/80">
              {menu.district} · {menu.hours}
            </p>
          </div>
        </div>

        {/* search + veg */}
        <div className="flex items-center gap-2 px-4 pt-4">
          <label className="flex h-11 flex-1 items-center gap-2 rounded-full border border-line bg-white px-4">
            <Search className="h-4 w-4 text-muted" />
            <span className="sr-only">Search dishes</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search dishes"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted/70"
            />
          </label>
          <button
            onClick={() => setVegOnly((v) => !v)}
            aria-pressed={vegOnly}
            className={`flex h-11 items-center gap-1.5 rounded-full border px-3.5 text-xs font-bold transition-colors ${
              vegOnly ? 'border-leaf bg-leaf text-white' : 'border-line bg-white text-ink hover:border-leaf'
            }`}
          >
            <Leaf className="h-3.5 w-3.5" /> Veg
          </button>
        </div>

        {/* categories */}
        <div className="sticky top-0 z-10 bg-cream/95 backdrop-blur">
          <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-3">
            {['All', ...menu.categories].map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`chip hit ${c === cat ? 'border-burgundy bg-burgundy text-cream' : 'border-line bg-white text-ink hover:border-burgundy/40'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* items */}
        <ul className="space-y-2.5 px-4">
          {items.map((item) => (
            <li key={item.id} onMouseEnter={() => onPeek?.(item)}>
              <div className="flex w-full gap-3 rounded-3xl border border-line bg-white p-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-burgundy/30">
                <button onClick={() => openItem(item)} className="shrink-0" aria-label={`Open ${item.name}`}>
                  <DishThumb item={item} className="h-[86px] w-[86px]" />
                </button>
                <div className="min-w-0 flex-1 py-0.5">
                  <button onClick={() => openItem(item)} className="block w-full text-left">
                    <span className="flex items-center gap-1.5">
                      <VegMark veg={item.veg} />
                      {item.popular && (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-burgundy-tint px-1.5 py-0.5 text-[10px] font-bold text-burgundy">
                          <Star className="h-2.5 w-2.5 fill-current" /> Popular
                        </span>
                      )}
                    </span>
                    <span className="mt-1 block text-[15px] font-bold leading-tight">{item.name}</span>
                    <span className="mt-0.5 line-clamp-2 block text-xs leading-snug text-muted">{item.description}</span>
                  </button>
                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="text-sm font-bold">{inr(item.price)}</span>
                    <Stepper n={picks[item.id] ?? 0} onAdd={() => change(item.id, 1)} onRemove={() => change(item.id, -1)} name={item.name} />
                  </div>
                </div>
              </div>
            </li>
          ))}
          {!items.length && <li className="py-10 text-center text-sm text-muted">No dishes match. Try another filter.</li>}
        </ul>
      </div>

      {/* picks bar */}
      <AnimatePresence>
        {count > 0 && (
          <motion.div
            initial={{ y: 80 }}
            animate={{ y: 0 }}
            exit={{ y: 80 }}
            transition={{ type: 'spring', damping: 24, stiffness: 260 }}
            className={`${layer} inset-x-0 bottom-0 z-20 p-3`}
          >
            <button
              onClick={() => setShowPicks(true)}
              className={`flex w-full items-center justify-between rounded-full bg-burgundy px-5 py-3.5 text-cream shadow-xl ${phone ? '' : 'mx-auto max-w-xl'}`}
            >
              <span className="flex items-center gap-2 text-sm font-bold">
                <ShoppingBag className="h-4 w-4" /> {count} {count === 1 ? 'pick' : 'picks'}
              </span>
              <span className="text-sm font-bold">{inr(total)} · Show waiter</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* dish sheet */}
      <Sheet open={!!open} onClose={() => setOpen(null)} layer={layer} label={open?.name ?? 'Dish'}>
        {open && (
          <div>
            <div className="relative -mx-5 -mt-2 h-60 bg-gradient-to-b from-sand to-cream">
              {open.model && !flat3d ? (
                <Suspense
                  fallback={
                    <div className="grid h-full w-full place-items-center">
                      <span className="h-9 w-9 animate-spin rounded-full border-2 border-burgundy/15 border-t-burgundy" />
                    </div>
                  }
                >
                  <DishViewer model={open.model} />
                </Suspense>
              ) : (
                <DishThumb item={open} className="h-full w-full !rounded-none" />
              )}
              {open.model && !flat3d && (
                <span className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-muted">
                  Drag to turn the dish
                </span>
              )}
            </div>
            <div className="mt-4 flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <VegMark veg={open.veg} />
                  <span className="text-xs font-semibold text-muted">{open.category}</span>
                </div>
                <h4 className="mt-1 font-serif text-3xl leading-tight">{open.name}</h4>
              </div>
              <span className="pt-6 text-lg font-bold">{inr(open.price)}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">{open.description}</p>
            <div className="mt-4 grid grid-cols-5 gap-2">
              {Object.entries(open.taste).map(([axis, v]) => (
                <div key={axis}>
                  <div className="h-1.5 overflow-hidden rounded-full bg-line">
                    <div className="h-full rounded-full" style={{ width: `${(v / 5) * 100}%`, background: AXIS_COLOURS[axis] }} />
                  </div>
                  <p className="mt-1 text-[10px] font-semibold capitalize text-muted">
                    {axis === 'spice' && <Flame className="mr-0.5 inline h-2.5 w-2.5" />}
                    {axis}
                  </p>
                </div>
              ))}
            </div>
            <button
              onClick={() => {
                change(open.id, 1);
                setOpen(null);
              }}
              className="btn-primary mt-5 w-full"
            >
              Add to my picks · {inr(open.price)}
            </button>
          </div>
        )}
      </Sheet>

      {/* picks sheet */}
      <Sheet open={showPicks} onClose={() => setShowPicks(false)} layer={layer} label="My picks">
        <h4 className="font-serif text-3xl">My picks</h4>
        <p className="text-xs text-muted">Show this list to your server to place the order.</p>
        <ul className="mt-4 divide-y divide-line">
          {Object.entries(picks).map(([id, n]) => {
            const it = menu.items.find((i) => i.id === id)!;
            return (
              <li key={id} className="flex items-center gap-3 py-3">
                <DishThumb item={it} className="h-12 w-12 !rounded-xl" />
                <div className="flex-1">
                  <p className="text-sm font-bold">{it.name}</p>
                  <p className="text-xs text-muted">{inr(it.price)}</p>
                </div>
                <Stepper n={n} onAdd={() => change(id, 1)} onRemove={() => change(id, -1)} name={it.name} />
              </li>
            );
          })}
        </ul>
        <div className="mt-3 flex justify-between border-t border-line pt-3 text-sm font-bold">
          <span>Total before taxes</span>
          <span>{inr(total)}</span>
        </div>
      </Sheet>
    </div>
  );
}

function Stepper({ n, onAdd, onRemove, name }: { n: number; onAdd: () => void; onRemove: () => void; name: string }) {
  if (!n)
    return (
      <button
        onClick={onAdd}
        aria-label={`Add ${name}`}
        className="hit flex h-10 items-center gap-1 rounded-full border border-burgundy/30 px-4 text-xs font-bold text-burgundy transition-all hover:bg-burgundy hover:text-cream active:scale-95"
      >
        <Plus className="h-3.5 w-3.5" /> Add
      </button>
    );
  return (
    <div className="flex h-10 items-center rounded-full bg-burgundy text-cream">
      <button onClick={onRemove} aria-label={`Remove one ${name}`} className="hit grid h-10 w-10 place-items-center active:scale-90">
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="w-4 text-center text-xs font-bold">{n}</span>
      <button onClick={onAdd} aria-label={`Add one more ${name}`} className="hit grid h-10 w-10 place-items-center active:scale-90">
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function Sheet({
  open,
  onClose,
  children,
  layer,
  label,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  layer: string;
  label: string;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className={`${layer} inset-0 z-30 bg-ink/40`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-label={label}
            data-lenis-prevent
            className={`${layer} inset-x-0 bottom-0 z-40 mx-auto max-h-[88%] max-w-xl overflow-y-auto rounded-t-[28px] bg-cream px-5 pb-6 pt-2`}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
          >
            <div className="sticky top-0 z-10 flex justify-between bg-cream py-2">
              <span className="mx-auto mt-1 h-1 w-10 rounded-full bg-line" />
              <button onClick={onClose} aria-label="Close" className="absolute right-0 top-0 grid h-11 w-11 place-items-center rounded-full bg-white">
                <X className="h-4 w-4" />
              </button>
            </div>
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
