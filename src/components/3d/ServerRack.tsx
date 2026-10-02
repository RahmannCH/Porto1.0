import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Box, Text, Html } from '@react-three/drei';
import * as THREE from 'three';
import { sound } from '../../utils/sound';

interface ServerRackProps {
  position?: [number, number, number];
  activeBlade: number | null;
  onSelectBlade: (index: number) => void;
}

const SERVER_DATA = [
  {
    title: "NODE 01: IDENTITY MATRIX",
    desc: "Muhammad Nur Rahman | S1 Ilmu Komputer FMIPA ULM. Software Architect & 3D Interactive Graphics Specialist.",
    color: "#00f0ff",
    status: "ONLINE / VERIFIED"
  },
  {
    title: "NODE 02: BEM & LEADERSHIP",
    desc: "Eksekutif Muda BEM (Kemasyarakatan & Media Kreatif). Advokasi publik, branding visual, dan kepemimpinan organisasi.",
    color: "#ff0077",
    status: "ACTIVE LEADERSHIP"
  },
  {
    title: "NODE 03: CYBERSECURITY & MC",
    desc: "Pemateri Keamanan Digital (HIMAKOM Mengabdi) & Master of Ceremonies (RKIK, HIMAKOM Visit, Tapak Desa).",
    color: "#00ff66",
    status: "PUBLIC ENGAGEMENT"
  },
  {
    title: "NODE 04: TJKT INFRASTRUCTURE",
    desc: "Alumni SMKN 1 Banjarmasin (TJKT). Ahli jaringan komputer, routing, switching, dan manajemen server modern.",
    color: "#7928ca",
    status: "INFRASTRUCTURE OK"
  }
];

export const ServerRack = ({ position = [0, 0, 0], activeBlade, onSelectBlade }: ServerRackProps) => {
  const rackRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (rackRef.current) {
      rackRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.12;
    }
  });

  return (
    <group ref={rackRef} position={position}>
      {/* Heavy Industrial Outer Mainframe Frame */}
      <RoundedBox args={[3.2, 5.4, 1.4]} radius={0.08} smoothness={4} position={[0, 0, 0]}>
        <meshStandardMaterial color="#080c14" metalness={0.92} roughness={0.18} />
      </RoundedBox>

      {/* Cyber Visor Glass Front Cover */}
      <Box args={[2.9, 5.1, 0.05]} position={[0, 0, 0.72]}>
        <meshPhysicalMaterial
          color="#00f0ff"
          transparent
          opacity={0.12}
          roughness={0.05}
          metalness={0.1}
          transmission={0.9}
          thickness={0.2}
        />
      </Box>

      {/* Server Blades (Detailed Modules) */}
      {SERVER_DATA.map((blade, idx) => {
        const yPos = 1.6 - idx * 1.05;
        const isSelected = activeBlade === idx;

        return (
          <group
            key={idx}
            position={[0, yPos, isSelected ? 0.45 : 0.15]}
            onClick={(e) => {
              e.stopPropagation();
              sound.playLaser();
              onSelectBlade(isSelected ? -1 : idx);
            }}
            onPointerOver={() => sound.playHover()}
          >
            {/* Blade Unit Body */}
            <RoundedBox args={[2.7, 0.78, 1.1]} radius={0.04} smoothness={4}>
              <meshStandardMaterial
                color={isSelected ? "#152033" : "#0d1422"}
                emissive={blade.color}
                emissiveIntensity={isSelected ? 0.35 : 0.08}
                metalness={0.88}
                roughness={0.25}
              />
            </RoundedBox>

            {/* Glowing Status Light Strip */}
            <Box args={[2.5, 0.04, 0.02]} position={[0, -0.32, 0.56]}>
              <meshBasicMaterial color={blade.color} />
            </Box>

            {/* Active Status LED */}
            <Box args={[0.15, 0.15, 0.04]} position={[-1.1, 0.1, 0.56]}>
              <meshBasicMaterial color={isSelected ? "#00ff66" : blade.color} />
            </Box>

            {/* Blade Label (Integrated on Unit) */}
            <Text position={[-0.9, 0.1, 0.56]} fontSize={0.11} color="#ffffff" anchorX="left" anchorY="middle">
              {blade.title}
            </Text>
            <Text position={[-0.9, -0.12, 0.56]} fontSize={0.08} color={blade.color} anchorX="left" anchorY="middle">
              STATUS: {blade.status}
            </Text>

            {/* Holographic Blade Details Modal */}
            {isSelected && (
              <Html position={[0, 0.9, 0.7]} center distanceFactor={9}>
                <div className="w-80 p-4 rounded-2xl cyber-card box-glow-cyan border border-cyan-400 text-left pointer-events-auto shadow-2xl">
                  <div className="flex items-center justify-between border-b border-cyan-500/40 pb-1.5 mb-2">
                    <span className="text-xs font-mono font-bold text-cyan-400">{blade.title}</span>
                    <span className="text-[9px] px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 font-mono border border-cyan-700">
                      SECURE VAULT
                    </span>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed font-sans">{blade.desc}</p>
                </div>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
};
