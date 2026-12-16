import { useContext, useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { OnScreen } from './InView';

/**
 * Put inside a <Canvas>: stops drawing frames while its InView box is off screen,
 * so a scene loaded ahead of time costs nothing until it is seen.
 */
export function PauseOffscreen() {
  const onScreen = useContext(OnScreen);
  const setFrameloop = useThree((s) => s.setFrameloop);
  useEffect(() => setFrameloop(onScreen ? 'always' : 'never'), [onScreen, setFrameloop]);
  return null;
}

/** Canvas settings tuned for phones: no antialiasing on dense screens (it is invisible there and costly). */
export const glSettings = () => ({
  alpha: true,
  antialias: typeof window === 'undefined' || window.devicePixelRatio < 2,
  powerPreference: 'high-performance' as const,
});
