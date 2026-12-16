import { lazy, Suspense, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { ArrowRight, Camera, Printer, RefreshCw } from 'lucide-react';
import { Label } from './Motion';
import { InView } from '../three/InView';
import { BURGER_LAYERS } from '../three/burgerLayers';

const BurgerScene = lazy(() => import('../three/BurgerScene'));

const STEPS = [
  { icon: Camera, n: '01', t: 'We shoot and design', d: 'Dish photographs, 3D for your signatures, your colours and fonts. You approve a preview link.' },
  { icon: Printer, n: '02', t: 'Cards land on tables', d: 'Branded acrylic or card stands with your QR, one for every table, delivered to your door.' },
  { icon: RefreshCw, n: '03', t: 'Change it any time', d: 'New price, sold-out dish, festive special: tell us on WhatsApp and it’s live the same day.' },
];

/** Pinned for a few screens: as you scroll, the burger builds layer by layer and the steps light up in turn. */
export function HowItWorks() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [p, setP] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', (v) => setP(v));

  const layer = Math.min(BURGER_LAYERS.length, Math.floor((p / 0.85) * BURGER_LAYERS.length + 0.4));
  const step = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;

  return (
    <section id="how" ref={ref} className="relative h-[260vh]" aria-labelledby="how-title">
      <div className="sticky top-0 flex h-[100svh] items-center py-6 pt-[84px]">
        <div className="wrap h-full">
          <div className="relative grid h-full grid-rows-[auto_1fr] content-start lg:content-stretch overflow-hidden rounded-4xl bg-burgundy text-cream lg:grid-cols-[1fr_1.05fr] lg:grid-rows-1">
            <div className="relative z-10 flex flex-col justify-center p-6 pt-2 sm:p-12 lg:p-14">
              <Label n="05" light>
                Process
              </Label>
              <h2 id="how-title" className="display mt-4 text-[27px] sm:mt-5 sm:text-[52px] lg:text-[60px]">
                From your kitchen to every table in <span className="serif-i text-[#F6C9C0]">seven days.</span>
              </h2>
              <ol className="mt-5 space-y-1 sm:mt-8 sm:space-y-2">
                {STEPS.map(({ icon: Icon, n, t, d }, i) => {
                  const on = i === step;
                  return (
                    <li
                      key={n}
                      className={`flex gap-4 rounded-[4px] border p-3 transition-all sm:p-4 duration-500 ${
                        on ? 'border-cream/25 bg-cream/10' : 'border-transparent opacity-50'
                      }`}
                    >
                      <span className={`grid h-9 w-9 shrink-0 sm:h-11 sm:w-11 place-items-center rounded-[3px] transition-colors duration-500 ${on ? 'bg-cream text-burgundy' : 'bg-cream/10'}`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono text-[11px] text-cream/50">{n}</p>
                        <h3 className="font-display text-[15px] font-black uppercase sm:text-xl">{t}</h3>
                        <p className={`overflow-hidden text-sm leading-relaxed text-cream/75 transition-all duration-500 ${on ? 'mt-1 max-h-24' : 'max-h-0'}`}>{d}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
              <a href="#contact" className="btn mt-8 hidden w-fit bg-cream text-burgundy sm:inline-flex hover:-translate-y-0.5 hover:bg-white">
                Start my menu <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="relative order-first h-[30svh] lg:order-none lg:h-auto">
              <div aria-hidden className="absolute inset-[12%] rounded-full bg-burgundy-deep/60" />
              <InView className="absolute inset-0">
                <Suspense fallback={null}>
                  <BurgerScene progress={scrollYProgress} />
                </Suspense>
              </InView>
              {/* layer counter */}
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between font-mono text-[11px] uppercase tracking-[0.16em]">
                <span className="text-cream/60">
                  Layer {String(layer).padStart(2, '0')} / {String(BURGER_LAYERS.length).padStart(2, '0')}
                </span>
                <span className="display text-2xl normal-case text-cream">{layer ? BURGER_LAYERS[layer - 1] : 'Scroll to build'}</span>
              </div>
              <div className="absolute bottom-0 left-0 h-1 bg-[#F6C9C0] transition-[width] duration-200" style={{ width: `${Math.min(1, p / 0.85) * 100}%` }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
