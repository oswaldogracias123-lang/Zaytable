import { useLayoutEffect, useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import { BackSide, BoxGeometry, CanvasTexture, Color, Mesh, MeshBasicMaterial, PlaneGeometry, PMREMGenerator, Scene } from 'three';

/**
 * Warm studio reflections, baked once from a tiny scene of glowing panels (no HDR file,
 * no extra loaders), plus a soft painted shadow that costs nothing per frame.
 */
function StudioEnvironment() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  useLayoutEffect(() => {
    const room = new Scene();
    const box = new Mesh(new BoxGeometry(14, 10, 14), new MeshBasicMaterial({ color: new Color('#5a4038'), side: BackSide }));
    room.add(box);
    const panel = (color: string, intensity: number, pos: [number, number, number], w: number, h: number) => {
      const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(color).multiplyScalar(intensity) }));
      m.position.set(...pos);
      m.lookAt(0, 0, 0);
      room.add(m);
    };
    panel('#fff4e6', 3.2, [0, 4.5, 3], 8, 3); // key, above and in front
    panel('#ffe0d6', 1.6, [-6, 1, 0], 6, 4); // warm fill, left
    panel('#fffaf2', 1.4, [6, 1, 0], 6, 4); // fill, right
    panel('#6b0f1a', 1.2, [0, -3, -5], 5, 5); // burgundy bounce
    const pmrem = new PMREMGenerator(gl);
    const env = pmrem.fromScene(room, 0.04).texture;
    scene.environment = env;
    room.traverse((o) => {
      const m = o as Mesh;
      if (m.isMesh) {
        m.geometry.dispose();
        (m.material as MeshBasicMaterial).dispose();
      }
    });
    pmrem.dispose();
    return () => {
      if (scene.environment === env) scene.environment = null;
      env.dispose();
    };
  }, [gl, scene]);
  return null;
}

let shadowTex: CanvasTexture | null = null;
function shadowTexture() {
  if (shadowTex) return shadowTex;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(74,10,18,1)');
  r.addColorStop(0.45, 'rgba(74,10,18,0.55)');
  r.addColorStop(1, 'rgba(74,10,18,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
  shadowTex = new CanvasTexture(c);
  return shadowTex;
}

/** A soft painted shadow on the ground, under the dish. */
export function SoftShadow({ y = 0, size = 3, opacity = 0.35 }: { y?: number; size?: number; opacity?: number }) {
  const tex = useMemo(shadowTexture, []);
  return (
    <mesh position={[0, y + 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={-1}>
      <planeGeometry args={[size, size * 0.8]} />
      <meshBasicMaterial map={tex} transparent opacity={opacity} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

export function Lights({
  shadowY = -1,
  shadowOpacity = 0.35,
  shadowSize = 3,
}: {
  shadowY?: number;
  /** 0 leaves the shadow out (place a <SoftShadow> yourself). */
  shadowOpacity?: number;
  shadowSize?: number;
}) {
  return (
    <>
      <StudioEnvironment />
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} color="#fff1e0" />
      <directionalLight position={[-4, 2, -2]} intensity={0.5} color="#ffd9cf" />
      {shadowOpacity > 0 && <SoftShadow y={shadowY} size={shadowSize} opacity={shadowOpacity} />}
    </>
  );
}
