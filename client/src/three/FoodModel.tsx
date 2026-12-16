import { useMemo } from 'react';
import { Box3, Group, Mesh, Vector3 } from 'three';
import { useLoader, type ThreeElements } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

type Props = ThreeElements['group'] & {
  name: string;
  /** Largest dimension in world units after normalising. */
  size?: number;
  /** Rest the model's base on y = 0 instead of centring it. */
  ground?: boolean;
};

import { ASSET_VERSION } from './thumbs';

const withMeshopt = (l: GLTFLoader) => {
  l.setMeshoptDecoder(MeshoptDecoder);
};

export const modelUrl = (name: string) => `/models/${name}.glb?v=${ASSET_VERSION}`;

/** Starts downloading a dish so it is ready before it is shown. */
export const preloadModel = (name: string) => useLoader.preload(GLTFLoader, modelUrl(name), withMeshopt);

/** Loads a photo-scanned dish (meshopt + WebP) and normalises its size and pivot. */
export function FoodModel({ name, size = 1, ground = false, ...props }: Props) {
  const { scene } = useLoader(GLTFLoader, modelUrl(name), withMeshopt);

  const object = useMemo(() => {
    const inner = scene.clone(true);
    const box = new Box3().setFromObject(inner);
    const dims = new Vector3();
    const centre = new Vector3();
    box.getSize(dims);
    box.getCenter(centre);
    inner.position.set(-centre.x, ground ? -box.min.y : -centre.y, -centre.z);
    inner.traverse((o) => {
      const m = o as Mesh;
      if (m.isMesh) {
        m.frustumCulled = false;
      }
    });
    const outer = new Group();
    outer.add(inner);
    outer.scale.setScalar(size / Math.max(dims.x, dims.y, dims.z));
    return outer;
  }, [scene, size, ground]);

  return (
    <group {...props}>
      <primitive object={object} />
    </group>
  );
}
