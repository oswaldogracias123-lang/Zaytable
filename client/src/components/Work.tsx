import { ArrowUpRight } from 'lucide-react';
import { Label, Lines } from './Motion';

// Live restaurant sites built by Zaytable.
const WORK = [
  {
    name: 'Zarafshan',
    kind: 'Afghan fine dining',
    tags: ['Website', 'Digital menu', 'QR showcase'],
    url: 'https://profound-florentine-f3f149.netlify.app/',
    img: '/work/zarafshan.jpg',
  },
  {
    name: 'The Dragon Wok',
    kind: 'Chinese kitchen',
    tags: ['Website', 'Menu', 'Story'],
    url: 'https://curious-druid-8ce9ad.netlify.app/',
    img: '/work/dragon-wok.jpg',
  },
  {
    name: 'The Royal Tadka',
    kind: 'Indian family restaurant',
    tags: ['Digital menu', 'Categories', 'Search'],
    url: 'https://heroic-cuchufli-a9725f.netlify.app/',
    img: '/work/royal-tadka.jpg',
  },
];

export function Work() {
  return (
    <section id="work" className="py-24 sm:py-32" aria-labelledby="work-title">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Label n="02">Selected work</Label>
            <h2 id="work-title" className="h2 mt-8">
              <Lines lines={['Built, not', <span className="serif-i text-burgundy">templated.</span>]} />
            </h2>
          </div>
          <p className="max-w-sm text-ink/70">
            Live sites and menus we’ve shipped for restaurants. Each one is designed from scratch around the kitchen it serves.
          </p>
        </div>

        <ol className="mt-16 space-y-16 sm:space-y-24">
          {WORK.map((w, i) => (
            <li key={w.name}>
              <a href={w.url} target="_blank" rel="noreferrer" className="group block">
                <div className="zoom-img relative overflow-hidden rounded-4xl bg-ink">
                  <img src={w.img} alt={`${w.name} website`} className="aspect-[16/9] w-full object-cover object-top" loading="lazy" />
                  <span className="absolute left-4 top-4 rounded-[2px] bg-cream px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink">
                    Live site
                  </span>
                </div>
                <div className="mt-5 flex flex-col gap-3 border-b border-ink/15 pb-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                      <span className="text-burgundy">0{i + 1}.</span> {w.tags.join(' · ')}
                    </p>
                    <h3 className="display mt-2 text-3xl sm:text-5xl">
                      {w.name} <span className="serif-i text-[0.8em] text-burgundy">— {w.kind}</span>
                    </h3>
                  </div>
                  <span className="link-draw inline-flex w-fit items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
                    Visit site <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
