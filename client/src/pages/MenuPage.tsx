import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { Menu } from '@shared/index';
import { getMenu } from '../lib/api';
import { MenuApp } from '../components/MenuApp';

/** The page a guest lands on after scanning a table card. */
export function MenuPage() {
  const { slug = 'kora-bistro' } = useParams();
  const [menu, setMenu] = useState<Menu | null | undefined>(undefined);

  useEffect(() => {
    setMenu(undefined);
    getMenu(slug).then((m) => {
      setMenu(m);
      if (m) document.title = `${m.name} — Menu`;
    });
  }, [slug]);

  if (menu === undefined) return <div className="grid min-h-screen place-items-center text-sm text-muted">Loading menu…</div>;
  if (menu === null)
    return (
      <div className="grid min-h-screen place-items-center text-center">
        <div>
          <p className="font-serif text-4xl">Menu not found</p>
          <Link to="/" className="btn-ghost mt-6">
            Back to Zaytable
          </Link>
        </div>
      </div>
    );

  return (
    <div className="mx-auto max-w-xl bg-cream shadow-[0_0_0_1px_#EADFCF]">
      <Link
        to="/"
        className="fixed left-3 top-3 z-20 inline-flex h-10 items-center gap-1.5 rounded-full bg-white/90 px-3.5 text-xs font-bold backdrop-blur"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Zaytable
      </Link>
      <MenuApp menu={menu} mode="page" />
      <p className="pb-8 pt-4 text-center text-[11px] text-muted">Menu by Zaytable</p>
    </div>
  );
}
