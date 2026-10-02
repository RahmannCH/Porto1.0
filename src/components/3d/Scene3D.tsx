import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Environment } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import * as THREE from 'three';
import { CyberCore } from './CyberCore';
import { ServerRack } from './ServerRack';
import { PhysicsSkills } from './PhysicsSkills';
import { TimeTunnel } from './TimeTunnel';
import { ContactTerminal } from './ContactTerminal';
import { CyberGrid } from './CyberGrid';

interface Scene3DProps {
  scrollProgress: number;
  isFreeCamera: boolean;
  isOverclocked: boolean;
  activeBlade: number | null;
  onSelectBlade: (index: number) => void;
  activeSkill: string | null;
  onSelectSkill: (id: string | null) => void;
}

// Camera framing: Object shifted right (x: 1.8 - 2.4) to let HUD breathe on the left
const CameraManager = ({
  scrollProgress,
  isFreeCamera,
  isOverclocked,
}: {
  scrollProgress: number;
  isFreeCamera: boolean;
  isOverclocked: boolean;
}) => {
  const targetPos = new THREE.Vector3();
  const lookAtPos = new THREE.Vector3();

  useFrame((state) => {
    if (isFreeCamera) return;

    const p = Math.min(Math.max(scrollProgress, 0), 1);
    const mouseX = state.pointer.x * (isOverclocked ? 0.8 : 0.4);
    const mouseY = state.pointer.y * (isOverclocked ? 0.8 : 0.4);

    // Dynamic right offset so 3D objects sit at right 40% of viewport
    const offsetX = 1.6;

    if (p < 0.2) {
      // Hero
      const t = p / 0.2;
      targetPos.set(offsetX + mouseX, THREE.MathUtils.lerp(0, -10, t) + mouseY, THREE.MathUtils.lerp(5, 1, t));
      lookAtPos.set(offsetX, THREE.MathUtils.lerp(0, -10, t), THREE.MathUtils.lerp(0, -5, t));
    } else if (p < 0.4) {
      // About
      const t = (p - 0.2) / 0.2;
      targetPos.set(offsetX + mouseX, THREE.MathUtils.lerp(-10, -20, t) + mouseY, THREE.MathUtils.lerp(1, -3, t));
      lookAtPos.set(offsetX, THREE.MathUtils.lerp(-10, -20, t), THREE.MathUtils.lerp(-5, -10, t));
    } else if (p < 0.6) {
      // Skills
      const t = (p - 0.4) / 0.2;
      targetPos.set(offsetX + mouseX, THREE.MathUtils.lerp(-20, -32, t) + mouseY, THREE.MathUtils.lerp(-3, -8, t));
      lookAtPos.set(offsetX, THREE.MathUtils.lerp(-20, -32, t), THREE.MathUtils.lerp(-10, -16, t));
    } else if (p < 0.8) {
      // Experience & Timeline
      const t = (p - 0.6) / 0.2;
      targetPos.set(offsetX + mouseX, THREE.MathUtils.lerp(-32, -44, t) + mouseY, THREE.MathUtils.lerp(-8, -14, t));
      lookAtPos.set(offsetX, THREE.MathUtils.lerp(-32, -44, t), THREE.MathUtils.lerp(-16, -20, t));
    } else {
      // Contact
      const t = (p - 0.8) / 0.2;
      targetPos.set(offsetX + mouseX, THREE.MathUtils.lerp(-44, -44, t) + mouseY, -14);
      lookAtPos.set(offsetX, -44, -20);
    }

    state.camera.position.lerp(targetPos, isOverclocked ? 0.12 : 0.07);
    state.camera.lookAt(lookAtPos);
  });

  return null;
};

export const Scene3D = ({
  scrollProgress,
  isFreeCamera,
  isOverclocked,
  activeBlade,
  onSelectBlade,
  activeSkill,
  onSelectSkill,
}: Scene3DProps) => {
  return (
    <div className="fixed inset-0 pointer-events-auto z-0">
      <Canvas
        camera={{ position: [1.6, 0, 5], fov: 55 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={[isOverclocked ? '#12020a' : '#040711']} />

        {/* Photorealistic Lighting & HDRI Studio reflections */}
        <ambientLight intensity={isOverclocked ? 0.8 : 0.5} />
        <directionalLight position={[10, 15, 10]} intensity={2} color={isOverclocked ? '#ff0055' : '#00f0ff'} />
        <pointLight position={[-10, -10, -5]} intensity={2.5} color={isOverclocked ? '#00f0ff' : '#ff0077'} />
        <pointLight position={[3, 2, 2]} intensity={2} color="#7928ca" />
        <Environment preset="city" />

        {/* Deep Space Background Stars */}
        <Stars radius={100} depth={50} count={isOverclocked ? 6000 : 3500} factor={4} saturation={0} fade speed={isOverclocked ? 2.5 : 1} />

        {/* Dynamic Reflective Cyber Floor */}
        <CyberGrid isOverclocked={isOverclocked} />

        {/* Camera Control */}
        <CameraManager scrollProgress={scrollProgress} isFreeCamera={isFreeCamera} isOverclocked={isOverclocked} />
        {isFreeCamera && <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />}

        {/* 3D Core Nodes (Positioned for balanced asymmetrical split) */}
        <CyberCore position={[1.6, 0, 0]} />
        <ServerRack position={[1.6, -10, -5]} activeBlade={activeBlade} onSelectBlade={onSelectBlade} />
        <PhysicsSkills position={[1.6, -20, -10]} activeSkill={activeSkill} onSelectSkill={onSelectSkill} />
        <TimeTunnel position={[1.6, -32, -15]} />
        <ContactTerminal position={[1.6, -44, -20]} />

        {/* AAA Post-Processing Pipeline (Bloom, Vignette, Chromatic Aberration) */}
        <EffectComposer>
          <Bloom
            luminanceThreshold={0.2}
            luminanceSmoothing={0.9}
            intensity={isOverclocked ? 1.8 : 1.2}
            mipmapBlur
          />
          <ChromaticAberration
            offset={isOverclocked ? new THREE.Vector2(0.003, 0.003) : new THREE.Vector2(0.001, 0.001)}
            radialModulation={false}
            modulationOffset={0}
          />
          <Vignette eskil={false} offset={0.15} darkness={1.1} />
        </EffectComposer>
      </Canvas>
    </div>
  );
};
