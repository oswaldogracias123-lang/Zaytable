import { ContactShadows, Environment, Lightformer } from '@react-three/drei';

/** Warm studio lighting built from light-formers, so no HDR file is downloaded at runtime. */
export function Lights({ shadowY = -1, shadowOpacity = 0.35 }: { shadowY?: number; shadowOpacity?: number }) {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} color="#fff1e0" castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-4, 2, -2]} intensity={0.5} color="#ffd9cf" />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={2.2} color="#fff4e6" position={[0, 4, 3]} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#ffe0d6" position={[-5, 1, 0]} rotation-y={Math.PI / 2} scale={[6, 4, 1]} />
        <Lightformer form="rect" intensity={1} color="#fffaf2" position={[5, 1, 0]} rotation-y={-Math.PI / 2} scale={[6, 4, 1]} />
        <Lightformer form="circle" intensity={0.8} color="#6b0f1a" position={[0, -3, -4]} scale={4} />
      </Environment>
      <ContactShadows position={[0, shadowY, 0]} opacity={shadowOpacity} scale={10} blur={2.6} far={4} color="#4a0a12" />
    </>
  );
}
