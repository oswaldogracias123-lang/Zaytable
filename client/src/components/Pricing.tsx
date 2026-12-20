import { Check } from 'lucide-react';
import { Label } from './Motion';
import { PLANS, PLANS_NOTE } from '../lib/plans';

export function Pricing() {
  return (
    <section id="pricing" className="flex min-h-[100svh] items-center py-24" aria-labelledby="pricing-title">
      <div className="wrap">
        <div className="max-w-2xl">
          <Label n="07">Pricing</Label>
          <h2 id="pricing-title" className="display mt-6 text-[40px] sm:text-[56px] lg:text-[64px]">
            One setup fee, then a <span className="serif-i text-burgundy">small</span> monthly plan.
          </h2>
          <p className="mt-5 text-muted">Cloud hosting, maintenance and menu updates included. Zero commission on your orders.</p>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`lift flex flex-col rounded-4xl border p-7 ${p.featured ? 'border-burgundy bg-burgundy text-cream' : 'border-line bg-white/70'}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-black uppercase">{p.name}</h3>
                {p.featured && <span className="rounded-[2px] bg-cream px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-burgundy">Most popular</span>}
              </div>
              <p className={`mt-1 text-sm ${p.featured ? 'text-cream/70' : 'text-muted'}`}>{p.for}</p>
              <p className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-5xl font-black">{p.setup}</span>
                <span className={`text-sm ${p.featured ? 'text-cream/70' : 'text-muted'}`}>one-time setup</span>
              </p>
              <p className={`mt-1 text-sm ${p.featured ? 'text-cream/80' : 'text-ink/70'}`}>
                then <b className="font-bold">{p.monthly} / month</b> for maintenance and updates
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check className={`mt-0.5 h-4 w-4 shrink-0 ${p.featured ? 'text-[#F6C9C0]' : 'text-burgundy'}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`btn mt-8 w-full ${p.featured ? 'bg-cream text-burgundy hover:-translate-y-0.5 hover:bg-white' : 'border border-ink/15 hover:-translate-y-0.5 hover:border-burgundy/40 hover:bg-white'}`}
              >
                Choose {p.name}
              </a>
            </div>
          ))}
        </div>
        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{PLANS_NOTE}</p>
      </div>
    </section>
  );
}
