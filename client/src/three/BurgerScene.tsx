import { Suspense, useLayoutEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import type { MotionValue } from 'framer-motion';
import {
  BufferGeometry,
  CircleGeometry,
  Color,
  DoubleSide,
  LatheGeometry,
  MathUtils,
  Matrix4,
  PlaneGeometry,
  Quaternion,
  Vector2,
  Vector3,
  type Group,
  type InstancedMesh,
} from 'three';
import { Lights } from './Lights';
import { reducedMotion } from './InView';
import { PauseOffscreen, glSettings } from './canvas';

// A burger built from code, layer by layer. Each layer drops in as `progress` (0–1) passes its turn.

const R = 1; // bun radius

/** Lathe profile helper: points (radius, height) from the axis outwards. */
const lathe = (pts: [number, number][], seg = 64) => new LatheGeometry(pts.map(([x, y]) => new Vector2(x, y)), seg);

function bottomBunGeo() {
  return lathe([
    [0, 0],
    [0.86, 0],
    [0.97, 0.05],
    [1.0, 0.14],
    [0.99, 0.24],
    [0.95, 0.3],
    [0, 0.3],
  ]);
}

function topBunGeo() {
  const pts: [number, number][] = [[0, 0]];
  pts.push([0.97, 0], [1.02, 0.06]);
  for (let i = 0; i <= 16; i++) {
    const a = (i / 16) * (Math.PI / 2);
    pts.push([1.02 * Math.cos(a), 0.06 + 0.72 * Math.sin(a)]);
  }
  return lathe(pts);
}

function pattyGeo() {
  const g = lathe([
    [0, 0],
    [1.02, 0],
    [1.08, 0.08],
    [1.08, 0.2],
    [1.02, 0.28],
    [0, 0.28],
  ]);
  // a little char and lumpiness
  const p = g.attributes.position;
  const v = new Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = Math.sin(v.x * 9.1) * Math.cos(v.z * 8.3) * 0.025 + Math.sin((v.x + v.z) * 21) * 0.01;
    p.setY(i, v.y + n);
  }
  g.computeVertexNormals();
  return g;
}

function cheeseGeo() {
  const g = new PlaneGeometry(1.95, 1.95, 48, 48);
  g.rotateX(-Math.PI / 2);
  g.rotateY(Math.PI / 4);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const z = p.getZ(i);
    const d = Math.hypot(x, z);
    const over = Math.max(0, d - 1.06);
    p.setY(i, -over * over * 1.4 - over * 0.45); // melts over the patty edge
  }
  g.computeVertexNormals();
  return g;
}

function lettuceGeo() {
  const g = new CircleGeometry(1.2, 96, 0, Math.PI * 2);
  g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const z = p.getZ(i);
    const d = Math.hypot(x, z);
    const a = Math.atan2(z, x);
    const ruffle = Math.max(0, d - 0.7) * (Math.sin(a * 14) * 0.12 + Math.sin(a * 31) * 0.04);
    p.setY(i, ruffle - Math.max(0, d - 0.9) * 0.18);
  }
  g.computeVertexNormals();
  return g;
}

function onionGeo() {
  return lathe(
    Array.from({ length: 17 }, (_, i) => {
      const a = (i / 16) * Math.PI * 2;
      return [0.42 + Math.cos(a) * 0.04, Math.sin(a) * 0.03] as [number, number];
    }),
    48
  );
}

/** Sesame seeds scattered over the top bun. */
function Seeds() {
  const ref = useRef<InstancedMesh>(null);
  const count = 70;
  useLayoutEffect(() => {
    {
      const m = ref.current;
      if (!m) return;
      const mat = new Matrix4();
      const q = new Quaternion();
      const up = new Vector3(0, 1, 0);
      for (let i = 0; i < count; i++) {
        // golden-angle spread over the upper dome
        const t = (i + 0.5) / count;
        const phi = Math.acos(1 - t * 0.85);
        const theta = i * 2.399963;
        const x = 1.02 * Math.sin(phi) * Math.cos(theta);
        const z = 1.02 * Math.sin(phi) * Math.sin(theta);
        const y = 0.06 + 0.72 * Math.cos(phi);
        const n = new Vector3(x / 1.02, (y - 0.06) / 0.72, z / 1.02).normalize();
        q.setFromUnitVectors(up, n);
        const spin = new Quaternion().setFromAxisAngle(n, theta);
        q.premultiply(spin);
        mat.compose(new Vector3(x, y, z), q, new Vector3(1, 1, 1));
        m.setMatrixAt(i, mat);
      }
      m.instanceMatrix.needsUpdate = true;
    }
  }, []);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} castShadow>
      <sphereGeometry args={[0.045, 10, 8]} />
      <meshStandardMaterial color="#F6E7C1" roughness={0.6} />
    </instancedMesh>
  );
}

type Layer = { y: number; render: () => JSX.Element; label: string };

