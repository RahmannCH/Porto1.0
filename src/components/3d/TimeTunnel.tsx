import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Torus, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { PORTFOLIO_DATA } from '../../data/portfolio';

interface TimeTunnelProps {
  position?: [number, number, number];
}

export const TimeTunnel = ({ position = [0, 0, 0] }: TimeTunnelProps) => {
  const tunnelRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (tunnelRef.current) {
      tunnelRef.current.children.forEach((child, i) => {
        child.rotation.z += delta * (0.25 + i * 0.05);
      });
    }
  });

  return (
    <group ref={tunnelRef} position={position}>
      {PORTFOLIO_DATA.timeline.map((_, index) => {
        const zOffset = -index * 3.5;
        const ringColor = index === 0 ? "#00f0ff" : index === 1 ? "#ff0077" : "#7928ca";

        return (
          <group key={index} position={[0, 0, zOffset]}>
            {/* Beveled Hexagonal Portal Ring */}
            <Torus args={[2.6, 0.08, 24, 6]}>
              <meshStandardMaterial
                color={ringColor}
                emissive={ringColor}
                emissiveIntensity={1.2}
                metalness={0.9}
                roughness={0.1}
              />
            </Torus>

            {/* Inner Holographic Shield */}
            <Torus args={[2.5, 0.02, 16, 6]}>
              <meshBasicMaterial color="#ffffff" transparent opacity={0.6} />
            </Torus>

            <Sparkles count={40} scale={4} size={3} speed={0.8} color={ringColor} />
          </group>
        );
      })}
    </group>
  );
};
