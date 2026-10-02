import { useState } from 'react';
import {
  Volume2, VolumeX, Eye, Navigation, Terminal, Mail, Code2, Send,
  Sparkles, Cpu, Layers, MessageSquare, Zap, Radio, Award, Users, CheckCircle2
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import type { SectionId } from '../../data/portfolio';
import { sound } from '../../utils/sound';
import confetti from 'canvas-confetti';

interface HUDProps {
  currentSection: SectionId;
  onNavigate: (section: SectionId) => void;
  isFreeCamera: boolean;
  onToggleFreeCamera: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  isAmbientPlaying: boolean;
  onToggleAmbient: () => void;
  isOverclocked: boolean;
  onToggleOverclock: () => void;
  onOpenTerminal: () => void;
  onOpenCertificates: () => void;
  activeSkill: string | null;
  onCloseSkillModal: () => void;
}

export const HUD = ({
  currentSection,
  onNavigate,
  isFreeCamera,
  onToggleFreeCamera,
  soundEnabled,
  onToggleSound,
  isAmbientPlaying,
  onToggleAmbient,
  isOverclocked,
  onToggleOverclock,
  onOpenTerminal,
  onOpenCertificates,
  activeSkill,
  onCloseSkillModal,
}: HUDProps) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState<string | null>(null);

  const selectedSkillData = PORTFOLIO_DATA.skills.find(s => s.id === activeSkill);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playLaser();
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
    setFormStatus('TRANSMISI SUKSES! PESAN TERKIRIM KE QUANTUM SERVER.');
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setFormStatus(null);
    }, 4000);
  };

  return (
    <div className="relative z-10 pointer-events-none w-full min-h-screen flex flex-col justify-between p-4 md:p-8">
      {/* TOP HUD BAR */}
      <header className={`flex items-center justify-between pointer-events-auto backdrop-blur-md border rounded-2xl px-5 py-3 shadow-lg transition-all duration-500 ${
        isOverclocked
          ? 'bg-red-950/80 border-pink-500/60 box-glow-pink'
          : 'bg-slate-950/80 border-cyan-500/30'
      }`}>
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full animate-ping ${isOverclocked ? 'bg-pink-500' : 'bg-cyan-400'}`} />
          <span className={`font-mono font-bold text-base md:text-lg tracking-wider ${isOverclocked ? 'text-pink-400' : 'text-cyan-400'}`}>
            RAHMAN.SYS // {isOverclocked ? 'HYPER-DRIVE 4.8GHz' : '2026'}
          </span>
        </div>

        {/* Navigation items */}
        <nav className="hidden md:flex items-center space-x-5 text-xs font-mono">
          {(['hero', 'about', 'skills', 'experience', 'timeline', 'contact'] as SectionId[]).map((sec) => (
            <button
              key={sec}
              onClick={() => {
                sound.playClick();
                onNavigate(sec);
              }}
              className={`transition-all duration-200 uppercase ${
                currentSection === sec
                  ? `${isOverclocked ? 'text-pink-400 glow-pink' : 'text-cyan-400 glow-cyan'} font-bold scale-110`
                  : 'text-slate-400 hover:text-cyan-300'
              }`}
            >
              {sec}
            </button>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center space-x-2">
          {/* Certificate Vault Button */}
          <button
            onClick={() => {
              sound.playLaser();
              onOpenCertificates();
            }}
            title="Buka Certificate & Credentials Vault"
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-950 to-slate-900 border border-cyan-500/50 text-cyan-400 hover:border-cyan-400 transition text-xs font-mono"
          >
            <Award size={15} />
            <span className="hidden sm:inline">SERTIFIKAT</span>
          </button>

          {/* Terminal Launcher */}
          <button
            onClick={() => {
              sound.playClick();
              onOpenTerminal();
            }}
            title="Buka Interactive Terminal CLI"
            className="p-2 rounded-lg bg-slate-900 border border-cyan-500/40 text-cyan-400 hover:bg-cyan-950 transition"
          >
            <Terminal size={15} />
          </button>

          {/* Overclock Toggle */}
          <button
            onClick={() => {
              sound.playOverclock();
              onToggleOverclock();
            }}
            title="Overclock Hyper-Drive 3D Mode"
            className={`p-2 rounded-lg border transition ${
              isOverclocked
                ? 'bg-pink-600 text-white border-pink-400 shadow-lg shadow-pink-600/50'
                : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-pink-400'
            }`}
          >
            <Zap size={15} />
          </button>

          {/* Ambient Drone Synth Audio */}
          <button
            onClick={() => {
              sound.playClick();
              onToggleAmbient();
            }}
            title={isAmbientPlaying ? 'Matikan Ambient Drone' : 'Nyalakan Ambient Drone Synth'}
            className={`p-2 rounded-lg border transition ${
              isAmbientPlaying
                ? 'bg-cyan-600 text-white border-cyan-400 shadow-md shadow-cyan-600/40'
                : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-cyan-300'
            }`}
          >
            <Radio size={15} />
          </button>

          {/* Sound FX Toggle */}
          <button
            onClick={() => {
              sound.playClick();
              onToggleSound();
            }}
            title="Toggle SFX Feedback"
            className="p-2 rounded-lg bg-slate-900 border border-cyan-500/40 text-cyan-400 hover:bg-cyan-950 transition"
          >
            {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          {/* Orbit / Story Mode Toggle */}
          <button
            onClick={() => {
              sound.playClick();
              onToggleFreeCamera();
            }}
            title={isFreeCamera ? 'Switch to Story Scroll' : 'Switch to Free 3D Orbit Camera'}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border transition ${
              isFreeCamera
                ? 'bg-cyan-500 text-black border-cyan-400 font-bold'
                : 'bg-slate-900 text-cyan-400 border-cyan-500/40 hover:bg-cyan-950'
            }`}
          >
            {isFreeCamera ? <Navigation size={13} /> : <Eye size={13} />}
            <span>{isFreeCamera ? 'ORBIT' : 'STORY'}</span>
          </button>
        </div>
      </header>

      {/* DYNAMIC HUD CONTENT OVERLAYS - ASYMMETRICAL LEFT ALIGNED FRAME */}
      <main className="flex-1 flex items-center justify-start my-6">
        {/* HERO SECTION OVERLAY */}
        {currentSection === 'hero' && (
          <div className={`max-w-xl pointer-events-auto cyber-card p-6 md:p-8 rounded-3xl border animate-fade-in ${
            isOverclocked ? 'border-pink-500/60 box-glow-pink' : 'border-cyan-500/40 box-glow-cyan'
          }`}>
            <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-mono mb-4 border ${
              isOverclocked
                ? 'bg-pink-950/80 border-pink-500 text-pink-400'
                : 'bg-cyan-950/80 border-cyan-500 text-cyan-400'
            }`}>
              <Sparkles size={14} />
              <span>{isOverclocked ? 'HYPER-DRIVE 3D ENGINE ACTIVE' : 'NEXT-GEN 3D PORTFOLIO HUB'}</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-2">
              {PORTFOLIO_DATA.profile.name}
            </h1>
            <p className="text-cyan-400 font-mono text-xs md:text-sm font-semibold mb-3">
              {PORTFOLIO_DATA.profile.title}
            </p>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed mb-6">
              {PORTFOLIO_DATA.profile.tagline}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => {
                  sound.playClick();
                  onNavigate('about');
                }}
                className={`px-6 py-2.5 rounded-xl text-slate-950 font-bold font-mono text-xs hover:scale-105 transition shadow-lg ${
                  isOverclocked
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 shadow-pink-500/30'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-600 shadow-cyan-500/30'
                }`}
              >
                MASUK KE VAULT 3D
              </button>
              <button
                onClick={() => {
                  sound.playLaser();
                  onOpenCertificates();
                }}
                className="px-6 py-2.5 rounded-xl bg-slate-900/80 border border-cyan-500/50 text-cyan-300 font-mono text-xs hover:bg-cyan-950 transition flex items-center space-x-2"
              >
                <Award size={14} />
                <span>LIHAT SERTIFIKAT</span>
              </button>
            </div>
          </div>
        )}

        {/* ABOUT SECTION STATS */}
        {currentSection === 'about' && (
          <div className="max-w-xl pointer-events-auto cyber-card p-6 md:p-8 rounded-3xl border border-cyan-500/40 animate-fade-in">
            <div className="flex items-center justify-between border-b border-cyan-500/30 pb-3 mb-4">
              <div className="flex items-center space-x-2">
                <Cpu className="text-cyan-400" size={20} />
                <h2 className="text-base font-mono font-bold text-cyan-400">IDENTITY & ARCHITECTURE MATRIX</h2>
              </div>
              <span className="text-[10px] font-mono text-slate-400">KLIK RAK SERVER DI CANVAS 3D</span>
            </div>
            <p className="text-xs text-slate-300 mb-6 leading-relaxed">
              {PORTFOLIO_DATA.profile.bio}
            </p>
            <div className="grid grid-cols-2 gap-3">
              {PORTFOLIO_DATA.profile.stats.map((st, i) => (
                <div key={i} className="p-3 rounded-xl bg-slate-950/60 border border-cyan-500/20 text-center">
                  <div className="text-xl font-black text-cyan-400 font-mono">{st.value}</div>
                  <div className="text-[10px] text-slate-300 font-semibold">{st.label}</div>
                  <div className="text-[9px] text-cyan-600 font-mono mt-0.5">{st.sub}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SKILLS SECTION OVERLAY */}
        {currentSection === 'skills' && (
          <div className="max-w-xl pointer-events-auto cyber-card p-6 rounded-3xl border border-cyan-500/40 animate-fade-in">
            <div className="flex items-center justify-between mb-4 border-b border-cyan-500/30 pb-2">
              <div className="flex items-center space-x-2">
                <Layers className="text-pink-500" size={20} />
                <h2 className="text-base font-mono font-bold text-white">ORBITAL SKILL MATRICES</h2>
              </div>
              <span className="text-[10px] font-mono text-cyan-400">PUTAR / KLIK ORB 3D DI LAYAR</span>
            </div>
            <div className="space-y-3">
              {PORTFOLIO_DATA.skills.map((s) => (
                <div
                  key={s.id}
                  style={{ borderColor: `${s.color}40` }}
                  className="p-3 rounded-xl bg-slate-950/70 border hover:scale-[1.01] transition"
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-xs text-white">{s.name}</span>
                    <span style={{ color: s.color }} className="font-mono text-xs font-bold">{s.level}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mb-1.5">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{ width: `${s.level}%`, backgroundColor: s.color }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-400 leading-snug">{s.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EXPERIENCE & ORGANIZATIONAL MATRIX */}
        {currentSection === 'experience' && (
          <div className="max-w-xl pointer-events-auto cyber-card p-6 rounded-3xl border border-cyan-500/40 animate-fade-in max-h-[75vh] flex flex-col">
            <div className="flex items-center justify-between mb-3 border-b border-cyan-500/30 pb-2">
              <div className="flex items-center space-x-2">
                <Users className="text-cyan-400" size={18} />
                <h2 className="text-sm font-mono font-bold text-cyan-400">
                  LEADERSHIP & PUBLIC ENGAGEMENT
                </h2>
              </div>
              <button
                onClick={() => {
                  sound.playLaser();
                  onOpenCertificates();
                }}
                className="text-[10px] font-mono text-cyan-300 hover:text-white px-2 py-0.5 rounded bg-cyan-950 border border-cyan-700 flex items-center space-x-1"
              >
                <Award size={11} />
                <span>BUKTI SERTIFIKAT</span>
              </button>
            </div>

            <div className="overflow-y-auto space-y-3 pr-1">
              {PORTFOLIO_DATA.experiences.map((exp) => (
                <div
                  key={exp.id}
                  style={{ borderColor: `${exp.color}40` }}
                  className="p-3.5 rounded-2xl bg-slate-950/80 border hover:box-glow-cyan transition flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span
                        style={{ color: exp.color, borderColor: `${exp.color}60` }}
                        className="text-[9px] font-mono px-2 py-0.5 rounded-full border bg-slate-900"
                      >
                        {exp.type}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 font-semibold">{exp.period}</span>
                    </div>
                    <h3 className="font-bold text-xs text-white mb-0.5">{exp.role}</h3>
                    <p className="text-[11px] text-cyan-400 font-mono mb-1.5">{exp.organization}</p>
                    <p className="text-[11px] text-slate-300 leading-relaxed mb-2">{exp.description}</p>
                  </div>

                  <div className="space-y-1 pt-1.5 border-t border-slate-800/80">
                    {exp.highlights.map((h, i) => (
                      <div key={i} className="flex items-start space-x-1.5 text-[10px] text-slate-400">
                        <CheckCircle2 size={11} className="text-cyan-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TIMELINE OVERLAY */}
        {currentSection === 'timeline' && (
          <div className="max-w-xl pointer-events-auto cyber-card p-6 rounded-3xl border border-purple-500/40 animate-fade-in">
            <div className="flex items-center space-x-2 mb-4 border-b border-purple-500/30 pb-2">
              <Terminal className="text-purple-400" size={18} />
              <h2 className="text-sm font-mono font-bold text-purple-300">TIME TUNNEL PROTOCOL</h2>
            </div>
            <div className="space-y-3">
              {PORTFOLIO_DATA.timeline.map((t, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-950/60 border border-purple-500/20">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-mono text-[10px] text-purple-400 font-bold">{t.phase} // {t.year}</span>
                  </div>
                  <h3 className="text-xs font-bold text-white mb-1">{t.title}</h3>
                  <p className="text-[11px] text-slate-300 leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CONTACT TERMINAL OVERLAY */}
        {currentSection === 'contact' && (
          <div className="max-w-xl pointer-events-auto cyber-card p-6 rounded-3xl border border-cyan-500/40 animate-fade-in">
            <div className="flex items-center space-x-2 mb-3 border-b border-cyan-500/30 pb-2">
              <Send className="text-cyan-400" size={16} />
              <h2 className="text-sm font-mono font-bold text-cyan-400">QUANTUM TRANSMISSION LINK</h2>
            </div>
            <form onSubmit={handleFormSubmit} className="space-y-2.5">
              <div>
                <input
                  type="text"
                  required
                  placeholder="Nama Pengirim // Alias"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950/80 border border-cyan-500/30 text-white placeholder-slate-500 text-xs font-mono focus:outline-none focus:border-cyan-400"
                />
              </div>
              <div>
                <input
                  type="email"
                  required
                  placeholder="Email Transmisi"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950/80 border border-cyan-500/30 text-white placeholder-slate-500 text-xs font-mono focus:outline-none focus:border-cyan-400"
                />
              </div>
              <div>
                <textarea
                  required
                  rows={3}
                  placeholder="Pesan Kolaborasi / Tawaran / Diskusi Teknis..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950/80 border border-cyan-500/30 text-white placeholder-slate-500 text-xs font-mono focus:outline-none focus:border-cyan-400"
                />
              </div>
              {formStatus && (
                <div className="text-[11px] font-mono text-green-400 bg-green-950/40 p-2 rounded-lg border border-green-800">
                  {formStatus}
                </div>
              )}
              <button
                type="submit"
                className={`w-full py-2.5 rounded-xl text-slate-950 font-bold font-mono text-xs hover:scale-[1.01] transition shadow-lg flex items-center justify-center space-x-2 ${
                  isOverclocked
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 shadow-pink-500/30'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-600 shadow-cyan-500/30'
                }`}
              >
                <Send size={13} />
                <span>KIRIM TRANSMISI LASER</span>
              </button>
            </form>

            <div className="flex justify-center space-x-4 mt-3 pt-2 border-t border-cyan-500/20 text-slate-400">
              <a href={PORTFOLIO_DATA.profile.social.instagram} target="_blank" rel="noreferrer" title="Instagram" className="hover:text-pink-400 transition">
                <MessageSquare size={16} />
              </a>
              <a href={`mailto:${PORTFOLIO_DATA.profile.social.email}`} title="Email" className="hover:text-cyan-400 transition">
                <Mail size={16} />
              </a>
              <a href={PORTFOLIO_DATA.profile.social.github} target="_blank" rel="noreferrer" title="GitHub" className="hover:text-white transition">
                <Code2 size={16} />
              </a>
            </div>
          </div>
        )}
      </main>

      {/* SKILL DETAIL POPUP MODAL */}
      {selectedSkillData && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 pointer-events-auto">
          <div className="max-w-md w-full cyber-card p-6 rounded-3xl border border-cyan-400 box-glow-cyan animate-scale-in">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-mono font-bold text-lg text-cyan-400">{selectedSkillData.name}</h3>
              <button
                onClick={onCloseSkillModal}
                className="text-slate-400 hover:text-white font-mono text-sm px-2 py-1 bg-slate-900 rounded"
              >
                ESC / CLOSE
              </button>
            </div>
            <p className="text-sm text-slate-200 mb-4">{selectedSkillData.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {selectedSkillData.tags.map((t, idx) => (
                <span key={idx} className="text-xs px-2.5 py-1 rounded-full bg-cyan-950 text-cyan-300 font-mono border border-cyan-800">
                  #{t}
                </span>
              ))}
            </div>
            <button
              onClick={onCloseSkillModal}
              className="w-full py-2 rounded-xl bg-cyan-500 text-black font-bold font-mono text-xs"
            >
              KEMBALI KE ORBIT
            </button>
          </div>
        </div>
      )}

      {/* BOTTOM FOOTER HUD */}
      <footer className="flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-slate-500 pointer-events-auto pt-2">
        <div>&copy; 2026 MUHAMMAD NUR RAHMAN // ALL SYSTEMS OPERATIONAL</div>
        <div className="flex space-x-3 mt-1 sm:mt-0">
          <span>LATENCY: 12ms</span>
          <span>GPU: {isOverclocked ? 'OVERCLOCKED 120FPS' : 'ACCELERATED'}</span>
          <span>KONAMI CODE: ↑↑↓↓←→←→BA</span>
        </div>
      </footer>
    </div>
  );
};
