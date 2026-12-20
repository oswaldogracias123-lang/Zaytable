import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Label, Lines } from './Motion';
import { finePointer } from '../three/InView';

// Live restaurant sites built by Zaytable. `shot` is a full-length capture of the live page.
export const WORK = [
  {
    name: 'Zarafshan',
    kind: 'Afghan fine dining',
    tags: ['Website', 'Digital menu', 'Gallery'],
    url: 'https://profound-florentine-f3f149.netlify.app/',
    shot: '/work/zarafshan-full',
  },
  {
    name: 'The Dragon Wok',
    kind: 'Chinese kitchen',
    tags: ['Website', 'Searchable menu', 'Story'],
    url: 'https://curious-druid-8ce9ad.netlify.app/',
    shot: '/work/dragon-wok-full',
  },
  {
    name: 'The Royal Tadka',
    kind: 'Indian family restaurant',
    tags: ['Digital menu', 'Categories', 'Veg marks'],
    url: 'https://heroic-cuchufli-a9725f.netlify.app/',
    shot: '/work/royal-tadka-full',
  },
];

const host = (url: string) => new URL(url).host;

/** A browser window whose page scrolls from top to bottom while you hover it. */
function BrowserFrame({ w, className = '' }: { w: (typeof WORK)[number]; className?: string }) {
  return (
    <a
      href={w.url}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open the live ${w.name} site`}
      className={`group/frame block overflow-hidden rounded-4xl border border-ink/10 bg-ink shadow-[0_30px_60px_-30px_rgba(33,21,15,0.45)] ${className}`}
    >
      <div className="flex items-center gap-3 bg-ink px-4 py-3">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-cream/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-cream/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-cream/25" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-[3px] bg-cream/10 px-3 py-1 font-mono text-[11px] text-cream/70">{host(w.url)}</span>
        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-cream/70">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#7BD88F]" /> Live
        </span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-cream">
        <picture>
          {/* touch screens cannot hover-scroll, so they get just the top of the page (a ~20 KB crop, not the full-length capture) */}
          <source
            media="(hover: none)"
            srcSet={`${w.shot.replace('-full', '-top')}-600.webp 600w, ${w.shot.replace('-full', '-top')}-1200.webp 1200w`}
            sizes="(min-width: 1024px) 60vw, 100vw"
          />
          <img
          src={`${w.shot}-1200.webp`}
          srcSet={`${w.shot}-600.webp 600w, ${w.shot}-1200.webp 1200w`}
          sizes="(min-width: 1024px) 60vw, 100vw"
          alt={`${w.name} website, full page`}
          loading="lazy"
          decoding="async"
          className="absolute left-0 top-0 w-full translate-y-0 transition-[top,transform] duration-[7000ms] ease-in-out group-hover/frame:top-full group-hover/frame:-translate-y-full motion-reduce:transition-none"
          />
        </picture>
        <span className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-2 rounded-[3px] bg-ink px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-cream opacity-0 transition-opacity duration-300 group-hover/frame:opacity-100">
          Open live site <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </a>
  );
}

export function Work() {
  const [active, setActive] = useState(0);
  const [touch] = useState(() => !finePointer());
  const w = WORK[active];

  return (
    <section id="work" className="py-24 sm:py-32" aria-labelledby="work-title">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Label n="03">Selected work</Label>
            <h2 id="work-title" className="h2 mt-8">
              <Lines lines={['Built, not', <span className="serif-i text-burgundy">templated.</span>]} />
            </h2>
          </div>
          <p className="max-w-sm text-ink/70">
            Live sites and menus we’ve shipped for restaurants, each designed from scratch around its kitchen.{' '}
            {touch ? 'Tap a window to open the live site.' : 'Hover a window to scroll the real page.'}
          </p>
        </div>

        {/* desktop: list + browser */}
        <div className="mt-16 hidden gap-12 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
          <ol className="border-t border-ink/15">
            {WORK.map((p, i) => {
              const on = i === active;
              return (
                <li key={p.name} className="border-b border-ink/15">
                  <button
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={on}
                    className="group flex w-full items-start gap-5 py-6 text-left"
                  >
                    <span className={`pt-2 font-mono text-[11px] transition-colors duration-300 ${on ? 'text-burgundy' : 'text-muted'}`}>0{i + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={`display block text-[34px] transition-all duration-300 xl:text-[42px] ${
                          on ? 'translate-x-0 text-ink' : 'text-ink/30 group-hover:translate-x-1 group-hover:text-ink/60'
                        }`}
                      >
                        {p.name}
                      </span>
                      <span className={`mt-1 block font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 ${on ? 'text-muted' : 'text-muted/60'}`}>
                        {p.kind} · {p.tags.join(' · ')}
                      </span>
                    </span>
                    <ArrowUpRight
                      className={`mt-3 h-5 w-5 shrink-0 transition-all duration-300 ${on ? 'rotate-45 text-burgundy' : 'text-ink/30'}`}
                    />
                  </button>
                </li>
              );
            })}
          </ol>

          <div>
            {/* keep all three mounted so switching is instant */}
            <div className="relative">
              {WORK.map((p, i) => (
                <div
                  key={p.name}
                  className={`transition-all duration-500 ${i === active ? 'relative opacity-100' : 'pointer-events-none absolute inset-0 translate-y-3 opacity-0'}`}
                  aria-hidden={i !== active}
                >
                  <BrowserFrame w={p} />
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Hover the window to scroll · click to open</p>
              <a href={w.url} target="_blank" rel="noreferrer" className="btn-ghost">
                Visit {w.name} <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* phones and tablets: stacked */}
        <ol className="mt-12 space-y-12 lg:hidden">
          {WORK.map((p, i) => (
            <li key={p.name}>
              <BrowserFrame w={p} />
              <a href={p.url} target="_blank" rel="noreferrer" className="mt-4 flex items-end justify-between gap-4 border-b border-ink/15 pb-4">
                <span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    <span className="text-burgundy">0{i + 1}.</span> {p.kind}
                  </span>
                  <span className="display mt-1 block text-3xl">{p.name}</span>
                </span>
                <ArrowUpRight className="mb-1 h-5 w-5 shrink-0" />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
