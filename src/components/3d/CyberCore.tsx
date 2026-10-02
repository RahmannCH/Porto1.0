import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Torus, Sparkles, Octahedron } from '@react-three/drei';
import * as THREE from 'three';

interface CyberCoreProps {
  position?: [number, number, number];
  onClick?: () => void;
}

export const CyberCore = ({ position = [0, 0, 0], onClick }: CyberCoreProps) => {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const midRingRef = useRef<THREE.Mesh>(null);
  const coreCrystalRef = useRef<THREE.Mesh>(null);
  const plasmaRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (outerRingRef.current) {
      outerRingRef.current.rotation.x += delta * 0.45;
      outerRingRef.current.rotation.y += delta * 0.65;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.y -= delta * 0.55;
      midRingRef.current.rotation.z += delta * 0.35;
    }
    if (coreCrystalRef.current) {
      coreCrystalRef.current.rotation.y += delta * 0.8;
      coreCrystalRef.current.rotation.x += delta * 0.4;
    }
    if (plasmaRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.08;
      plasmaRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group position={position} onClick={onClick}>
      <Float speed={2.5} rotationIntensity={1.2} floatIntensity={1.8}>
        {/* Core Quantum Faceted Crystal */}
        <Octahedron ref={coreCrystalRef} args={[1.3, 0]}>
          <meshPhysicalMaterial
            color="#00f0ff"
            emissive="#0044ff"
            emissiveIntensity={0.6}
            roughness={0.1}
            metalness={0.2}
            transmission={0.85}
            thickness={1.5}
            ior={1.7}
            reflectivity={0.9}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </Octahedron>

        {/* Inner Pulsing Plasma Energy Core */}
        <Sphere ref={plasmaRef} args={[0.7, 32, 32]}>
          <MeshDistortMaterial
            color="#ff0077"
            emissive="#ff0077"
            emissiveIntensity={1.8}
            distort={0.5}
            speed={4}
            roughness={0.2}
          />
        </Sphere>

        {/* Heavy Gyro Ring 1 (Beveled Metallic Gold/Cyan) */}
        <Torus ref={outerRingRef} args={[2.3, 0.08, 24, 100]}>
          <meshStandardMaterial
            color="#00f0ff"
            emissive="#0088cc"
            emissiveIntensity={0.8}
            metalness={0.95}
            roughness={0.1}
          />
        </Torus>

        {/* Gyro Ring 2 (Neon Magenta Metallic) */}
        <Torus ref={midRingRef} args={[1.85, 0.06, 24, 100]}>
          <meshStandardMaterial
            color="#ff0077"
            emissive="#ff0077"
            emissiveIntensity={1.2}
            metalness={0.9}
            roughness={0.15}
          />
        </Torus>

        {/* Dense Glowing Cyber Particles */}
        <Sparkles count={100} scale={4.5} size={3.5} speed={0.5} color="#00f0ff" />
        <Sparkles count={60} scale={3.5} size={4} speed={0.8} color="#ff0077" />
      </Float>
    </group>
  );
};
