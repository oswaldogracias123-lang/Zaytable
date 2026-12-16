const WORDS = ['Scan the table', 'Turn the dish in 3D', 'Veg filter', 'Taste notes on every dish', 'Show the waiter', 'No app to download', 'Prices updated same day'];

export function Marquee() {
  const row = [...WORDS, ...WORDS];
  return (
    <div className="marquee-wrap overflow-hidden border-y border-burgundy-deep bg-burgundy py-5 text-cream" aria-hidden>
      <div className="marquee flex w-max items-center gap-10 whitespace-nowrap">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl font-black uppercase tracking-[-0.01em] sm:text-3xl">
            {i % 3 === 1 ? <span className="font-serif text-[1.1em] font-normal normal-case italic">{w}</span> : w}
            <span className="inline-block h-2.5 w-2.5 rotate-45 bg-[#F6C9C0]" />
          </span>
        ))}
      </div>
    </div>
  );
}
