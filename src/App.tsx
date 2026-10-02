import { useState, useEffect, useRef } from 'react';
import { Scene3D } from './components/3d/Scene3D';
import { HUD } from './components/ui/HUD';
import { CyberTerminal } from './components/ui/CyberTerminal';
import { CertificateGallery } from './components/ui/CertificateGallery';
import { useKonamiCode } from './hooks/useKonamiCode';
import type { SectionId } from './data/portfolio';
import { sound } from './utils/sound';

export function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentSection, setCurrentSection] = useState<SectionId>('hero');
  const [isFreeCamera, setIsFreeCamera] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isAmbientPlaying, setIsAmbientPlaying] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isCertificatesOpen, setIsCertificatesOpen] = useState(false);
  const [activeBlade, setActiveBlade] = useState<number | null>(null);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  const { isOverclocked, toggleOverclock } = useKonamiCode();
  const containerRef = useRef<HTMLDivElement>(null);

  // Synchronize native vertical scroll with 3D camera progression
  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) return;
      const progress = window.scrollY / scrollHeight;
      setScrollProgress(progress);

      // Section threshold checkpoints for 6 nodes
      if (progress < 0.15) {
        setCurrentSection('hero');
      } else if (progress < 0.35) {
        setCurrentSection('about');
      } else if (progress < 0.55) {
        setCurrentSection('skills');
      } else if (progress < 0.72) {
        setCurrentSection('experience');
      } else if (progress < 0.88) {
        setCurrentSection('timeline');
      } else {
        setCurrentSection('contact');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (section: SectionId) => {
    if (section === 'certificates') {
      setIsCertificatesOpen(true);
      return;
    }

    setCurrentSection(section);
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;

    let targetP = 0;
    if (section === 'hero') targetP = 0;
    else if (section === 'about') targetP = 0.22;
    else if (section === 'skills') targetP = 0.45;
    else if (section === 'experience') targetP = 0.65;
    else if (section === 'timeline') targetP = 0.82;
    else if (section === 'contact') targetP = 1.0;

    window.scrollTo({
      top: targetP * scrollHeight,
      behavior: 'smooth'
    });
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    sound.enabled = next;
  };

  const toggleAmbient = () => {
    if (isAmbientPlaying) {
      sound.stopAmbient();
      setIsAmbientPlaying(false);
    } else {
      sound.startAmbient();
      setIsAmbientPlaying(true);
    }
  };

  return (
    <div ref={containerRef} className="relative bg-[#05060f] min-h-screen text-slate-100 selection:bg-cyan-500 selection:text-black">
      {/* 3D WebGL Canvas Layer */}
      <Scene3D
        scrollProgress={scrollProgress}
        isFreeCamera={isFreeCamera}
        isOverclocked={isOverclocked}
        activeBlade={activeBlade}
        onSelectBlade={(idx) => setActiveBlade(idx === activeBlade ? null : idx)}
        activeSkill={activeSkill}
        onSelectSkill={(id) => setActiveSkill(id)}
      />

      {/* 2D Cyberpunk UI HUD Layer */}
      <HUD
        currentSection={currentSection}
        onNavigate={handleNavigate}
        isFreeCamera={isFreeCamera}
        onToggleFreeCamera={() => setIsFreeCamera(!isFreeCamera)}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        isAmbientPlaying={isAmbientPlaying}
        onToggleAmbient={toggleAmbient}
        isOverclocked={isOverclocked}
        onToggleOverclock={toggleOverclock}
        onOpenTerminal={() => setIsTerminalOpen(true)}
        onOpenCertificates={() => setIsCertificatesOpen(true)}
        activeSkill={activeSkill}
        onCloseSkillModal={() => setActiveSkill(null)}
      />

      {/* Interactive CLI Terminal */}
      <CyberTerminal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        onNavigate={handleNavigate}
        onOpenCertificates={() => {
          setIsTerminalOpen(false);
          setIsCertificatesOpen(true);
        }}
        isOverclocked={isOverclocked}
        onToggleOverclock={toggleOverclock}
      />

      {/* Interactive Certificate & Credentials Vault */}
      <CertificateGallery
        isOpen={isCertificatesOpen}
        onClose={() => setIsCertificatesOpen(false)}
      />

      {/* Virtual Scroll Extender for smooth tracking */}
      <div className="h-[600vh] pointer-events-none" />
    </div>
  );
}

export default App;
