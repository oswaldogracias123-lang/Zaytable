import { ArrowUpRight } from 'lucide-react';
import { MODEL_CREDITS } from '@shared/menus.js';
import { CONTACT } from '../lib/plans';
import { BROCHURE_PDF } from '../lib/qrDemos';

export function Footer() {
  return (
    <footer className="overflow-hidden bg-ink text-cream">
      <div className="wrap pt-16">
        <div className="grid gap-10 border-b border-cream/10 pb-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <p className="display text-4xl sm:text-5xl">
            Better menus,
            <br />
            <span className="serif-i text-[#F6C9C0]">fuller</span> tables.
          </p>
          <nav aria-label="Footer" className="flex flex-col gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cream/70">
            {[
              ['#work', 'Work'],
              ['#demo', 'Live menu'],
              ['#scan', 'Order demo'],
              ['#how', 'Process'],
              ['#pricing', 'Pricing'],
              ['#faq', 'Questions'],
            ].map(([h, l]) => (
              <a key={h} href={h} className="link-draw w-fit py-3 hover:text-cream">
                {l}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cream/70">
            <a href={`mailto:${CONTACT.email}`} className="link-draw inline-flex w-fit items-center gap-1.5 py-3 hover:text-cream">
              {CONTACT.email} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="link-draw inline-flex w-fit items-center gap-1.5 py-3 hover:text-cream">
              WhatsApp {CONTACT.whatsappNumber} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a href={CONTACT.phoneHref} className="link-draw inline-flex w-fit items-center gap-1.5 py-3 hover:text-cream">
              Call {CONTACT.phone}
            </a>
            <a href={BROCHURE_PDF} download className="link-draw inline-flex w-fit items-center gap-1.5 py-3 hover:text-cream">
              Brochure (PDF) <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <span className="py-1">Mumbai · All of India</span>
          </div>
        </div>
        <p aria-hidden className="display select-none whitespace-nowrap pt-6 text-center text-[13.4vw] leading-[0.78] tracking-[-0.05em] text-cream/95 lg:text-[12.4vw] 2xl:text-[170px]">
          ZAYTABLE<span className="text-burgundy">.</span>
        </p>
        <div className="flex flex-col justify-between gap-2 py-6 font-mono text-[10px] uppercase tracking-[0.16em] text-cream/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Zaytable. Made in India.</p>
          <p className="max-w-2xl sm:text-right">3D dishes: {MODEL_CREDITS.map(([w, a]) => `${w} by ${a}`).join(', ')} (photo scans, CC BY 4.0, via Sketchfab)</p>
        </div>
      </div>
    </footer>
  );
}
