import { lazy, Suspense, useCallback, useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { inr } from '../lib/api';
import { HERO_DISHES } from '../three/heroDishes';
import { InView } from '../three/InView';
import { thumbUrl } from '../three/thumbs';

const HeroScene = lazy(() => import('../three/HeroScene'));

export function Hero() {
  const [index, setIndex] = useState(0);
  const dish = HERO_DISHES[index];
  const [ready, setReady] = useState(-1);
  const next = () => setIndex((i) => (i + 1) % HERO_DISHES.length);
  const onReady = useCallback((i: number) => setReady(i), []);

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[72px]" aria-labelledby="hero-title">
      {/* meta row */}
      <div className="wrap enter enter-1 relative z-20 grid grid-cols-2 gap-2 py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted md:grid-cols-3">
        <span>QR menu studio<span className="hidden sm:inline"> · Mumbai</span></span>
        <span className="hidden text-center md:block">01 Menus · 02 3D dishes · 03 QR cards</span>
        <span className="flex items-center justify-end gap-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-burgundy" /> Taking <span className="hidden sm:inline">new </span>restaurants
        </span>
      </div>

      {/* giant wordmark */}
      <div aria-hidden className="relative z-0 select-none px-3 sm:px-6">
        <div className="overflow-hidden">
          <p className="rise display whitespace-nowrap text-center text-[14.6vw] leading-[0.8] tracking-[-0.05em] text-ink">
            ZAYTABLE
          </p>
        </div>
      </div>

      {/* the 3D plate sits in front of the wordmark */}
      <div className="enter enter-2 absolute inset-x-0 top-[140px] z-10 h-[320px] sm:bottom-0 sm:top-[10%] sm:h-auto">
        {/* still of the dish, shown at once and faded out when the 3D model is on screen */}
        <img
          src={thumbUrl(dish.model)!}
          alt=""
          aria-hidden
          fetchPriority="high"
          className={`pointer-events-none absolute left-1/2 top-[48%] w-[62%] max-w-[300px] -translate-x-1/2 -translate-y-1/2 object-contain transition-opacity duration-700 sm:left-[61%] sm:top-[52%] sm:w-[34%] sm:max-w-[520px] ${
            ready === index ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <InView className="h-full w-full">
          <Suspense fallback={null}>
            <HeroScene index={index} onNext={next} onReady={onReady} />
          </Suspense>
        </InView>
      </div>

      <div className="min-h-[290px] flex-1 sm:min-h-0" />

      {/* bottom row */}
      <div className="wrap pointer-events-none relative z-20 grid gap-8 pb-10 sm:pt-[34vw] lg:grid-cols-[1.1fr_1fr] lg:items-end lg:pt-0">
        <div className="pointer-events-auto">
          <p className="enter enter-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            <span className="h-2 w-2 bg-burgundy" /> Scan · Browse · Turn in 3D · Order
          </p>
          <h1 id="hero-title" className="enter enter-3 display mt-4 text-[44px] sm:text-[60px] lg:text-[72px]">
            Menus guests
            <br />
            <span className="serif-i text-burgundy">love</span> to scan.
          </h1>
          <p className="enter enter-4 mt-5 max-w-md text-[15px] leading-relaxed text-muted sm:text-base">
            Branded QR table cards and a menu that opens in the browser, with real 3D dishes guests can turn before they order. No
            app to download.
          </p>
        </div>
        <div className="enter enter-4 pointer-events-auto flex flex-col items-stretch gap-4 sm:flex-row sm:items-end sm:justify-between lg:flex-col lg:items-end">
          <button
            onClick={next}
            className="lift group flex items-center gap-3 rounded-[3px] border border-line bg-cream/90 py-2 pl-4 pr-2 text-left backdrop-blur"
          >
            <span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">On the plate · tap to change</span>
              <span className="block text-sm font-bold">
                {dish.name} · {inr(dish.price)}
              </span>
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-[2px] bg-ink text-cream transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </button>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn-primary">
              Book a free demo <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href="#demo" className="btn-ghost">
              Try the live menu <ArrowDownRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
