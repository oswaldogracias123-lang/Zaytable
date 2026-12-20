import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { Label } from './Motion';
import { CONTACT, FAQS } from '../lib/plans';

export function Faq() {
  return (
    <section id="faq" className="py-24 sm:py-32" aria-labelledby="faq-title">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <Label n="08">Questions</Label>
            <h2 id="faq-title" className="display mt-6 text-[40px] sm:text-[56px] lg:text-[64px]">
              Got <span className="serif-i text-burgundy">questions?</span>
            </h2>
          </div>
          <p className="max-w-md text-muted lg:justify-self-end">What restaurant and café owners ask before putting Zaytable on their tables.</p>
        </div>
        <dl className="mt-12 grid gap-px overflow-hidden rounded-4xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {FAQS.map((f) => (
            <div key={f.q} className="bg-cream p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-burgundy">{f.tag}</p>
              <dt className="mt-3 font-display text-xl font-black uppercase leading-tight">{f.q}</dt>
              <dd className="mt-3 text-[15px] leading-relaxed text-ink/70">{f.a}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-col gap-5 rounded-4xl bg-burgundy p-7 text-cream sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F6C9C0]">Risk-free taste test</p>
            <p className="display mt-2 text-3xl sm:text-4xl">Your custom demo in 48 hours.</p>
            <p className="mt-2 text-cream/75">Try five of your own signature dishes on your phone before you commit.</p>
          </div>
          <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="btn shrink-0 bg-cream text-burgundy hover:-translate-y-0.5 hover:bg-white">
            <MessageCircle className="h-4 w-4" /> Send your menu on WhatsApp <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
