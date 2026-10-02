import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Cylinder, Torus, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface ContactTerminalProps {
  position?: [number, number, number];
}

export const ContactTerminal = ({ position = [0, 0, 0] }: ContactTerminalProps) => {
  const laserRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (laserRef.current) {
      const scaleY = 1 + Math.sin(state.clock.elapsedTime * 4) * 0.15;
      laserRef.current.scale.set(1, scaleY, 1);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.8;
    }
  });

  return (
    <group position={position}>
      {/* Base Platform */}
      <Cylinder args={[2.5, 2.8, 0.4, 32]} position={[0, -2, 0]}>
        <meshStandardMaterial color="#0b0f19" metalness={0.9} roughness={0.2} />
      </Cylinder>

      {/* Cyber Base Ring */}
      <Torus ref={ringRef} args={[2.6, 0.05, 16, 64]} position={[0, -1.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color="#00f0ff" />
      </Torus>

      {/* Quantum Transmission Laser Beam */}
      <Cylinder ref={laserRef} args={[0.08, 0.25, 6, 32]} position={[0, 1, 0]}>
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.6} />
      </Cylinder>

      <Cylinder args={[0.03, 0.1, 6.2, 16]} position={[0, 1, 0]}>
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
      </Cylinder>

      {/* Floating Uplink Particles */}
      <Sparkles count={50} scale={[2, 6, 2]} size={3} speed={1.2} color="#00f0ff" position={[0, 1, 0]} />
    </group>
  );
};
