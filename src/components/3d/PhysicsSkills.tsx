import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Torus, Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { sound } from '../../utils/sound';

interface PhysicsSkillsProps {
  position?: [number, number, number];
  activeSkill: string | null;
  onSelectSkill: (id: string | null) => void;
}

export const PhysicsSkills = ({ position = [0, 0, 0], activeSkill, onSelectSkill }: PhysicsSkillsProps) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {PORTFOLIO_DATA.skills.map((skill, index) => {
        const angle = (index / PORTFOLIO_DATA.skills.length) * Math.PI * 2;
        const radius = 3.0;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = (index % 2 === 0 ? 0.7 : -0.7);
        const isActive = activeSkill === skill.id;

        return (
          <Float key={skill.id} speed={2} rotationIntensity={1.2} floatIntensity={1.4}>
            <group
              position={[x, y, z]}
              onClick={(e) => {
                e.stopPropagation();
                sound.playWarp();
                onSelectSkill(isActive ? null : skill.id);
              }}
              onPointerOver={() => sound.playHover()}
            >
              {/* Outer Crystal Glass Refraction Shell */}
              <Sphere args={[0.75, 32, 32]}>
                <meshPhysicalMaterial
                  color={skill.color}
                  roughness={0.08}
                  metalness={0.1}
                  transmission={0.88}
                  thickness={1.2}
                  ior={1.6}
                  reflectivity={0.9}
                  clearcoat={1}
                />
              </Sphere>

              {/* Inner Glowing Plasma Core */}
              <Sphere args={[0.42, 24, 24]}>
                <MeshDistortMaterial
                  color={skill.color}
                  emissive={skill.color}
                  emissiveIntensity={isActive ? 2.5 : 1.2}
                  distort={0.4}
                  speed={3}
                />
              </Sphere>

              {/* Orbiting Metallic Quantum Halo */}
              <Torus args={[0.95, 0.025, 16, 64]} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
                <meshStandardMaterial
                  color={skill.color}
                  emissive={skill.color}
                  emissiveIntensity={0.8}
                  metalness={0.9}
                  roughness={0.1}
                />
              </Torus>
            </group>
          </Float>
        );
      })}

      {/* Center Gravitational Singularity Core */}
      <Sphere args={[0.5, 32, 32]}>
        <meshStandardMaterial color="#00f0ff" emissive="#0088ff" emissiveIntensity={1.5} metalness={0.9} roughness={0.1} />
      </Sphere>
    </group>
  );
};
