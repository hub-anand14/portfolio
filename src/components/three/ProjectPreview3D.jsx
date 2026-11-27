import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Monochrome obsidian wireframe 3D sculptural preview for project cards.
 */
export default function ProjectPreview3D({ archetype, hovered = false }) {
  const rootRef = useRef(null);
  const secondaryRef = useRef(null);

  useFrame((state, delta) => {
    const speed = hovered ? 0.8 : 0.28;
    if (rootRef.current) {
      rootRef.current.rotation.y += delta * speed;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        state.pointer.y * 0.28 + 0.2,
        delta * 3
      );
    }
    if (secondaryRef.current) {
      secondaryRef.current.rotation.z -= delta * speed * 1.3;
    }
  });

  const wireOpacity = hovered ? 0.55 : 0.25;

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[3, 4, 4]} intensity={1.4} color="#ffffff" />
      <pointLight position={[-3, -2, 3]} intensity={8} color="#93c5fd" />

      <Float speed={hovered ? 2.2 : 1.3} rotationIntensity={0.2} floatIntensity={0.3}>
        <group ref={rootRef}>
          {archetype === 'review-prism' && (
            <>
              <mesh position={[0, 0.24, 0]} rotation={[0.1, 0.2, 0]}>
                <boxGeometry args={[1.55, 0.24, 1.0]} />
                <meshStandardMaterial color="#18181b" metalness={0.85} roughness={0.22} />
              </mesh>
              <mesh position={[0, 0.24, 0]} rotation={[0.1, 0.2, 0]} scale={1.03}>
                <boxGeometry args={[1.55, 0.24, 1.0]} />
                <meshBasicMaterial color="#ffffff" wireframe transparent opacity={wireOpacity} />
              </mesh>
              <mesh ref={secondaryRef} position={[0, -0.18, 0.1]}>
                <octahedronGeometry args={[0.32, 0]} />
                <meshStandardMaterial color="#e4e4e7" metalness={0.9} roughness={0.15} />
              </mesh>
            </>
          )}

          {archetype === 'gym-torus' && (
            <>
              <mesh>
                <torusKnotGeometry args={[0.64, 0.18, 96, 16]} />
                <meshStandardMaterial color="#27272a" metalness={0.9} roughness={0.18} />
              </mesh>
              <mesh scale={1.03}>
                <torusKnotGeometry args={[0.64, 0.18, 48, 8]} />
                <meshBasicMaterial color="#ffffff" wireframe transparent opacity={wireOpacity} />
              </mesh>
              <mesh ref={secondaryRef} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[1.18, 0.012, 12, 80]} />
                <meshBasicMaterial color="#ffffff" transparent opacity={0.45} />
              </mesh>
            </>
          )}

          {archetype === 'turbine-core' && (
            <>
              <mesh>
                <cylinderGeometry args={[0.3, 0.3, 1.05, 18]} />
                <meshStandardMaterial color="#27272a" metalness={0.9} roughness={0.2} />
              </mesh>
              <group ref={secondaryRef}>
                {[0, 1, 2, 3, 4, 5].map((idx) => {
                  const angle = (idx / 6) * Math.PI * 2;
                  return (
                    <mesh
                      key={idx}
                      position={[Math.cos(angle) * 0.68, 0, Math.sin(angle) * 0.68]}
                      rotation={[0.3, angle, 0.4]}
                    >
                      <boxGeometry args={[0.5, 0.12, 0.28]} />
                      <meshStandardMaterial color="#e4e4e7" metalness={0.85} roughness={0.22} />
                    </mesh>
                  );
                })}
              </group>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[1.18, 0.012, 12, 72]} />
                <meshBasicMaterial color="#ffffff" transparent opacity={0.35} />
              </mesh>
            </>
          )}

          {archetype === 'library-cube' && (
            <>
              <mesh position={[-0.4, 0, 0]} rotation={[0, 0.2, 0.06]}>
                <boxGeometry args={[0.34, 1.25, 0.88]} />
                <meshStandardMaterial color="#18181b" metalness={0.8} roughness={0.25} />
              </mesh>
              <mesh position={[0.04, 0.1, 0.06]} rotation={[0, -0.1, 0]}>
                <boxGeometry args={[0.34, 1.38, 0.88]} />
                <meshStandardMaterial color="#e4e4e7" metalness={0.85} roughness={0.2} />
              </mesh>
              <mesh position={[0.48, -0.05, -0.04]} rotation={[0, 0.14, -0.06]}>
                <boxGeometry args={[0.34, 1.15, 0.88]} />
                <meshBasicMaterial color="#ffffff" wireframe transparent opacity={wireOpacity + 0.1} />
              </mesh>
            </>
          )}
        </group>
      </Float>
    </>
  );
}
