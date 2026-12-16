import { useEffect, useState } from 'react';
import {
  ACESFilmicToneMapping,
  AmbientLight,
  Box3,
  DirectionalLight,
  PerspectiveCamera,
  PMREMGenerator,
  SRGBColorSpace,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { modelUrl } from './FoodModel';

// Renders each 3D model once into a transparent PNG for menu-list thumbnails.
// One shared renderer, one job at a time, results cached for the session.

const cache = new Map<string, string>();
const pending = new Map<string, Promise<string>>();
let renderer: WebGLRenderer | null = null;
let envTex: ReturnType<PMREMGenerator['fromScene']>['texture'] | null = null;
let queue: Promise<unknown> = Promise.resolve();
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const SIZE = 320;

function getRenderer() {
  if (!renderer) {
    renderer = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setSize(SIZE, SIZE, false);
    renderer.setPixelRatio(1);
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.toneMapping = ACESFilmicToneMapping;
    const pmrem = new PMREMGenerator(renderer);
    envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  }
  return renderer;
}

async function render(name: string): Promise<string> {
  const gltf = await loader.loadAsync(modelUrl(name));
  const r = getRenderer();
  const scene = new Scene();
  scene.environment = envTex;
  scene.add(new AmbientLight(0xffffff, 0.6));
  const sun = new DirectionalLight(0xfff1e0, 2);
  sun.position.set(2, 4, 3);
  scene.add(sun);

  const obj = gltf.scene;
  const box = new Box3().setFromObject(obj);
  const size = box.getSize(new Vector3());
  const centre = box.getCenter(new Vector3());
  obj.position.sub(centre);
  obj.rotation.y = -0.5;
  obj.updateMatrixWorld(true);
  scene.add(obj);

  const radius = size.length() / 2;
  const cam = new PerspectiveCamera(30, 1, radius / 50, radius * 40);
  const dist = radius / Math.sin((30 * Math.PI) / 360);
  cam.position.set(0, dist * 0.45, dist * 0.9);
  cam.lookAt(0, 0, 0);

  r.render(scene, cam);
  return r.domElement.toDataURL('image/png');
}

export function getThumb(name: string): Promise<string> {
  if (cache.has(name)) return Promise.resolve(cache.get(name)!);
  if (!pending.has(name)) {
    const p = (queue = queue.then(() => render(name))).then((url) => {
      cache.set(name, url as string);
      return url as string;
    }) as Promise<string>;
    pending.set(name, p);
  }
  return pending.get(name)!;
}

export function useThumb(name?: string) {
  const [url, setUrl] = useState<string | null>(name ? cache.get(name) ?? null : null);
  useEffect(() => {
    if (!name) return;
    let live = true;
    getThumb(name)
      .then((u) => live && setUrl(u))
      .catch(() => live && setUrl(null));
    return () => {
      live = false;
    };
  }, [name]);
  return url;
}
