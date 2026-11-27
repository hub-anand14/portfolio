import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Monochrome architectural 3D Orbiting Stack Constellation.
 */
export default function SkillsConstellationScene({
  categories,
  activeIndex,
  onSelectCategory,
}) {
  const orbitRef = useRef(null);

  useFrame((state, delta) => {
    if (orbitRef.current) {
      orbitRef.current.rotation.y += delta * 0.14;
      orbitRef.current.rotation.x = THREE.MathUtils.lerp(
        orbitRef.current.rotation.x,
        state.pointer.y * 0.16 + 0.22,
        delta * 2
      );
    }
  });

  const radius = 2.15;

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 5, 4]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-4, -3, 3]} intensity={8} color="#93c5fd" />

      <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.6} />

      <group ref={orbitRef}>
        <Float speed={1.4} floatIntensity={0.2}>
          <mesh>
            <icosahedronGeometry args={[0.58, 1]} />
            <meshStandardMaterial color="#18181b" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh scale={0.76}>
            <icosahedronGeometry args={[1, 1]} />
            <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.32} />
          </mesh>
        </Float>

        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, 0.008, 12, 100]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.22} />
        </mesh>

        {categories.map((cat, idx) => {
          const angle = (idx / categories.length) * Math.PI * 2;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          const y = Math.sin(angle * 2) * 0.32;
          const isSelected = activeIndex === idx;

          return (
            <group key={cat.category} position={[x, y, z]}>
              <mesh
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectCategory(idx);
                }}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  document.body.style.cursor = 'pointer';
                }}
                onPointerOut={() => {
                  document.body.style.cursor = 'auto';
                }}
                scale={isSelected ? 1.35 : 1}
              >
                <octahedronGeometry args={[0.22, 0]} />
                <meshStandardMaterial
                  color={isSelected ? '#ffffff' : '#52525b'}
                  emissive={isSelected ? '#ffffff' : '#000000'}
                  emissiveIntensity={isSelected ? 0.5 : 0}
                  roughness={0.2}
                  metalness={0.8}
                />
              </mesh>

              <Html
                center
                distanceFactor={8}
                position={[0, 0.42, 0]}
                style={{ pointerEvents: 'none' }}
              >
                <div
                  className={`whitespace-nowrap px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider border border-dashed backdrop-blur-md transition-all ${
                    isSelected
                      ? 'border-white/70 bg-white/15 text-white'
                      : 'border-white/20 bg-black/70 text-white/60'
                  }`}
                >
                  {cat.category}
                </div>
              </Html>
            </group>
          );
        })}
      </group>
    </>
  );
}
