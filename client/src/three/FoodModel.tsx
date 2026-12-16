import { useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import { Box3, Group, Mesh, Vector3 } from 'three';
import type { ThreeElements } from '@react-three/fiber';

type Props = ThreeElements['group'] & {
  name: string;
  /** Largest dimension in world units after normalising. */
  size?: number;
  /** Rest the model's base on y = 0 instead of centring it. */
  ground?: boolean;
};

export const modelUrl = (name: string) => `/models/${name}.glb`;

/** Loads a CC0 Poly Haven food model and normalises its size and pivot. */
export function FoodModel({ name, size = 1, ground = false, ...props }: Props) {
  const { scene } = useGLTF(modelUrl(name));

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
        m.castShadow = true;
        m.receiveShadow = true;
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

export const ALL_MODELS = [
  'croissant',
  'strawberry_chocolate_cake',
  'carrot_cake',
  'carved_wooden_plate',
  'lemon',
  'food_lime_01',
  'food_pomegranate_01',
  'food_kiwi_01',
  'food_avocado_01',
  'food_ginger_01',
  'tea_set_01',
];
