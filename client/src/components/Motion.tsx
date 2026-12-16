import { useEffect, type ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Smooth inertial scrolling for mouse and trackpad; anchor links glide too.
 * Touch screens keep the phone's own native scrolling (faster, and no per-frame script).
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;
    let id = 0;
    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    let dead = false;
    import('lenis').then(({ default: Lenis }) => {
      if (dead) return;
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -72 } });
      const raf = (t: number) => {
        lenis!.raf(t);
        id = requestAnimationFrame(raf);
      };
      id = requestAnimationFrame(raf);
    });
    return () => {
      dead = true;
      cancelAnimationFrame(id);
      lenis?.destroy();
    };
  }, []);
  return null;
}

/** Thin burgundy line across the top that fills as you read. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-burgundy" />;
}

/** Heading lines slide up out of a mask the first time they come into view. */
export function Lines({ lines, className = '' }: { lines: ReactNode[]; className?: string }) {
  return (
    <motion.span className={`block ${className}`} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className="block"
            variants={{
              hidden: { y: '105%' },
              show: { y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1], delay: i * 0.09 } },
            }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Mono section label: "02 — Live menu". */
export function Label({ n, children, light = false }: { n: string; children: ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] ${light ? 'text-cream/60' : 'text-muted'}`}>
      <span className={light ? 'text-[#F6C9C0]' : 'text-burgundy'}>{n}</span>
      <span className={`h-px w-8 ${light ? 'bg-cream/30' : 'bg-ink/25'}`} />
      {children}
    </p>
  );
}
