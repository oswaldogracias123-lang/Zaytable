import { createContext, useEffect, useRef, useState, type ReactNode } from 'react';

/** True while the InView box is actually on screen (not just near it). */
export const OnScreen = createContext(true);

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
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // start a scene at an idle moment, so mounting it never lands in the middle of a scroll gesture
    let idle = 0;
    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1));
    const cic = window.cancelIdleCallback ?? window.clearTimeout;
    const near = new IntersectionObserver(
      ([e]) => {
        cic(idle);
        if (e.isIntersecting) idle = ric(() => setVisible(true), { timeout: 400 });
        else setVisible(false);
      },
      { rootMargin: margin }
    );
    const on = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    near.observe(el);
    on.observe(el);
    return () => {
      cic(idle);
      near.disconnect();
      on.disconnect();
    };
  }, [margin]);

  return (
    <div ref={ref} className={className}>
      <OnScreen.Provider value={onScreen}>{visible ? children : fallback}</OnScreen.Provider>
    </div>
  );
}

export const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;
export const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

