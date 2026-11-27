import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Monochrome obsidian-to-white GPU-instanced 3D matrix wave.
 */
export default function OpenSourceWaveScene() {
  const meshRef = useRef(null);
  const cols = 20;
  const rows = 7;
  const count = cols * rows;

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const colorPalette = useMemo(
    () => [
      new THREE.Color('#141416'),
      new THREE.Color('#27272a'),
      new THREE.Color('#52525b'),
      new THREE.Color('#a1a1aa'),
      new THREE.Color('#f4f4f5'),
    ],
    []
  );

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const t = state.clock.elapsedTime;
    const px = state.pointer.x * 2.5;
    const py = state.pointer.y * 1.5;

    let idx = 0;
    for (let x = 0; x < cols; x++) {
      for (let z = 0; z < rows; z++) {
        const posX = (x - cols / 2 + 0.5) * 0.48;
        const posZ = (z - rows / 2 + 0.5) * 0.48;
        const dist = Math.hypot(posX - px, posZ + py);
        const wave =
          Math.sin(x * 0.42 + t * 1.2) * 0.22 +
          Math.cos(z * 0.55 + t * 1.0) * 0.16 +
          Math.exp(-dist * 0.45) * 0.45;

        const height = Math.max(0.14, 0.25 + wave * 0.52);
        dummy.position.set(posX, height * 0.5 - 0.35, posZ);
        dummy.scale.set(1, height * 2.4, 1);
        dummy.updateMatrix();
        mesh.setMatrixAt(idx, dummy.matrix);

        const shadeIdx = Math.min(
          colorPalette.length - 1,
          Math.max(0, Math.floor((wave + 0.4) * 3.2))
        );
        mesh.setColorAt(idx, colorPalette[shadeIdx]);
        idx++;
      }
    }

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 4]} intensity={1.4} color="#ffffff" />
      <pointLight position={[-4, 3, -3]} intensity={8} color="#93c5fd" />

      <group rotation={[0.42, -0.18, 0]} position={[0, -0.2, 0]}>
        <instancedMesh ref={meshRef} args={[null, null, count]}>
          <boxGeometry args={[0.36, 0.36, 0.36]} />
          <meshStandardMaterial roughness={0.3} metalness={0.7} />
        </instancedMesh>
      </group>
    </>
  );
}
