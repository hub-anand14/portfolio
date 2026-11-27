import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Transparent 3D atmospheric depth layer (subtle floating wireframe + dust)
 * designed to float seamlessly over hero-bg.webp without obscuring the gradient.
 */
export default function HeroScene({ isMobile = false }) {
  const particlesRef = useRef(null);
  const cageRef = useRef(null);

  const particlePositions = useMemo(() => {
    const count = isMobile ? 90 : 190;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const radius = 2.8 + ((i * 73) % 100) * 0.05;
      const theta = ((i * 137.5) % 360) * (Math.PI / 180);
      const phi = (((i * 53) % 180) - 90) * (Math.PI / 180);
      positions[i3] = radius * Math.cos(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * 0.75;
      positions[i3 + 2] = radius * Math.cos(phi) * Math.sin(theta) - 1.5;
    }
    return positions;
  }, [isMobile]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (particlesRef.current) {
      particlesRef.current.rotation.y = THREE.MathUtils.lerp(
        particlesRef.current.rotation.y,
        state.pointer.x * 0.14 + t * 0.018,
        Math.min(1, delta * 2)
      );
      particlesRef.current.rotation.x = THREE.MathUtils.lerp(
        particlesRef.current.rotation.x,
        -state.pointer.y * 0.08,
        Math.min(1, delta * 2)
      );
    }
    if (cageRef.current) {
      cageRef.current.rotation.y += delta * 0.09;
      cageRef.current.rotation.x = THREE.MathUtils.lerp(
        cageRef.current.rotation.x,
        state.pointer.y * 0.18,
        Math.min(1, delta * 2.5)
      );
    }
  });

  return (
    <>
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.024}
          color="#ffffff"
          transparent
          opacity={0.35}
          sizeAttenuation
        />
      </points>

      <Float speed={1.2} floatIntensity={0.22}>
        <mesh ref={cageRef} position={[0, 0, -2.2]} scale={isMobile ? 1.3 : 1.75}>
          <icosahedronGeometry args={[1.35, 1]} />
          <meshBasicMaterial
            color="#ffffff"
            wireframe
            transparent
            opacity={0.075}
          />
        </mesh>
      </Float>
    </>
  );
}
