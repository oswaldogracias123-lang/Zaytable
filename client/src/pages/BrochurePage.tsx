import { useEffect, useState, type ReactNode } from 'react';
import { Check, Download, Printer } from 'lucide-react';
import { Logo } from '../components/Navbar';
import { MARK_SVG } from '../components/brandMark';
import { QrCode } from '../components/QrCode';
import { WORK } from '../components/Work';
import { inr } from '../lib/api';
import { CONTACT, FAQS, PLANS, PLANS_NOTE, PROBLEMS } from '../lib/plans';
import { BROCHURE_PDF, MAIN_QR, TABLE_QRS, wakeDemo } from '../lib/qrDemos';

const SITE = 'zaytable.vercel.app';
const EMAIL = CONTACT.email;
const PINK = 'text-[#F6C9C0]';

// The brochure shows dishes as 2D photographs (print JPEGs in /brochure keep the PDF small).
// Photos from Wikimedia Commons under the licences credited on page 2; names match what is pictured.
const DISHES = [
  { id: 'burger', name: 'Classic Burger & Fries', price: 420 },
  { id: 'biryani', name: 'Hyderabadi Chicken Biryani', price: 480 },
  { id: 'samosa', name: 'Punjabi Samosa Pair', price: 180 },
  { id: 'pizza', name: 'Margherita Pizza', price: 460 },
  { id: 'prawns', name: 'Tandoori Prawns', price: 620 },
  { id: 'steak', name: 'Ribeye Steak & Chips', price: 1250 },
  { id: 'tart', name: 'Raspberry Tart', price: 320 },
  { id: 'croissant', name: 'Butter Croissant', price: 180 },
];
const PHOTO_CREDITS =
  'Dish photos via Wikimedia Commons: Horacio Cambeiro (CC BY-SA 3.0), Shivani shipra (CC BY-SA 4.0), Guilhem Vellut (CC BY 2.0), Stu Spivack (CC BY-SA 2.0), Goutamroykol (CC BY-SA 4.0), Socket0 (CC0), ChickenGrass (CC BY-SA 4.0), Herry Wibisono (CC0).';

/** One A4 sheet with the running header and folio. */
function Sheet({ n, dark = false, children, className = '' }: { n: number; dark?: boolean; children: ReactNode; className?: string }) {
  return (
    <section className={`sheet relative flex flex-col ${dark ? 'bg-burgundy text-cream' : 'bg-cream text-ink'} ${className}`}>
      {children}
      <footer
        className={`absolute inset-x-[14mm] bottom-[8mm] flex items-center justify-between font-mono text-[6.5pt] uppercase tracking-[0.18em] ${
          dark ? 'text-cream/50' : 'text-ink/40'
        }`}
      >
        <span className="flex items-center gap-[2mm]">
          <span className="block h-[4mm] w-[4mm]" dangerouslySetInnerHTML={{ __html: MARK_SVG }} />
          Zaytable · QR menu studio
        </span>
        <span>0{n} / 05</span>
      </footer>
    </section>
  );
}

function Kicker({ n, children, dark = false }: { n: string; children: ReactNode; dark?: boolean }) {
  return (
    <p className={`flex items-center gap-[3mm] font-mono text-[7.5pt] uppercase tracking-[0.18em] ${dark ? 'text-cream/60' : 'text-muted'}`}>
      <span className={dark ? PINK : 'text-burgundy'}>{n}</span>
      <span className={`h-px w-[8mm] ${dark ? 'bg-cream/30' : 'bg-ink/25'}`} />
      {children}
    </p>
  );
}