function useLayers(): Layer[] {
  return useMemo(() => {
    const bun = new Color('#C9822F');
    const crumb = new Color('#F0D2A0');
    const bottom = bottomBunGeo();
    const top = topBunGeo();
    const patty = pattyGeo();
    const cheese = cheeseGeo();
    const lettuce = lettuceGeo();
    const onion = onionGeo();
    const tomato: BufferGeometry = lathe([
      [0, 0],
      [0.5, 0],
      [0.52, 0.05],
      [0.5, 0.1],
      [0, 0.1],
    ]);
    return [
      {
        y: 0,
        label: 'Bun',
        render: () => (
          <group>
            <mesh geometry={bottom} castShadow receiveShadow>
              <meshStandardMaterial color={bun} roughness={0.55} />
            </mesh>
            <mesh position={[0, 0.301, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <circleGeometry args={[0.95, 64]} />
              <meshStandardMaterial color={crumb} roughness={0.9} />
            </mesh>
          </group>
        ),
      },
      {
        y: 0.31,
        label: 'Patty',
        render: () => (
          <mesh geometry={patty} castShadow receiveShadow>
            <meshStandardMaterial color="#4B2A18" roughness={0.85} />
          </mesh>
        ),
      },
      {
        y: 0.6,
        label: 'Cheese',
        render: () => (
          <mesh geometry={cheese} castShadow receiveShadow>
            <meshStandardMaterial color="#F4B228" roughness={0.35} side={DoubleSide} />
          </mesh>
        ),
      },
      {
        y: 0.64,
        label: 'Lettuce',
        render: () => (
          <mesh geometry={lettuce} castShadow receiveShadow>
            <meshStandardMaterial color="#7DBA45" roughness={0.5} side={DoubleSide} />
          </mesh>
        ),
      },
      {
        y: 0.68,
        label: 'Tomato',
        render: () => (
          <group>
            {[
              [-0.42, 0.18],
              [0.42, -0.05],
              [-0.05, -0.5],
            ].map(([x, z], i) => (
              <mesh key={i} geometry={tomato} position={[x, 0, z]} castShadow receiveShadow>
                <meshStandardMaterial color="#D8352A" roughness={0.3} />
              </mesh>
            ))}
          </group>
        ),
      },
      {
        y: 0.79,
        label: 'Onion',
        render: () => (
          <group>
            {[
              [0.25, 0.3, 1],
              [-0.3, -0.25, 0.8],
            ].map(([x, z, s], i) => (
              <mesh key={i} geometry={onion} position={[x, 0, z]} scale={s} castShadow>
                <meshStandardMaterial color="#EBD3E6" roughness={0.35} />
              </mesh>
            ))}
          </group>
        ),
      },
      {
        y: 0.83,
        label: 'Top bun',
        render: () => (
          <group>
            <mesh geometry={top} castShadow receiveShadow>
              <meshStandardMaterial color={bun} roughness={0.45} />
            </mesh>
            <Seeds />
          </group>
        ),
      },
    ];
  }, []);
}

function Burger({ progress }: { progress: MotionValue<number> }) {
  const layers = useLayers();
  const refs = useRef<(Group | null)[]>([]);
  const root = useRef<Group>(null);
  const still = reducedMotion();

  useFrame((s, dt) => {
    const p = still ? 1 : progress.get();
    const n = layers.length;
    const time = s.clock.elapsedTime;
    const GAP = 0.42; // spacing of the exploded stack
    let topFall = 0;
    layers.forEach((l, i) => {
      const g = refs.current[i];
      if (!g) return;
      // every layer is always on screen: it hovers in an exploded stack, then drops into place in turn
      const start = (i / n) * 0.8;
      const local = MathUtils.clamp((p - start) / (0.8 / n + 0.05), 0, 1);
      const fall = 1 - Math.pow(1 - local, 3);
      if (i === n - 1) topFall = fall;
      const bounce = local > 0.75 && local < 1 ? Math.sin(((local - 0.75) / 0.25) * Math.PI) * 0.05 : 0;
      const hover = still ? 0 : Math.sin(time * 1.4 + i * 0.9) * 0.035 * (1 - fall);
      g.position.y = l.y + i * GAP * (1 - fall) + bounce + hover;
      g.rotation.y = (1 - fall) * Math.sin(time * 0.5 + i) * 0.25;
    });
    // camera frames the stack by its highest piece (the top bun, which lands last), so nothing is ever cut off
    const k = topFall;
    const ty = MathUtils.lerp(0.95, 0.05, k);
    const zoom = MathUtils.lerp(1.6, 1, k);
    s.camera.position.set(0, 2.3 * zoom + ty * 0.4, 6.9 * zoom);
    s.camera.lookAt(0, ty, 0);
    if (root.current && !still) root.current.rotation.y += dt * 0.25 + s.pointer.x * 0.002;
  });

  return (
    <group ref={root} position={[0, -0.75, 0]} scale={R}>
      {layers.map((l, i) => (
        <group key={l.label} ref={(g) => (refs.current[i] = g)}>
          {l.render()}
        </group>
      ))}
    </group>
  );
}

export default function BurgerScene({ progress }: { progress: MotionValue<number> }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 2.3, 6.9], fov: 30 }} gl={glSettings()}>
      <PauseOffscreen />
      <Suspense fallback={null}>
        <Lights shadowY={-0.76} shadowOpacity={0.6} shadowSize={3} />
        <Burger progress={progress} />
      </Suspense>
    </Canvas>
  );
}


