import { lazy, Suspense } from 'react';
import { Label } from './Motion';
import { ArrowRight, Camera, Printer, RefreshCw } from 'lucide-react';
import { InView } from '../three/InView';

const QrStandScene = lazy(() => import('../three/QrStandScene'));

const STEPS = [
  { icon: Camera, n: '01', t: 'We shoot and design', d: 'Dish photographs, 3D for your signatures, your colours and fonts. You approve a preview link.' },
  { icon: Printer, n: '02', t: 'Cards land on tables', d: 'Branded acrylic or card stands with your QR, one for every table, delivered to your door.' },
  { icon: RefreshCw, n: '03', t: 'Change it any time', d: 'New price, sold-out dish, festive special: tell us on WhatsApp and it’s live the same day.' },
];

export function HowItWorks() {
  return (
    <section id="how" className="flex min-h-[100svh] items-center py-16" aria-labelledby="how-title">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-4xl bg-burgundy text-cream">
          <div className="grid items-center lg:grid-cols-[1.1fr_1fr]">
            <div className="p-8 sm:p-12 lg:p-16">
              <Label n="05" light>Process</Label>
              <h2 id="how-title" className="display mt-6 text-[40px] sm:text-[56px] lg:text-[64px]">
                From your kitchen to every table in <span className="serif-i text-[#F6C9C0]">seven days.</span>
              </h2>
              <ol className="mt-10 space-y-7">
                {STEPS.map(({ icon: Icon, n, t, d }) => (
                  <li key={n} className="flex gap-5">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[3px] bg-cream/10">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] text-cream/50">{n}</p>
                      <h3 className="font-display text-xl font-black uppercase">{t}</h3>
                      <p className="mt-1 max-w-sm text-sm leading-relaxed text-cream/70">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <a href="#contact" className="btn mt-10 bg-cream text-burgundy hover:-translate-y-0.5 hover:bg-white">
                Start my menu
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <InView className="h-[380px] sm:h-[480px] lg:h-[620px]">
              <Suspense fallback={null}>
                <QrStandScene />
              </Suspense>
            </InView>
          </div>
        </div>
      </div>
    </section>
  );
}
