import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Monochrome architectural horizon ring & particle field for Contact.
 */
export default function ContactScene() {
  const ringRef = useRef(null);
  const cloudRef = useRef(null);

  const positions = useMemo(() => {
    const count = 200;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const angle = (i / count) * Math.PI * 10;
      const r = 1.6 + (i % 25) * 0.16;
      arr[i3] = Math.cos(angle) * r;
      arr[i3 + 1] = (((i * 29) % 100) / 100 - 0.5) * 3.6;
      arr[i3 + 2] = Math.sin(angle) * r - 1.5;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.08;
      ringRef.current.rotation.x = THREE.MathUtils.lerp(
        ringRef.current.rotation.x,
        1.18 + state.pointer.y * 0.12,
        delta * 2
      );
    }
    if (cloudRef.current) {
      cloudRef.current.rotation.y += delta * 0.035;
    }
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <Stars radius={36} depth={25} count={700} factor={2} saturation={0} fade speed={0.35} />

      <points ref={cloudRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.025} color="#d4d4d8" transparent opacity={0.45} />
      </points>

      <mesh ref={ringRef} position={[0, -0.4, -1]} rotation={[1.18, 0.2, 0]}>
        <torusGeometry args={[3.2, 0.01, 12, 120]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.22} />
      </mesh>
    </>
  );
}
