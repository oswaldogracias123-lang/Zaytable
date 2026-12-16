import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Mounts its children (usually a <Canvas>) only while the box is near the viewport,
 * so the page never holds more than a couple of live WebGL contexts.
 */
export function InView({ children, className = '', fallback }: { children: ReactNode; className?: string; fallback?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '200px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {visible ? children : fallback}
    </div>
  );
}

export const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;
export const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
