import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Menu as MenuIcon, X } from 'lucide-react';
import { MARK_SVG } from './brandMark';

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#demo', label: 'Live menu' },
  { href: '#scan', label: 'Order demo' },
  { href: '#how', label: 'Process' },
  { href: '#pricing', label: 'Pricing' },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-display text-[20px] font-black uppercase tracking-[-0.03em] ${light ? 'text-cream' : 'text-ink'}`}>
      <span className="block h-[1.6em] w-[1.6em] shrink-0" dangerouslySetInnerHTML={{ __html: MARK_SVG }} />
      <span>
        Zaytable<span className={light ? 'text-[#C23A48]' : 'text-burgundy'}>.</span>
      </span>
    </span>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'bg-cream/85 shadow-[0_1px_0_#EADFCF] backdrop-blur-md' : ''}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-burgundy focus:px-4 focus:py-2 focus:text-cream">
        Skip to content
      </a>
      <nav className="wrap flex h-[72px] items-center justify-between" aria-label="Primary">
        <Link to="/" aria-label="Zaytable home">
          <Logo />
        </Link>
        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="link-draw py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink/70 hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href="#contact" className="btn hidden !min-h-[40px] bg-ink !px-4 text-cream hover:bg-burgundy sm:inline-flex">
            Book a demo <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            className="grid h-11 w-11 place-items-center rounded-[3px] border border-ink/20 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="fixed inset-0 top-[72px] z-40 bg-cream lg:hidden" data-lenis-prevent>
          <ul className="wrap flex flex-col pt-6">
            {[...LINKS, { href: '#contact', label: 'Book a demo' }].map((l, i) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-line py-4">
                  <span className="font-mono text-xs text-burgundy">0{i + 1}</span>
                  <span className="display text-5xl">{l.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