/** Five A4 pages: on screen as sheets, printed (or saved as PDF) edge to edge. */
export function BrochurePage() {
  // on phones and tablets, shrink the A4 sheets to fit the screen (print is unaffected)
  const [zoom, setZoom] = useState(1);
  useEffect(() => {
    document.title = 'Zaytable — Brochure';
    wakeDemo();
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
        {/* ── 01 · cover ───────────────────────────────────────────── */}
        <section className="sheet relative flex flex-col bg-ink text-cream">
          <div className="relative h-[178mm] overflow-hidden">
            <img src="/brochure/cover.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute -inset-px bg-gradient-to-b from-ink/70 via-ink/10 to-ink" />
            <div className="absolute inset-x-0 -bottom-px h-[3mm] bg-ink" />
            <div className="relative flex items-center justify-between p-[14mm]">
              <Logo light />
              <span className="font-mono text-[7.5pt] uppercase tracking-[0.18em] text-cream/80">QR menu studio · Mumbai</span>
            </div>
            <p className="display absolute inset-x-0 bottom-[2mm] select-none text-center text-[86pt] leading-[0.8] tracking-[-0.05em]">
              ZAYTABLE<span className="text-burgundy">.</span>
            </p>
          </div>

          <div className="relative flex flex-1 flex-col px-[14mm] pb-[14mm] pt-[9mm]">
            <p className={`font-mono text-[7.5pt] uppercase tracking-[0.18em] ${PINK}`}>Scan · Browse · Turn in 3D · Order</p>
            <h1 className="display mt-[4mm] max-w-[115mm] text-[38pt] leading-[0.9]">
              Menus guests <span className="serif-i text-[#F6C9C0]">love</span> to scan.
            </h1>
            <p className="mt-[5mm] max-w-[112mm] text-[10.5pt] leading-relaxed text-cream/75">
              QR digital menus for restaurants across India. Guests scan a card on the table and your menu opens in their
              browser, with dish photos or 3D models they can turn before they order.
            </p>

            <div className="mt-auto flex items-end justify-between gap-[8mm] border-t border-cream/15 pt-[6mm]">
              <dl className="grid grid-cols-4 gap-[6mm]">
                {[
                  ['~1 s', 'Menu opens'],
                  ['0', 'Apps to install'],
                  ['7 days', 'Card to table'],
                  ['0%', 'Commission'],
                ].map(([v, k]) => (
                  <div key={k}>
                    <dd className="font-display text-[20pt] font-black leading-none">{v}</dd>
                    <dt className="mt-[1.5mm] font-mono text-[6.5pt] uppercase tracking-[0.16em] text-cream/55">{k}</dt>
                  </div>
                ))}
              </dl>
              <div className="flex items-center gap-[3mm]">
                <span className="text-right font-mono text-[6.5pt] uppercase leading-relaxed tracking-[0.16em] text-cream/70">
                  Scan to
                  <br />
                  try the demo
                </span>
                <div className="w-[24mm] rounded-[2mm] bg-cream p-[1.5mm]">
                  <QrCode value={MAIN_QR.url} label="Main QR code: opens the table-ordering demo" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 02 · the menu ────────────────────────────────────────── */}
        <Sheet n={2}>
          <div className="grid flex-1 grid-cols-[66mm_1fr] gap-[10mm] px-[14mm] pt-[14mm]">
            {/* phone */}
            <div className="relative">
              <div className="absolute -inset-x-[6mm] top-[18mm] bottom-[6mm] rounded-[6mm] bg-sand" />
              <div className="relative rounded-[9mm] bg-ink p-[2.2mm] shadow-[0_10mm_18mm_-8mm_rgba(33,21,15,0.55)]">
                <div className="relative overflow-hidden rounded-[7mm] bg-cream">
                  <img src="/brochure/menu-phone.jpg" alt="Kora Bistro menu on a phone" className="block w-full" />
                </div>
              </div>
            </div>

            {/* story */}
            <div className="flex flex-col">
              <Kicker n="01">The menu</Kicker>
              <h2 className="display mt-[5mm] text-[30pt] leading-[0.92]">
                Your menu, in every guest’s <span className="serif-i text-burgundy">hand.</span>
              </h2>
              <p className="mt-[4mm] text-[9.5pt] leading-relaxed text-ink/70">
                Not a PDF of your printed card. A fast menu site in your colours, with photos, prices, veg marks and filters,
                that opens the moment the code is scanned.
              </p>
              <ul className="mt-[6mm] divide-y divide-ink/10 border-y border-ink/10">
                {[
                  ['Opens in about a second', 'No app, no sign-up. Works on any phone camera.'],
                  ['Veg marks and filters', 'Green and red marks, spice level, search and categories.'],
                  ['2D or 3D dishes', 'Crisp photos, or 3D models guests can turn and zoom.'],
                  ['English and Hindi', 'Your dishes and categories in both.'],
                  ['Same-day changes', 'New price or sold out? WhatsApp us or use your dashboard.'],
                ].map(([t, d]) => (
                  <li key={t} className="flex gap-[3mm] py-[2.6mm]">
                    <Check className="mt-[0.6mm] h-[3.6mm] w-[3.6mm] shrink-0 text-burgundy" />
                    <span className="text-[9pt]">
                      <b className="font-semibold">{t}.</b> <span className="text-ink/65">{d}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* dish gallery (2D photos in print) */}
          <div className="mx-[14mm] mb-[18mm] mt-[8mm] rounded-[5mm] bg-sand/80 p-[6mm]">
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-[14pt] font-black uppercase">Dishes in 2D or 3D</h3>
              <span className="font-mono text-[6.5pt] uppercase tracking-[0.16em] text-muted">Photos or 3D · whichever suits your menu</span>
            </div>
            <div className="mt-[4mm] grid grid-cols-4 gap-x-[4mm] gap-y-[3mm]">
              {DISHES.map((d) => (
                <div key={d.id}>
                  <div className="aspect-[4/3] overflow-hidden rounded-[3mm] bg-cream">
                    <img src={`/brochure/photo-${d.id}.jpg`} alt={d.name} className="h-full w-full object-cover" />
                  </div>
                  <p className="mt-[1.5mm] truncate text-[7.5pt] font-semibold leading-tight">{d.name}</p>
                  <p className="font-display text-[8.5pt] font-black text-burgundy">{inr(d.price)}</p>
                </div>
              ))}
            </div>
            <p className="mt-[3mm] font-mono text-[5pt] leading-relaxed tracking-[0.04em] text-ink/45">{PHOTO_CREDITS}</p>
          </div>
        </Sheet>

        {/* ── 03 · work, process, plans ────────────────────────────── */}
        <Sheet n={3}>
          <div className="px-[14mm] pt-[14mm]">
            <Kicker n="02">Selected work</Kicker>
            <h2 className="display mt-[5mm] text-[30pt] leading-[0.92]">
              Built, not <span className="serif-i text-burgundy">templated.</span>
            </h2>
            <div className="mt-[6mm] grid grid-cols-3 gap-[4mm]">
              {WORK.map((w) => (
                <div key={w.name}>
                  <div className="overflow-hidden rounded-[2.5mm] border border-ink/10 bg-ink shadow-[0_5mm_10mm_-6mm_rgba(33,21,15,0.45)]">
                    <div className="flex items-center gap-[1.2mm] px-[2mm] py-[1.6mm]">
                      {[0, 1, 2].map((i) => (
                        <span key={i} className="h-[1.4mm] w-[1.4mm] rounded-full bg-cream/30" />
                      ))}
                      <span className="ml-[1mm] truncate font-mono text-[5pt] text-cream/60">{new URL(w.url).host}</span>
                    </div>
                    <img src={`/brochure/${w.shot.split('/').pop()!.replace('-full', '')}.jpg`} alt={`${w.name} website`} className="block aspect-[4/3] w-full object-cover object-top" />
                  </div>
                  <p className="mt-[2.5mm] font-display text-[10pt] font-black uppercase leading-none">{w.name}</p>
                  <p className="mt-[1mm] font-mono text-[6.5pt] uppercase tracking-[0.14em] text-muted">{w.kind}</p>
                </div>
              ))}
            </div>
          </div>

          {/* seven-day process */}
          <div className="mx-[14mm] mt-[9mm] rounded-[5mm] bg-burgundy p-[7mm] text-cream">
            <Kicker n="03" dark>
              Process
            </Kicker>
            <h2 className="display mt-[3mm] text-[22pt] leading-[0.95]">
              Kitchen to every table in <span className="serif-i text-[#F6C9C0]">seven days.</span>
            </h2>
            <div className="relative mt-[6mm] grid grid-cols-3 gap-[6mm]">
              <div className="absolute inset-x-0 top-[2.2mm] h-px bg-cream/25" />
              {[
                ['Day 1–2', 'We design and build', 'Send your menu PDF or photo. Dish photos in 2D or 3D, in your colours and fonts.'],
                ['Within 48 h', 'You approve a preview', 'A live link to check every dish, price and photo.'],
                ['Day 7', 'Cards land on tables', 'Branded acrylic or wood QR cards, one per table.'],
              ].map(([day, t, d]) => (
                <div key={day} className="relative">
                  <span className="block h-[4.4mm] w-[4.4mm] rounded-full border-[1.2mm] border-burgundy bg-[#F6C9C0]" />
                  <p className={`mt-[3mm] font-mono text-[7pt] uppercase tracking-[0.16em] ${PINK}`}>{day}</p>
                  <p className="mt-[1mm] font-display text-[11pt] font-black uppercase leading-tight">{t}</p>
                  <p className="mt-[1mm] text-[8pt] leading-snug text-cream/70">{d}</p>
                </div>
              ))}
            </div>
          </div>

          {/* plans */}
          <div className="mx-[14mm] mb-[18mm] mt-[9mm] flex flex-1 flex-col">
            <div className="flex items-baseline justify-between">
              <Kicker n="04">Pricing</Kicker>
              <span className="text-[8pt] text-muted">One setup fee, then a small monthly plan. Zero commission.</span>
            </div>
            <div className="mt-[4mm] grid grid-cols-3 gap-[3mm]">
              {PLANS.map((p) => (
                <div key={p.name} className={`flex flex-col rounded-[3mm] border p-[4.5mm] ${p.featured ? 'border-burgundy bg-burgundy text-cream' : 'border-ink/15 bg-white/60'}`}>
                  <div className="flex items-center justify-between">
                    <p className="font-display text-[11pt] font-black uppercase">{p.name}</p>
                    {p.featured && <span className="rounded-[1mm] bg-cream px-[1.5mm] py-[0.6mm] font-mono text-[5.5pt] uppercase tracking-[0.12em] text-burgundy">Most popular</span>}
                  </div>
                  <p className="mt-[0.8mm] text-[7pt] opacity-70">{p.for}</p>
                  <p className="mt-[2.5mm] font-display text-[19pt] font-black leading-none">
                    {p.setup}
                    <span className="ml-1 font-sans text-[7pt] font-normal opacity-70">one-time setup</span>
                  </p>
                  <p className="mt-[1mm] text-[7pt] leading-snug">
                    then <b>{p.monthly} / month</b> for maintenance and updates
                  </p>
                  <ul className="mt-[3mm] space-y-[1.4mm] text-[7.5pt]">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-[1.5mm]">
                        <Check className={`mt-[0.3mm] h-[3mm] w-[3mm] shrink-0 ${p.featured ? PINK : 'text-burgundy'}`} /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-auto grid grid-cols-4 divide-x divide-ink/10 rounded-[3mm] border border-ink/10 bg-white/50">
              {[
                ['Hosting', 'and upkeep included'],
                ['Menu changes', 'same day, on WhatsApp'],
                ['Extra QR cards', 'available any time'],
                ['0% commission', 'on every order'],
              ].map(([t, d]) => (
                <div key={t} className="px-[4mm] py-[3.5mm]">
                  <p className="font-display text-[9.5pt] font-black uppercase leading-none">{t}</p>
                  <p className="mt-[1mm] text-[7pt] text-muted">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </Sheet>

        {/* ── 04 · the problem + questions ─────────────────────────── */}
        <Sheet n={4}>
          <div className="px-[14mm] pt-[14mm]">
            <div className="grid grid-cols-[1fr_1.15fr] gap-[8mm]">
              <div>
                <Kicker n="05">The problem</Kicker>
                <h2 className="display mt-[5mm] text-[28pt] leading-[0.92]">
                  Why paper menus <span className="serif-i text-burgundy">hold</span> you back.
                </h2>
                <p className="mt-[4mm] text-[9pt] leading-relaxed text-ink/70">
                  Your menu is the one piece of print every guest holds. Paper and static PDFs quietly drain margins, slow table
                  turns and undersell your kitchen.
                </p>
              </div>
              <ol className="divide-y divide-ink/10 border-y border-ink/10">
                {PROBLEMS.map((p, i) => (
                  <li key={p.t} className="flex gap-[3mm] py-[3mm]">
                    <span className="grid h-[7mm] w-[7mm] shrink-0 place-items-center rounded-[1mm] bg-burgundy font-mono text-[7pt] text-cream">0{i + 1}</span>
                    <span className="text-[8.5pt] leading-snug">
                      <b className="font-display text-[10pt] font-black uppercase">{p.t}</b>
                      <span className="mt-[0.8mm] block text-ink/65">{p.d}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mx-[14mm] mt-[9mm] grid grid-cols-3 gap-[3mm]">
            {[
              ['Zero waiting for menus', 'Everyone scans the moment they sit down: faster orders, faster table turns.'],
              ['Live price and dish edits', 'Festive menus, weekend specials or sold-out dishes, changed the same day.'],
              ['Faster group decisions', 'Photos, veg filters and 3D previews help families pick in half the time.'],
            ].map(([t, d]) => (
              <div key={t} className="rounded-[3mm] bg-burgundy p-[4.5mm] text-cream">
                <p className="font-display text-[10pt] font-black uppercase leading-tight">{t}</p>
                <p className="mt-[1.5mm] text-[7.5pt] leading-snug text-cream/75">{d}</p>
              </div>
            ))}
          </div>

          <div className="mx-[14mm] mb-[18mm] mt-[9mm] flex flex-1 flex-col">
            <Kicker n="06">Questions</Kicker>
            <h2 className="display mt-[4mm] text-[24pt] leading-[0.92]">
              Got <span className="serif-i text-burgundy">questions?</span>
            </h2>
            <dl className="mt-[5mm] grid grid-cols-2 gap-x-[8mm] gap-y-[4.5mm]">
              {FAQS.map((f) => (
                <div key={f.q} className="border-t border-ink/15 pt-[3mm]">
                  <p className="font-mono text-[6pt] uppercase tracking-[0.16em] text-burgundy">{f.tag}</p>
                  <dt className="mt-[1mm] font-display text-[10pt] font-black uppercase leading-tight">{f.q}</dt>
                  <dd className="mt-[1mm] text-[8pt] leading-snug text-ink/70">{f.a}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-[8mm] grid grid-cols-3 divide-x divide-ink/10 border-y border-ink/10">
              {[
                ['Bistros and lounges', 'Pizza to plated mains'],
                ['Indian kitchens', 'Veg and non-veg marks'],
                ['Cafés and bakeries', 'Daily specials'],
              ].map(([t, d], i) => (
                <div key={t} className={`py-[4mm] ${i ? 'pl-[5mm]' : ''}`}>
                  <p className="font-mono text-[6pt] uppercase tracking-[0.16em] text-muted">Made for · 0{i + 1}</p>
                  <p className="mt-[1mm] font-display text-[11pt] font-black uppercase leading-tight">{t}</p>
                  <p className="text-[7.5pt] text-ink/65">{d}</p>
                </div>
              ))}
            </div>
            <div className="mt-auto flex items-center justify-between gap-[6mm] rounded-[3mm] border border-ink/10 bg-sand/80 px-[5mm] py-[4mm]">
              <p>
                <span className="block font-mono text-[6.5pt] uppercase tracking-[0.16em] text-burgundy">Risk-free taste test</span>
                <span className="font-display text-[12pt] font-black uppercase">Your custom demo in 48 hours</span>
                <span className="block text-[7.5pt] text-ink/65">Try five of your own signature dishes on your phone before you commit.</span>
              </p>
              <p className="shrink-0 text-right">
                <span className="block font-mono text-[6.5pt] uppercase tracking-[0.16em] text-muted">WhatsApp</span>
                <span className="font-display text-[12pt] font-black">{CONTACT.whatsappNumber}</span>
              </p>
            </div>
            <p className="mt-[2.5mm] text-right font-mono text-[6pt] uppercase tracking-[0.14em] text-muted">{PLANS_NOTE}</p>
          </div>
        </Sheet>

        {/* ── 05 · order demo + contact ────────────────────────────── */}
        <Sheet n={5} dark>
          <div className="flex flex-1 flex-col px-[14mm] pb-[18mm] pt-[14mm]">
            <Kicker n="07" dark>
              Order demo · scan with your camera
            </Kicker>
            <h2 className="display mt-[5mm] text-[40pt] leading-[0.9]">
              One QR. <span className="serif-i text-[#F6C9C0]">Every</span> table.
            </h2>
            <p className="mt-[4mm] max-w-[140mm] text-[10pt] leading-relaxed text-cream/75">
              Point your phone camera at a code and order like a guest. Each table has its own code, so every order reaches the
              kitchen marked with its table.
            </p>

            <div className="mt-[8mm] grid grid-cols-[1fr_1.05fr] gap-[5mm]">
              <div className="flex flex-col rounded-[4mm] bg-cream p-[6mm] text-ink">
                <div className="flex items-baseline justify-between">
                  <p className="font-mono text-[7.5pt] uppercase tracking-[0.16em] text-burgundy">{MAIN_QR.label}</p>
                  <p className="font-mono text-[6.5pt] uppercase tracking-[0.14em] text-muted">Connects all tables</p>
                </div>
                <p className="display mt-[2mm] text-[19pt]">Start the demo</p>
                <QrCode value={MAIN_QR.url} label="Main QR code: opens the table-ordering demo" className="mt-[4mm] w-full" />
              </div>
              <div className="grid grid-cols-2 gap-[4mm]">
                {TABLE_QRS.map((t) => (
                  <div key={t.id} className="flex flex-col rounded-[3mm] bg-cream p-[3.5mm] text-ink">
                    <QrCode value={t.url} label={`QR code for ${t.label} of the ordering demo`} />
                    <p className="mt-[2mm] flex items-baseline justify-between">
                      <span className="font-display text-[10.5pt] font-black uppercase">{t.label}</span>
                      <span className="font-mono text-[6.5pt] uppercase tracking-[0.14em] text-muted">{t.table}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-[8mm] grid grid-cols-3 gap-[5mm] border-t border-cream/20 pt-[5mm] text-[8.5pt]">
              {[
                ['01', 'Scan', 'Open the camera and point it at a code. No app needed.'],
                ['02', 'Order', 'Pick dishes, filter veg or spice, and send the order.'],
                ['03', 'Track', 'Follow it to the table and ask for the bill from the phone.'],
              ].map(([n, t, d]) => (
                <div key={n}>
                  <p className={`font-mono text-[7.5pt] ${PINK}`}>{n}</p>
                  <p className="mt-[1mm] font-display text-[12pt] font-black uppercase">{t}</p>
                  <p className="mt-[1mm] text-cream/70">{d}</p>
                </div>
              ))}
            </div>

            <div className="relative mt-[8mm] flex flex-1 items-end justify-between gap-[6mm] overflow-hidden rounded-[4mm] p-[6mm]">
              <img src="/brochure/kitchen.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/20" />
              <div className="relative">
                <p className="display text-[21pt] leading-[0.95]">
                  Let’s put your menu on <span className="serif-i text-[#F6C9C0]">every</span> table.
                </p>
                <p className="mt-[3mm] text-[9pt] text-cream/75">Send your menu PDF or photo on WhatsApp: we’ll reply with a live branded preview within 48 hours.</p>
                <p className="mt-[3mm] font-display text-[13pt] font-black leading-none">
                  WhatsApp {CONTACT.whatsappNumber}
                </p>
                <p className="mt-[2mm] font-mono text-[7pt] uppercase leading-relaxed tracking-[0.12em] text-cream/85">
                  Call {CONTACT.phone} · {EMAIL} · {SITE}
                  <br />
                  <span className="text-cream/55">Serving {CONTACT.cities}</span>
                </p>
              </div>
              <div className="relative flex shrink-0 flex-col items-center gap-[1.5mm]">
                <div className="w-[25mm] rounded-[2mm] bg-cream p-[1.5mm]">
                  <QrCode value={`https://${SITE}`} label={`QR code for ${SITE}`} />
                </div>
                <span className="font-mono text-[6pt] uppercase tracking-[0.16em] text-cream/60">Visit the site</span>
              </div>
            </div>
          </div>
        </Sheet>
      </div>
    </div>
  );
}
