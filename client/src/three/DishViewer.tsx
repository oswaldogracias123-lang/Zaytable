import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { FoodModel } from './FoodModel';
import { Lights } from './Lights';
import { reducedMotion } from './InView';

/** Spin-able 3D view of one dish, used in the menu's dish sheet. */
export default function DishViewer({ model }: { model: string }) {
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 1.2, 3.4], fov: 32 }} gl={{ alpha: true }}>
      <Suspense fallback={null}>
        <Lights shadowY={-0.55} shadowOpacity={0.45} />
        <FoodModel name="carved_wooden_plate" size={2.1} ground position={[0, -0.55, 0]} />
        <FoodModel key={model} name={model} size={model === 'tea_set_01' ? 1.6 : 1.15} ground position={[0, -0.47, 0]} />
      </Suspense>
      <OrbitControls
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
  );
}
