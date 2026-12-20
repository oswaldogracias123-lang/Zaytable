import { lazy, Suspense, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { ArrowRight, Camera, Check, Printer, RefreshCw } from 'lucide-react';
import { Label } from './Motion';
import { InView } from '../three/InView';
import { BURGER_LAYERS } from '../three/burgerLayers';

const BurgerScene = lazy(() => import('../three/BurgerScene'));

const STEPS = [
  { icon: Camera, n: '01', t: 'We design and build', d: 'Share your menu PDF or a photo. We style your site, dish photos in 2D or 3D and categories, and send a live preview link.' },
  { icon: Printer, n: '02', t: 'Cards land on tables', d: 'QR table cards printed with your branding, acrylic or wood, delivered ready for every table.' },
  { icon: RefreshCw, n: '03', t: 'Change it any time', d: 'New price, sold-out dish, festive special: message us on WhatsApp or use your dashboard. Live the same day.' },
];

const N = BURGER_LAYERS.length;
/** Scroll progress at which layer i has landed (matches BurgerScene's timing). */
const landsAt = (i: number) => (i / N) * 0.8 + 0.8 / N + 0.05;

/**
 * Pinned for a couple of screens. The burger is always on screen: it starts as an exploded stack
 * and each layer drops into place as you scroll, while the three steps light up in turn.
 */
export function HowItWorks() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [p, setP] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', (v) => setP(v));

  const landed = BURGER_LAYERS.filter((_, i) => p >= landsAt(i)).length;
  const step = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
  const done = landed === N;

  return (
    <section id="how" ref={ref} className="relative h-[240vh] bg-burgundy text-cream" aria-labelledby="how-title">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden pt-[72px]">
        {/* soft light behind the burger */}
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-[52%] aspect-square h-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(246,201,192,0.18)_0%,transparent_65%)]" />

        <div className="wrap relative grid min-h-0 flex-1 grid-rows-[auto_1fr] gap-2 pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)_200px] lg:grid-rows-1 lg:gap-6 lg:pt-10">
          {/* title */}
          <div className="relative z-10 lg:pt-4">
            <Label n="06" light>
              Process
            </Label>
            <h2 id="how-title" className="display mt-4 text-[30px] sm:text-[48px] lg:mt-6 lg:text-[58px]">
              From your kitchen to every table in <span className="serif-i text-[#F6C9C0]">seven days.</span>
            </h2>
            <a href="#contact" className="btn mt-8 hidden w-fit bg-cream text-burgundy hover:-translate-y-0.5 hover:bg-white lg:inline-flex">
              Start my menu <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* burger */}
          <div className="relative min-h-[240px]">
            <InView className="absolute inset-0" margin="1500px 0px">
              <Suspense fallback={null}>
                <BurgerScene progress={scrollYProgress} />
              </Suspense>
            </InView>
            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.18em] text-cream/60 lg:hidden">
              {done ? 'Order up' : `Layer ${String(landed).padStart(2, '0')} / ${String(N).padStart(2, '0')}`}
            </span>
          </div>

          {/* layer checklist */}
          <ol className="hidden flex-col justify-center gap-2 lg:flex" aria-label="Burger layers">
            {[...BURGER_LAYERS].reverse().map((name) => {
              const i = BURGER_LAYERS.indexOf(name);
              const on = i < landed;
              return (
                <li
                  key={name}
                  className={`flex items-center justify-between border-b pb-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-500 ${
                    on ? 'border-cream/30 text-cream' : 'border-cream/10 text-cream/35'
                  }`}
                >
                  <span>
                    <span className="mr-2 text-cream/40">{String(i + 1).padStart(2, '0')}</span>
                    {name}
                  </span>
                  <span className={`grid h-4 w-4 place-items-center rounded-full transition-all duration-500 ${on ? 'scale-100 bg-cream text-burgundy' : 'scale-50 bg-cream/20'}`}>
                    {on && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                  </span>
                </li>
              );
            })}
            <p className={`mt-3 font-display text-2xl font-black uppercase transition-opacity duration-500 ${done ? 'opacity-100' : 'opacity-0'}`}>
              Order up.
            </p>
          </ol>
        </div>

        {/* steps */}
        <div className="wrap relative pb-6 sm:pb-8">
          <div className="h-px w-full bg-cream/15">
            <div className="h-px bg-[#F6C9C0] transition-[width] duration-150" style={{ width: `${Math.min(1, p / 0.95) * 100}%` }} />
          </div>
          <ol className="grid gap-4 pt-5 sm:grid-cols-3 sm:gap-8">
            {STEPS.map(({ icon: Icon, n, t, d }, i) => {
              const on = i === step;
              return (
                <li key={n} className={`${on ? '' : 'hidden sm:block'} transition-opacity duration-500 ${on ? 'opacity-100' : 'sm:opacity-40'}`}>
                  <p className="flex items-center gap-3">
                    <span className={`grid h-8 w-8 place-items-center rounded-[3px] transition-colors duration-500 ${on ? 'bg-cream text-burgundy' : 'bg-cream/10'}`}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[11px] text-cream/50">{n}</span>
                    <span className="font-display text-base font-black uppercase sm:text-lg">{t}</span>
                  </p>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-cream/75">{d}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
