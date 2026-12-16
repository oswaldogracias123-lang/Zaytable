import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import { Color, MathUtils, type Group, type Mesh } from 'three';
import type { Profile } from '@shared/index';
import { FoodModel } from './FoodModel';
import { Lights } from './Lights';
import { reducedMotion } from './InView';
import { AXIS_COLOURS } from '../lib/taste';


// Starts as a soft pink bud and takes on the colour of the strongest craving.
function blend(p: Profile) {
  const vals = Object.keys(AXIS_COLOURS).map((a) => [a, p[a as keyof Profile] as number] as const);
  vals.sort((a, b) => b[1] - a[1]);
  const mean = vals.reduce((s, v) => s + v[1], 0) / vals.length;
  const [first, second] = vals;
  const lead = new Color(AXIS_COLOURS[first[0]]).lerp(new Color(AXIS_COLOURS[second[0]]), 0.25);
  const strength = Math.min(1, (first[1] - mean) / 2.5 + 0.25);
  return new Color('#F2B2AA').lerp(lead, strength);
}

/** Bud: a squishy taste-bud character. Colour, wobble and speed follow the sliders; eyes follow the cursor. */
function Bud({ profile, excited }: { profile: Profile; excited: number }) {
  const body = useRef<Mesh>(null);
  const eyes = useRef<Group>(null);
  const root = useRef<Group>(null);
  const target = useMemo(() => blend(profile), [profile]);
  const mat = useRef<any>(null);

  useFrame((s, dt) => {
    if (mat.current) {
      mat.current.color.lerp(target, 0.06);
      mat.current.distort = MathUtils.lerp(mat.current.distort, 0.18 + profile.spice * 0.06, 0.05);
      mat.current.speed = 1 + profile.tangy * 0.7;
    }
    if (eyes.current) {
      eyes.current.position.x = MathUtils.lerp(eyes.current.position.x, s.pointer.x * 0.12, 0.1);
      eyes.current.position.y = MathUtils.lerp(eyes.current.position.y, 0.22 + s.pointer.y * 0.08, 0.1);
    }
    if (root.current) {
      // a happy hop when new results arrive
      const t = s.clock.elapsedTime - excited;
      const hop = excited > 0 && t < 0.9 ? Math.sin((t / 0.9) * Math.PI) * 0.35 : 0;
      root.current.position.y = MathUtils.lerp(root.current.position.y, hop, 0.3);
      const squash = 1 + profile.rich * 0.03;
      root.current.scale.set(squash, 1 / squash + hop * 0.15, squash);
      if (!reducedMotion()) root.current.rotation.y = Math.sin(s.clock.elapsedTime * 0.6) * 0.15;
    }
    void dt;
  });

  return (
    <group ref={root}>
      <mesh ref={body} castShadow>
        <sphereGeometry args={[1, 96, 96]} />
        <MeshDistortMaterial ref={mat} color="#E58FA0" roughness={0.35} metalness={0.05} distort={0.25} speed={2} />
      </mesh>
      <group ref={eyes} position={[0, 0.22, 0.86]}>
        {[-0.28, 0.28].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <mesh>
              <sphereGeometry args={[0.15, 32, 32]} />
              <meshStandardMaterial color="#FFF8EE" roughness={0.3} />
            </mesh>
            <mesh position={[0, 0, 0.1]}>
              <sphereGeometry args={[0.08, 24, 24]} />
              <meshStandardMaterial color="#21150F" roughness={0.2} />
            </mesh>
            <mesh position={[0.03, 0.04, 0.17]}>
              <sphereGeometry args={[0.022, 12, 12]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        ))}
        <mesh position={[0, -0.24, 0.14]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.13, 0.03, 12, 32, Math.PI]} />
          <meshStandardMaterial color="#4A0A12" />
        </mesh>
        {[-0.46, 0.46].map((x) => (
          <mesh key={x} position={[x, -0.18, -0.04]} scale={[1, 0.6, 0.3]}>
            <sphereGeometry args={[0.1, 20, 20]} />
            <meshBasicMaterial color="#F07C8A" transparent opacity={0.7} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function TasteBudScene({ profile, dishModel, excited }: { profile: Profile; dishModel?: string; excited: number }) {
  const still = reducedMotion();
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0.4, 5.4], fov: 35 }} gl={{ alpha: true }}>
      <Suspense fallback={null}>
        <Lights shadowY={-1.25} shadowOpacity={0.3} />
        <Float speed={still ? 0 : 2} rotationIntensity={0.2} floatIntensity={0.5}>
          <group position={[dishModel ? -0.8 : 0, 0.05, 0]} scale={0.82}>
            <Bud profile={profile} excited={excited} />
          </group>
        </Float>
        {dishModel && (
          <Float speed={still ? 0 : 1.6} rotationIntensity={0.8} floatIntensity={0.8}>
            <Spinner key={dishModel}>
              <FoodModel name={dishModel} size={1.05} position={[1.15, -0.2, 0.4]} />
            </Spinner>
          </Float>
        )}
      </Suspense>
    </Canvas>
  );
}

function Spinner({ children }: { children: React.ReactNode }) {
  const ref = useRef<Group>(null);
  useFrame(() => {
    if (!ref.current) return;
    const s = MathUtils.lerp(ref.current.scale.x, 1, 0.12);
    ref.current.scale.setScalar(s);
  });
  return (
    <group ref={ref} scale={0.01}>
      {children}
    </group>
  );
}
