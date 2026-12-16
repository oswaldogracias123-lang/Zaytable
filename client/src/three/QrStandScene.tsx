import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import { MathUtils, type Group } from 'three';
import { QrCard } from './QrCard';
import { FoodModel } from './FoodModel';
import { Lights } from './Lights';
import { reducedMotion } from './InView';

/** A QR table card on its stand, next to a cup of chai — the product as guests meet it. */
function Stand() {
  const ref = useRef<Group>(null);
  useFrame((s) => {
    if (!ref.current) return;
    const idle = reducedMotion() ? 0 : Math.sin(s.clock.elapsedTime * 0.5) * 0.25;
    ref.current.rotation.y = MathUtils.lerp(ref.current.rotation.y, -0.35 + idle + s.pointer.x * 0.5, 0.05);
  });
  return (
    <group ref={ref} position={[-0.2, -0.9, 0]}>
      {/* stand base */}
      <RoundedBox args={[1.5, 0.12, 0.7]} radius={0.05} position={[0, 0.06, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#3A2418" roughness={0.45} />
      </RoundedBox>
      <QrCard url={`${window.location.origin}/menu/kora-cafe`} position={[0, 1.0, 0]} rotation={[-0.08, 0, 0]} scale={1.05} />
    </group>
  );
}

export default function QrStandScene() {
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0.6, 5], fov: 34 }} gl={{ alpha: true }}>
      <Suspense fallback={null}>
        <Lights shadowY={-0.9} shadowOpacity={0.5} />
        <Stand />
        <Float speed={reducedMotion() ? 0 : 1.5} rotationIntensity={0.3} floatIntensity={0.4}>
          <FoodModel name="tea_set_01" size={1.3} ground position={[1.05, -0.9, 0.7]} rotation={[0, -0.6, 0]} />
        </Float>
        <FoodModel name="croissant" size={0.7} ground position={[-1.15, -0.9, 0.9]} rotation={[0, 0.8, 0]} />
      </Suspense>
    </Canvas>
  );
}
