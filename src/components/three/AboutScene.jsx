import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Monochrome obsidian 3D neural lattice for the About section.
 */
export default function AboutScene() {
  const groupRef = useRef(null);
  const ringRef = useRef(null);

  const satelliteNodes = useMemo(() => {
    const coords = [];
    const count = 12;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.65;
      coords.push([
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi),
      ]);
    }
    return coords;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.14;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.2 + Math.sin(t * 0.35) * 0.08,
        delta * 2.5
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.2;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 5, 4]} intensity={1.4} color="#ffffff" />
      <pointLight position={[-3, -2, 3]} intensity={8} color="#93c5fd" />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        rotateSpeed={0.6}
      />

      <Float speed={1.4} floatIntensity={0.28} rotationIntensity={0.1}>
        <group ref={groupRef}>
          <mesh>
            <dodecahedronGeometry args={[0.75, 0]} />
            <meshStandardMaterial color="#18181b" roughness={0.22} metalness={0.88} />
          </mesh>

          <mesh scale={1.4}>
            <icosahedronGeometry args={[1, 1]} />
            <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.22} />
          </mesh>

          <mesh ref={ringRef} rotation={[1.1, 0.3, 0]}>
            <torusGeometry args={[1.92, 0.01, 12, 100]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.3} />
          </mesh>

          {satelliteNodes.map((pos, idx) => (
            <mesh key={idx} position={pos}>
              <sphereGeometry args={[0.055, 12, 12]} />
              <meshStandardMaterial
                color={idx % 3 === 0 ? '#93c5fd' : '#e4e4e7'}
                emissive={idx % 3 === 0 ? '#60a5fa' : '#ffffff'}
                emissiveIntensity={0.6}
              />
            </mesh>
          ))}
        </group>
      </Float>
    </>
  );
}
