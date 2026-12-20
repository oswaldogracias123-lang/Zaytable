import { useEffect, useState } from 'react';
import { Check, Download, Printer } from 'lucide-react';
import { Logo } from '../components/Navbar';
import { QrCode } from '../components/QrCode';
import { PLANS } from '../lib/plans';
import { BROCHURE_PDF, MAIN_QR, TABLE_QRS } from '../lib/qrDemos';
import { thumbUrl } from '../three/thumbs';

const SITE = 'zaytable.vercel.app';

/** Two A4 pages: on screen as sheets, printed (or saved as PDF) edge to edge. */
export function BrochurePage() {
  // on phones and tablets, shrink the A4 sheets to fit the screen (print is unaffected)
  const [zoom, setZoom] = useState(1);
  useEffect(() => {
    document.title = 'Zaytable — Brochure';
    const fit = () => setZoom(Math.min(1, (document.documentElement.clientWidth - 24) / 794));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  return (
    <div className="brochure min-h-screen overflow-x-hidden bg-sand/70 py-10 print:overflow-visible print:bg-white print:py-0">
      {/* screen-only toolbar */}
      <div className="mx-auto mb-8 flex w-[210mm] max-w-full items-center justify-between gap-4 px-4 print:hidden">
        <a href="/" className="link-draw text-sm font-semibold">
          ← Back to site
        </a>
        <div className="flex gap-2">
          <button onClick={() => window.print()} className="btn-ghost bg-cream">
            <Printer className="h-4 w-4" /> Print
          </button>
          <a href={BROCHURE_PDF} download className="btn bg-ink text-cream hover:bg-burgundy">
            <Download className="h-4 w-4" /> Download PDF
          </a>
        </div>
      </div>

      <div className="sheets mx-auto flex flex-col items-center gap-10 print:gap-0" style={{ zoom }}>
        {/* ── page 1: what Zaytable is ─────────────────────────────── */}
        <section className="sheet relative flex flex-col bg-cream p-[14mm] text-ink">
          <header className="flex items-center justify-between border-b border-ink/15 pb-[5mm]">
            <Logo />
            <span className="font-mono text-[8pt] uppercase tracking-[0.16em] text-muted">QR menu studio · Mumbai</span>
          </header>

          <div className="mt-[10mm] grid grid-cols-[1.15fr_1fr] items-center gap-[6mm]">
            <div>
              <p className="font-mono text-[8pt] uppercase tracking-[0.16em] text-burgundy">Scan · Browse · Turn in 3D · Order</p>
              <h1 className="display mt-[4mm] text-[40pt] leading-[0.9]">
                Menus guests <span className="serif-i text-burgundy">love</span> to scan.
              </h1>
              <p className="mt-[5mm] text-[10.5pt] leading-relaxed text-ink/75">
                Zaytable designs QR menus for restaurants across India. Guests scan a card on the table and your menu opens in
                their browser, with real 3D dishes they can turn before they order. No app to download.
              </p>
            </div>
            <div className="relative aspect-square">
              <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle,#F4E4DF_0%,#F4E4DF_50%,transparent_72%)]" />
              <img src={thumbUrl('burger')!} alt="3D burger and fries from a Zaytable menu" className="relative h-full w-full object-contain" />
            </div>
          </div>

          <dl className="mt-[8mm] grid grid-cols-3 border-y border-ink/15">
            {[
              ['~1 s', 'Menu opens'],
              ['0', 'Apps to install'],
              ['7 days', 'Card to table'],
            ].map(([v, k], i) => (
              <div key={k} className={`py-[4mm] ${i ? 'border-l border-ink/15 pl-[5mm]' : ''}`}>
                <dt className="font-mono text-[7.5pt] uppercase tracking-[0.14em] text-muted">{k}</dt>
                <dd className="font-display text-[22pt] font-black leading-none">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-[8mm] grid grid-cols-2 gap-[6mm]">
            <div>
              <h2 className="font-display text-[13pt] font-black uppercase">What you get</h2>
              <ul className="mt-[3mm] space-y-[2mm] text-[9.5pt]">
                {[
                  'A menu site in your colours, on your own link',
                  'Branded QR table cards and acrylic stands',
                  '3D models of your signature dishes',
                  'Veg marks, spice filters, English and Hindi',
                  'Price and dish changes the same day',
                ].map((f) => (
                  <li key={f} className="flex gap-[2mm]">
                    <Check className="mt-[0.5mm] h-[3.6mm] w-[3.6mm] shrink-0 text-burgundy" /> {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-[13pt] font-black uppercase">How it works</h2>
              <ol className="mt-[3mm] space-y-[2.5mm] text-[9.5pt]">
                {[
                  ['We shoot and design', 'Dish photos, 3D for your signatures, your colours and fonts.'],
                  ['Cards land on tables', 'Acrylic or card stands with your QR, one for every table.'],
                  ['Change it any time', 'New price or a sold-out dish? Tell us on WhatsApp.'],
                ].map(([t, d], i) => (
                  <li key={t} className="flex gap-[3mm]">
                    <span className="font-mono text-[8pt] text-burgundy">0{i + 1}</span>
                    <span>
                      <b className="font-semibold">{t}.</b> <span className="text-ink/70">{d}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-[8mm] grid flex-1 grid-cols-3 gap-[3mm]">
            {['fine-dining', 'indian-kitchen', 'artisan-bakery'].map((n) => (
              <img key={n} src={`/images/${n}-800.webp`} alt="" className="h-full min-h-0 w-full rounded-[3mm] object-cover" />
            ))}
          </div>

          <div className="grid grid-cols-3 gap-[3mm] pt-[4mm]">
            {PLANS.map((p) => (
              <div key={p.name} className={`rounded-[3mm] border p-[4mm] ${p.featured ? 'border-burgundy bg-burgundy text-cream' : 'border-ink/15 bg-white/60'}`}>
                <p className="font-display text-[11pt] font-black uppercase">{p.name}</p>
                <p className="mt-[2mm] font-display text-[18pt] font-black leading-none">
                  {p.monthly}
                  {p.monthly.startsWith('₹') && <span className="ml-1 font-sans text-[8pt] font-normal opacity-70">/ month</span>}
                </p>
                <p className="mt-[1mm] text-[7.5pt] opacity-70">+ {p.setup} setup · {p.for}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── page 2: scan the demo ─────────────────────────────────── */}
        <section className="sheet relative flex flex-col bg-burgundy p-[14mm] text-cream">
          <header className="flex items-center justify-between border-b border-cream/20 pb-[5mm]">
            <Logo light />
            <span className="font-mono text-[8pt] uppercase tracking-[0.16em] text-cream/60">Order demo · scan with your camera</span>
          </header>

          <h2 className="display mt-[10mm] text-[40pt] leading-[0.9]">
            One QR. <span className="serif-i text-[#F6C9C0]">Every</span> table.
          </h2>
          <p className="mt-[4mm] max-w-[140mm] text-[10.5pt] leading-relaxed text-cream/75">
            Point your phone camera at a code and order like a guest. Each table has its own code, so every order reaches the
            kitchen marked with its table.
          </p>

          <div className="mt-[9mm] grid grid-cols-[1fr_1.05fr] gap-[6mm]">
            <div className="flex flex-col rounded-[4mm] bg-cream p-[6mm] text-ink">
              <p className="font-mono text-[8pt] uppercase tracking-[0.16em] text-burgundy">{MAIN_QR.label}</p>
              <p className="display mt-[2mm] text-[20pt]">Start the demo</p>
              <QrCode value={MAIN_QR.url} label="Main QR code: opens the table-ordering demo" className="mt-[5mm] w-full" />
              <p className="mt-[3mm] text-[8.5pt] text-ink/70">Browse, add dishes, place an order and track it.</p>
            </div>
            <div className="grid grid-cols-2 gap-[4mm]">
              {TABLE_QRS.map((t) => (
                <div key={t.id} className="flex flex-col rounded-[3mm] bg-cream p-[3.5mm] text-ink">
                  <QrCode value={t.url} label={`QR code for ${t.label} of the ordering demo`} />
                  <p className="mt-[2mm] flex items-baseline justify-between">
                    <span className="font-display text-[11pt] font-black uppercase">{t.label}</span>
                    <span className="font-mono text-[7pt] uppercase tracking-[0.14em] text-muted">{t.table}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-[9mm] grid grid-cols-3 gap-[5mm] border-t border-cream/20 pt-[6mm] text-[9pt]">
            {[
              ['01', 'Scan', 'Open your camera and point it at a code. No app needed.'],
              ['02', 'Order', 'Pick dishes, filter veg or spice, and send the order.'],
              ['03', 'Track', 'Follow it to the table and ask for the bill from your phone.'],
            ].map(([n, t, d]) => (
              <div key={n}>
                <p className="font-mono text-[8pt] text-[#F6C9C0]">{n}</p>
                <p className="mt-[1mm] font-display text-[13pt] font-black uppercase">{t}</p>
                <p className="mt-[1mm] text-cream/70">{d}</p>
              </div>
            ))}
          </div>

          <footer className="mt-auto flex items-end justify-between gap-[6mm] pt-[8mm]">
            <div>
              <p className="display text-[22pt] leading-none">
                Let’s put your menu on <span className="serif-i text-[#F6C9C0]">every</span> table.
              </p>
              <p className="mt-[3mm] font-mono text-[8.5pt] uppercase tracking-[0.14em] text-cream/75">
                hello@zaytable.example · {SITE} · Mumbai
              </p>
            </div>
            <div className="w-[26mm] shrink-0 rounded-[2mm] bg-cream p-[1.5mm]">
              <QrCode value={`https://${SITE}`} label={`QR code for ${SITE}`} />
            </div>
          </footer>
        </section>
      </div>
    </div>
  );
}
