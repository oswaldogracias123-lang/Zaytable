import { useEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

type Props = Partial<
  Pick<
    OrbitControls,
    'enableZoom' | 'enablePan' | 'minPolarAngle' | 'maxPolarAngle' | 'rotateSpeed' | 'minDistance' | 'maxDistance' | 'autoRotate' | 'autoRotateSpeed'
  >
> & { target?: [number, number, number] };

/** Drag to turn: three's own OrbitControls, without pulling in a helper library. */
export function Orbit({ target, ...opts }: Props) {
  const camera = useThree((s) => s.camera);
  const el = useThree((s) => s.gl.domElement);
  const controls = useMemo(() => new OrbitControls(camera, el), [camera, el]);
  useEffect(() => {
    Object.assign(controls, { enableDamping: true, ...opts });
    if (target) controls.target.set(...target);
    controls.update();
  });
  useEffect(() => () => controls.dispose(), [controls]);
  useFrame((_, dt) => controls.update(dt));
  return null;
}
