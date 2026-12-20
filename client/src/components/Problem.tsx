import { IndianRupee, Layers, ScrollText } from 'lucide-react';
import { Label } from './Motion';
import { PROBLEMS } from '../lib/plans';

const ICONS = [IndianRupee, ScrollText, Layers];

export function Problem() {
  return (
    <section className="bg-sand/60 py-24 sm:py-32" aria-labelledby="problem-title">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-start">
        <div>
          <Label n="02">The problem</Label>
          <h2 id="problem-title" className="display mt-6 text-[40px] sm:text-[56px] lg:text-[64px]">
            Why paper menus <span className="serif-i text-burgundy">hold</span> you back.
          </h2>
          <p className="mt-5 max-w-md text-muted">
            Your menu is the one piece of print every guest holds. Paper and static PDFs quietly drain margins, slow table turns
            and undersell your kitchen.
          </p>
        </div>
        <ol className="divide-y divide-ink/10 border-y border-ink/10">
          {PROBLEMS.map((p, i) => {
            const Icon = ICONS[i];
            return (
              <li key={p.t} className="flex gap-5 py-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[3px] bg-burgundy text-cream">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="font-mono text-[11px] text-muted">0{i + 1}</span>
                  <span className="display mt-1 block text-2xl sm:text-3xl">{p.t}</span>
                  <span className="mt-2 block max-w-lg text-[15px] leading-relaxed text-ink/70">{p.d}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
