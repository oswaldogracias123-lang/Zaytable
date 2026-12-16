import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Label } from './Motion';
import { Link } from 'react-router-dom';
import { Leaf, Shuffle, Sparkles } from 'lucide-react';
import type { Profile, RankedDish, Taste } from '@shared/index';
import { askTasteBud, inr } from '../lib/api';
import { AXIS_COLOURS } from '../lib/taste';
import { InView } from '../three/InView';
import { DishThumb, VegMark } from './MenuApp';

const TasteBudScene = lazy(() => import('../three/TasteBudScene'));

const AXES: { key: keyof Taste; label: string; low: string; high: string }[] = [
  { key: 'spice', label: 'Spice', low: 'Gentle', high: 'Fire' },
  { key: 'sweet', label: 'Sweet', low: 'Savoury', high: 'Dessert' },
  { key: 'tangy', label: 'Tangy', low: 'Mellow', high: 'Zingy' },
  { key: 'rich', label: 'Rich', low: 'Light', high: 'Indulgent' },
  { key: 'fresh', label: 'Fresh', low: 'Warm', high: 'Crisp' },
];

export function TasteBud() {
  const [profile, setProfile] = useState<Profile>({ spice: 2, sweet: 3, tangy: 2, rich: 3, fresh: 2, vegOnly: false });
  const [result, setResult] = useState<{ name: string; matches: RankedDish[] } | null>(null);
  const [pick, setPick] = useState(0);
  const [excited, setExcited] = useState(0);
  const t0 = useRef(performance.now());

  // Re-match as the sliders move (debounced).
  useEffect(() => {
    const id = setTimeout(() => {
      askTasteBud(profile).then((r) => {
        setResult(r);
        setPick(0);
        setExcited((performance.now() - t0.current) / 1000);
      });
    }, 250);
    return () => clearTimeout(id);
  }, [profile]);

  const set = (k: keyof Profile, v: number | boolean) => setProfile((p) => ({ ...p, [k]: v }));
  const surprise = () =>
    setProfile((p) => ({
      ...p,
      spice: Math.round(Math.random() * 5),
      sweet: Math.round(Math.random() * 5),
      tangy: Math.round(Math.random() * 5),
      rich: Math.round(Math.random() * 5),
      fresh: Math.round(Math.random() * 5),
    }));

  const chosen = result?.matches[pick];

  return (
    <section id="tastebud" className="flex min-h-[100svh] items-center py-24" aria-labelledby="bud-title">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <div className="relative h-[360px] overflow-hidden rounded-4xl bg-gradient-to-b from-burgundy-tint to-sand sm:h-[460px]">
            <InView className="h-full w-full">
              <Suspense fallback={null}>
                <TasteBudScene profile={profile} dishModel={chosen?.model} excited={excited} />
              </Suspense>
            </InView>
            {result && (
              <p className="absolute left-5 top-5 rounded-[3px] bg-white/90 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] backdrop-blur">
                <Sparkles className="mr-1.5 inline h-4 w-4 text-burgundy" />
                {result.name}
              </p>
            )}
          </div>
          <ol className="mt-4 grid gap-3 sm:grid-cols-3">
            {result?.matches.map((d, i) => (
              <li key={d.id}>
                <button
                  onClick={() => setPick(i)}
                  aria-pressed={i === pick}
                  className={`lift flex w-full items-center gap-3 rounded-[4px] border p-2.5 text-left sm:flex-col sm:items-start ${
                    i === pick ? 'border-burgundy bg-white' : 'border-line bg-white/60'
                  }`}
                >
                  <DishThumb item={d} className="h-16 w-16 shrink-0 sm:h-24 sm:w-full" />
                  <span className="min-w-0 px-1">
                    <span className="flex items-center gap-1.5 text-[11px] font-bold text-burgundy">
                      {d.match}% match <VegMark veg={d.veg} />
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-bold">{d.name}</span>
                    <span className="block truncate text-xs text-muted">
                      {d.restaurant} · {inr(d.price)}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="order-1 lg:order-2">
          <Label n="04">Taste Bud</Label>
          <h2 id="bud-title" className="display mt-6 text-[40px] sm:text-[56px] lg:text-[64px]">
            Meet Bud. Tell it what you <span className="serif-i text-burgundy">crave.</span>
          </h2>
          <p className="mt-5 max-w-md text-muted">
            A dish matcher built into every Zaytable menu. Guests set five sliders and Bud picks the three dishes that fit, so nobody
            stares at a long menu for ten minutes.
          </p>
          <div className="mt-8 space-y-5">
            {AXES.map((a) => {
              const v = profile[a.key];
              return (
                <div key={a.key}>
                  <div className="flex items-baseline justify-between text-sm">
                    <label htmlFor={`ax-${a.key}`} className="font-bold">
                      {a.label}
                    </label>
                    <span className="text-xs text-muted">
                      {a.low} — {a.high}
                    </span>
                  </div>
                  <input
                    id={`ax-${a.key}`}
                    type="range"
                    min={0}
                    max={5}
                    step={1}
                    value={v}
                    onChange={(e) => set(a.key, Number(e.target.value))}
                    className="taste mt-2"
                    style={{ ['--c' as string]: AXIS_COLOURS[a.key], ['--p' as string]: `${(v / 5) * 100}%` }}
                  />
                </div>
              );
            })}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => set('vegOnly', !profile.vegOnly)}
              aria-pressed={profile.vegOnly}
              className={`btn border ${profile.vegOnly ? 'border-leaf bg-leaf text-white' : 'border-line bg-white hover:border-leaf'}`}
            >
              <Leaf className="h-4 w-4" /> Vegetarian only
            </button>
            <button onClick={surprise} className="btn-ghost">
              <Shuffle className="h-4 w-4" /> Surprise me
            </button>
            {chosen && (
              <Link to={`/menu/${chosen.slug}`} className="btn-primary">
                See {chosen.restaurant}’s menu
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
