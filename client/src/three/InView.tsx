import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Mounts its children (usually a <Canvas>) only while the box is near the viewport,
 * so the page never holds more than a couple of live WebGL contexts.
 */
export function InView({
  children,
  className = '',
  fallback,
  margin = '200px 0px',
}: {
  children: ReactNode;
  className?: string;
  fallback?: ReactNode;
  /** How far outside the viewport to start mounting (and loading) the 3D. */
  margin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);

  return (
    <div ref={ref} className={className}>
      {visible ? children : fallback}
    </div>
  );
}

export const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;
export const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
