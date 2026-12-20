import { useEffect, useRef } from 'react';
import { ArrowUpRight, Download, ScanLine } from 'lucide-react';
import { Label, Lines } from './Motion';
import { QrCode } from './QrCode';
import { BROCHURE_PDF, MAIN_QR, TABLE_QRS, wakeDemo } from '../lib/qrDemos';

export function ScanDemo() {
  // wake the demo server while the visitor is still a few screens away, so the codes open instantly
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        wakeDemo();
        io.disconnect();
      },
      { rootMargin: '2500px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id="scan" className="py-24 sm:py-32" aria-labelledby="scan-title">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <Label n="05">Order demo</Label>
            <h2 id="scan-title" className="h2 mt-8">
              <Lines lines={['One QR.', <><span className="serif-i text-burgundy">Every</span> table.</>]} />
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-ink/75">
            Scan with your phone camera and order like a guest. Each table has its own code, so every order reaches the kitchen
            marked with its table. On a phone, tap a code to open it.
          </p>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-[1.1fr_1fr]">
          {/* main QR */}
          <a
            href={MAIN_QR.url}
            target="_blank"
            rel="noopener"
            className="lift group flex flex-col gap-6 rounded-4xl bg-burgundy p-6 text-cream sm:p-8"
          >
            <div className="flex items-center justify-between gap-4">
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cream/70">
                <ScanLine className="h-4 w-4" /> {MAIN_QR.label}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cream/50">Connects all tables</p>
            </div>
            <div className="m-auto w-full max-w-[300px] rounded-[20px] bg-cream p-3 transition-transform duration-500 group-hover:scale-[1.02]">
              <QrCode value={MAIN_QR.url} label="Main QR code: opens the table-ordering demo" />
            </div>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="display text-3xl sm:text-4xl">Start the demo</h3>
                <p className="mt-2 max-w-xs text-sm text-cream/75">Opens the full menu: browse, add dishes, place an order and track it.</p>
              </div>
              <span className="btn bg-cream text-burgundy transition-transform group-hover:-translate-y-0.5">
                Open demo <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </a>

          {/* table QRs */}
          <div className="grid grid-cols-2 gap-4">
            {TABLE_QRS.map((t) => (
              <a
                key={t.id}
                href={t.url}
                target="_blank"
                rel="noopener"
                className="lift group flex flex-col gap-4 rounded-4xl border border-line bg-white/70 p-4 hover:border-burgundy/40 sm:p-5"
              >
                <div className="overflow-hidden rounded-[14px] border border-line bg-cream p-2">
                  <QrCode value={t.url} label={`QR code for ${t.label} of the ordering demo`} className="transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-lg font-black uppercase leading-none sm:text-xl">{t.label}</p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Code {t.table}</p>
                  </div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[3px] border border-ink/15 transition-colors group-hover:border-burgundy group-hover:bg-burgundy group-hover:text-cream">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <p className="text-sm text-muted">Want these on paper? The brochure carries all five codes, ready to print.</p>
          <div className="flex flex-wrap gap-2">
            <a href={BROCHURE_PDF} download className="btn bg-ink text-cream hover:-translate-y-0.5 hover:bg-burgundy">
              <Download className="h-4 w-4" /> Download brochure (PDF)
            </a>
            <a href="/brochure" target="_blank" rel="noopener" className="btn-ghost">
              View brochure <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
