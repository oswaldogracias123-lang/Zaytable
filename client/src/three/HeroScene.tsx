import { Suspense, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Orbit } from './Orbit';
import { MathUtils, type Group } from 'three';
import { FoodModel } from './FoodModel';
import { Lights, SoftShadow } from './Lights';
import { finePointer, reducedMotion } from './InView';
import { PauseOffscreen, glSettings } from './canvas';

export const HERO_MODEL = 'burger';

/** Leans the scene a little towards the cursor. */
function Parallax({ children }: { children: React.ReactNode }) {
  const ref = useRef<Group>(null);
  useFrame((s) => {
    if (!ref.current) return;
    ref.current.rotation.y = MathUtils.lerp(ref.current.rotation.y, s.pointer.x * 0.25, 0.05);
    ref.current.rotation.x = MathUtils.lerp(ref.current.rotation.x, -s.pointer.y * 0.08, 0.05);
  });
  return <group ref={ref}>{children}</group>;
}

/** Right of the headline on wide screens, centred on phones. */
function Place({ children }: { children: React.ReactNode }) {
  const w = useThree((s) => s.size.width);
  return <group position={w < 640 ? [0, 0.05, 0] : [1.0, 0.15, 0]}>{children}</group>;
}

/** The burger: drops in once on load, then turns slowly and floats. */
function Burger() {
  const ref = useRef<Group>(null);
  const t = useRef(0);
  const still = reducedMotion();
  useFrame((s, dt) => {
    const g = ref.current;
    if (!g) return;
    if (t.current === 0) performance.mark('hero-3d-drawn');
    t.current = Math.min(1, t.current + dt * 1.4);
    const ease = 1 - Math.pow(1 - t.current, 3);
    const time = s.clock.elapsedTime;
    g.position.y = MathUtils.lerp(1.4, 0, ease) + (still ? 0 : Math.sin(time * 1.1) * 0.07);
    g.scale.setScalar(0.65 + 0.35 * ease);
    if (!still) {
      g.rotation.y += dt * 0.32;
      g.rotation.z = Math.sin(time * 0.7) * 0.035;
      g.rotation.x = Math.cos(time * 0.6) * 0.03;
    }
  });
  return (
    <group ref={ref}>
      <FoodModel name={HERO_MODEL} size={3.05} ground />
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 2.4, 5.8], fov: 34 }} gl={glSettings()}>
      <PauseOffscreen />
      <Suspense fallback={null}>
        <Lights shadowOpacity={0} />
        <Parallax>
          <Place>
            <SoftShadow y={-0.02} size={3.1} opacity={0.32} />
            <Burger />
          </Place>
        </Parallax>
      </Suspense>
      {finePointer() && (
        <Orbit enableZoom={false} enablePan={false} minPolarAngle={0.8} maxPolarAngle={1.35} rotateSpeed={0.6} target={[0, 0.2, 0]} />
      )}
    </Canvas>
  );
}
