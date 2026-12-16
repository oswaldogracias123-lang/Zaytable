import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import { MathUtils, type Group } from 'three';
import { FoodModel } from './FoodModel';
import { Lights } from './Lights';
import { QrCard } from './QrCard';
import { finePointer, reducedMotion } from './InView';
import { HERO_DISHES } from './heroDishes';


/** Tilts the whole scene a little towards the cursor. */
function Parallax({ children }: { children: React.ReactNode }) {
  const ref = useRef<Group>(null);
  useFrame((s) => {
    if (!ref.current) return;
    ref.current.rotation.y = MathUtils.lerp(ref.current.rotation.y, s.pointer.x * 0.18, 0.05);
    ref.current.rotation.x = MathUtils.lerp(ref.current.rotation.x, -s.pointer.y * 0.08, 0.05);
  });
  return <group ref={ref}>{children}</group>;
}

/** The featured dish: pops in when it changes, turns slowly, bounces when hovered. */
function Dish({ index, onNext }: { index: number; onNext: () => void }) {
  const ref = useRef<Group>(null);
  const [hover, setHover] = useState(false);
  const pop = useRef(0);
  useEffect(() => {
    pop.current = 0;
  }, [index]);
  useEffect(() => {
    document.body.style.cursor = hover ? 'pointer' : '';
    return () => {
      document.body.style.cursor = '';
    };
  }, [hover]);
  useFrame((_, dt) => {
    if (!ref.current) return;
    pop.current = Math.min(1, pop.current + dt * 2.2);
    const p = pop.current;
    const elastic = p === 1 ? 1 : 1 - Math.pow(2, -9 * p) * Math.cos(p * 9);
    const s = elastic * (hover ? 1.05 : 1);
    ref.current.scale.setScalar(MathUtils.lerp(ref.current.scale.x, s, 0.25));
    if (!reducedMotion()) ref.current.rotation.y += dt * 0.25;
  });
  const dish = HERO_DISHES[index];
  return (
    <group
      ref={ref}
      position={[0, -0.62, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onNext();
      }}
      onPointerOver={() => setHover(true)}
      onPointerOut={() => setHover(false)}
    >
      <FoodModel name="carved_wooden_plate" size={2.7} ground />
      <FoodModel key={dish.model} name={dish.model} size={dish.model === 'croissant' ? 1.7 : 1.45} ground position={[0, 0.1, 0]} />
    </group>
  );
}

const FLOATERS: { name: string; pos: [number, number, number]; size: number; speed: number }[] = [
  { name: 'lemon', pos: [-2.9, 0.55, -0.6], size: 0.62, speed: 1.6 },
  { name: 'food_pomegranate_01', pos: [-2.25, 1.2, -1.6], size: 0.62, speed: 1.3 },
  { name: 'food_kiwi_01', pos: [0.9, 1.75, -1.0], size: 0.44, speed: 1.9 },
  { name: 'food_ginger_01', pos: [-1.0, 1.45, -1.2], size: 0.52, speed: 1.4 },
];

export default function HeroScene({ index, onNext, menuUrl }: { index: number; onNext: () => void; menuUrl: string }) {
  const still = reducedMotion();
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 1.4, 6.4], fov: 34 }} gl={{ antialias: true, alpha: true }}>
      <Suspense fallback={null}>
        <Lights shadowY={-0.5} shadowOpacity={0.4} />
        <Parallax>
          <group scale={1.05} position={[0.35, 0.18, 0]}>
          <Dish index={index} onNext={onNext} />
          {FLOATERS.map((f) => (
            <Float key={f.name} speed={still ? 0 : f.speed} rotationIntensity={1.2} floatIntensity={1.1}>
              <FoodModel name={f.name} size={f.size} position={f.pos} />
            </Float>
          ))}
          <Float speed={still ? 0 : 1.2} rotationIntensity={0.4} floatIntensity={0.6}>
            <QrCard url={menuUrl} position={[2.75, 0.2, -0.6]} rotation={[0.05, -0.5, 0.08]} scale={0.7} />
          </Float>
          </group>
        </Parallax>
      </Suspense>
      {finePointer() && (
        <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={1.05} maxPolarAngle={1.55} rotateSpeed={0.6} />
      )}
    </Canvas>
  );
}
