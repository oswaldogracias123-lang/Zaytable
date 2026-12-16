import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { MathUtils, type Group } from 'three';
import { FoodModel, modelUrl } from './FoodModel';
import { Lights } from './Lights';
import { finePointer, reducedMotion } from './InView';
import { HERO_DISHES } from './heroDishes';

/** Runs once its Suspense boundary has loaded, then warms the next dish in idle time. */
function Ready({ index, onReady }: { index: number; onReady: (i: number) => void }) {
  useEffect(() => {
    onReady(index);
    const next = HERO_DISHES[(index + 1) % HERO_DISHES.length].model;
    const idle = (window as any).requestIdleCallback ?? ((f: () => void) => setTimeout(f, 1200));
    idle(() => useGLTF.preload(modelUrl(next)));
  }, [index, onReady]);
  return null;
}

/** Leans the scene a little towards the cursor. */
function Parallax({ children }: { children: React.ReactNode }) {
  const ref = useRef<Group>(null);
  useFrame((s) => {
    if (!ref.current) return;
    ref.current.rotation.y = MathUtils.lerp(ref.current.rotation.y, s.pointer.x * 0.2, 0.05);
    ref.current.rotation.x = MathUtils.lerp(ref.current.rotation.x, -s.pointer.y * 0.06, 0.05);
  });
  return <group ref={ref}>{children}</group>;
}

/** Sits the dish to the right on wide screens, centred on phones. */
function Place({ children }: { children: React.ReactNode }) {
  const w = useThree((s) => s.size.width);
  return <group position={w < 640 ? [0, 0.1, 0] : [1.05, 0.3, 0]}>{children}</group>;
}

/** One complete dish on a slow turntable. It drops in when it changes and lifts when hovered. */
function Dish({ index, onNext }: { index: number; onNext: () => void }) {
  const ref = useRef<Group>(null);
  const [hover, setHover] = useState(false);
  const t = useRef(0);
  useEffect(() => {
    t.current = 0;
  }, [index]);
  useEffect(() => {
    document.body.style.cursor = hover ? 'pointer' : '';
    return () => {
      document.body.style.cursor = '';
    };
  }, [hover]);
  useFrame((_, dt) => {
    if (!ref.current) return;
    t.current = Math.min(1, t.current + dt * 1.6);
    const p = t.current;
    const ease = 1 - Math.pow(1 - p, 3);
    ref.current.position.y = MathUtils.lerp(1.2, 0, ease) + (hover ? 0.08 : 0);
    ref.current.scale.setScalar(MathUtils.lerp(ref.current.scale.x, (0.6 + 0.4 * ease) * (hover ? 1.04 : 1), 0.2));
    if (!reducedMotion()) ref.current.rotation.y += dt * 0.22;
  });
  const dish = HERO_DISHES[index];
  return (
    <group
      ref={ref}
      onClick={(e) => {
        e.stopPropagation();
        onNext();
      }}
      onPointerOver={() => setHover(true)}
      onPointerOut={() => setHover(false)}
    >
      <FoodModel key={dish.model} name={dish.model} size={dish.size} ground />
    </group>
  );
}

export default function HeroScene({ index, onNext, onReady }: { index: number; onNext: () => void; onReady: (i: number) => void }) {
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 2.4, 5.8], fov: 34 }} gl={{ antialias: true, alpha: true }}>
      <Suspense fallback={null}>
        <Lights shadowY={0.3} shadowOpacity={0.45} />
        <Parallax>
          <Place>
            <Suspense fallback={null}>
              <Dish index={index} onNext={onNext} />
              <Ready key={index} index={index} onReady={onReady} />
            </Suspense>
          </Place>
        </Parallax>
      </Suspense>
      {finePointer() && (
        <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={0.8} maxPolarAngle={1.35} rotateSpeed={0.6} target={[0, 0.2, 0]} />
      )}
    </Canvas>
  );
}
