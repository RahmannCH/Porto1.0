import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface CyberGridProps {
  isOverclocked?: boolean;
}

export const CyberGrid = ({ isOverclocked = false }: CyberGridProps) => {
  const ringsRef = useRef<THREE.Group>(null);

  useFrame((_state, delta) => {
    if (ringsRef.current) {
      const speed = isOverclocked ? 0.6 : 0.2;
      ringsRef.current.rotation.z += delta * speed;
    }
  });

  return (
    <group position={[0, -2.8, 0]}>
      {/* HD Reflective Cyber Mirror Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[70, 70]} />
        <MeshReflectorMaterial
          blur={[400, 100]}
          resolution={1024}
          mirror={0.7}
          mixBlur={0.8}
          mixStrength={3}
          roughness={0.2}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color={isOverclocked ? '#200511' : '#050a18'}
          metalness={0.9}
        />
      </mesh>

      {/* Cyberpunk Holographic Floor Rings */}
      <group ref={ringsRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <mesh>
          <ringGeometry args={[4, 4.08, 64]} />
          <meshBasicMaterial color={isOverclocked ? '#ff0055' : '#00f0ff'} transparent opacity={0.6} side={THREE.DoubleSide} />
        </mesh>
        <mesh>
          <ringGeometry args={[7.5, 7.6, 64]} />
          <meshBasicMaterial color={isOverclocked ? '#7928ca' : '#ff0077'} transparent opacity={0.4} side={THREE.DoubleSide} />
        </mesh>
        <mesh>
          <ringGeometry args={[11.5, 11.62, 64]} />
          <meshBasicMaterial color={isOverclocked ? '#ff0055' : '#00f0ff'} transparent opacity={0.3} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
};
