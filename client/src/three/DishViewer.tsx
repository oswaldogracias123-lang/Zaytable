import { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Orbit } from './Orbit';
import { FoodModel } from './FoodModel';
import { Lights } from './Lights';
import { reducedMotion } from './InView';
import { PauseOffscreen, glSettings } from './canvas';

/** Mounts inside the model's Suspense boundary, so its effect runs once the model is loaded. */
function Ready({ onReady }: { onReady: () => void }) {
  useEffect(onReady, [onReady]);
  return null;
}

/** Spin-able 3D view of one dish, used in the menu's dish sheet. */
export default function DishViewer({ model, size = 1.9, lift = 0 }: { model: string; size?: number; lift?: number }) {
  const [shown, setShown] = useState<string | null>(null);
  const ready = shown === model;
  return (
    <div className="relative h-full w-full">
      <div
        aria-hidden
        className={`pointer-events-none absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ${ready ? 'opacity-0' : 'opacity-100'}`}
      >
        <span className="block h-9 w-9 animate-spin rounded-full border-2 border-burgundy/15 border-t-burgundy" />
      </div>
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 1.6 + lift, 3.9], fov: 32 }} gl={glSettings()}>
      <PauseOffscreen />
      <Suspense fallback={null}>
        <Lights shadowY={-0.55} shadowOpacity={0.45} shadowSize={size * 1.5} />
        <FoodModel key={model} name={model} size={size} ground position={[0, -0.55, 0]} />
        <Ready key={`r-${model}`} onReady={() => setShown(model)} />
      </Suspense>
      <Orbit
        enablePan={false}
        enableZoom
        minDistance={2.4}
        maxDistance={5}
        autoRotate={!reducedMotion()}
        autoRotateSpeed={1.6}
        minPolarAngle={0.5}
        maxPolarAngle={1.45}
      />
    </Canvas>
    </div>
  );
}
