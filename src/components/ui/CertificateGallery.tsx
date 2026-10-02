import { useState } from 'react';
import { Award, ShieldCheck, ExternalLink, X, Filter } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import type { CertificateItem } from '../../data/portfolio';
import { sound } from '../../utils/sound';

interface CertificateGalleryProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CertificateGallery = ({ isOpen, onClose }: CertificateGalleryProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  if (!isOpen) return null;

  const categories = ['ALL', 'Cybersecurity & Tech', 'Leadership & Organization', 'Public Speaking'];

  const filteredCerts = selectedCategory === 'ALL'
    ? PORTFOLIO_DATA.certificates
    : PORTFOLIO_DATA.certificates.filter(c => c.category === selectedCategory);

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 pointer-events-auto animate-fade-in">
      <div className="w-full max-w-4xl cyber-card rounded-3xl border border-cyan-500/50 box-glow-cyan overflow-hidden flex flex-col max-h-[90vh]">
        {/* Gallery Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-cyan-500/30 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Award className="text-cyan-400" size={22} />
            <div>
              <h2 className="font-mono text-base md:text-lg font-bold text-cyan-400">
                VERIFIED CREDENTIALS & CERTIFICATION VAULT
              </h2>
              <p className="text-slate-400 text-xs font-mono">
                Portofolio Sertifikasi Resmi: Cybersecurity, BEM Leadership, & MC Public Speaking
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-900 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Filter Bar */}
        <div className="p-4 bg-slate-950/60 border-b border-cyan-500/20 flex flex-wrap gap-2 items-center">
          <Filter size={14} className="text-slate-500 mr-2" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                sound.playClick();
                setSelectedCategory(cat);
              }}
              className={`px-3 py-1 rounded-full text-xs font-mono transition ${
                selectedCategory === cat
                  ? 'bg-cyan-500 text-black font-bold shadow-md shadow-cyan-500/30'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Certificate Grid */}
        <div className="flex-1 p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCerts.map((cert) => (
            <div
              key={cert.id}
              onClick={() => {
                sound.playLaser();
                setActiveCert(cert);
              }}
              style={{ borderColor: `${cert.color}40` }}
              className="group cursor-pointer p-4 rounded-2xl bg-slate-950/80 border hover:scale-[1.03] transition flex flex-col justify-between hover:box-glow-cyan"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span
                    style={{ color: cert.color, borderColor: `${cert.color}60` }}
                    className="text-[10px] font-mono px-2 py-0.5 rounded-full border bg-slate-900"
                  >
                    {cert.category}
                  </span>
                  <span className="text-xs font-mono text-slate-500 font-bold">{cert.year}</span>
                </div>
                <h3 className="font-bold text-sm text-white group-hover:text-cyan-300 transition mb-1">
                  {cert.title}
                </h3>
                <p className="text-xs text-cyan-500 font-mono mb-2">{cert.issuer}</p>
                <p className="text-[11px] text-slate-400 leading-snug line-clamp-3 mb-3">
                  {cert.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1 mb-3">
                  {cert.tags.map((tag, idx) => (
                    <span key={idx} className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-900 text-slate-400">
                      #{tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-xs font-mono pt-2 border-t border-slate-800 text-slate-400 group-hover:text-cyan-400">
                  <span className="flex items-center space-x-1">
                    <ShieldCheck size={12} />
                    <span>VERIFIED VAULT</span>
                  </span>
                  <ExternalLink size={12} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Certificate Modal Lightbox (Detail View) */}
        {activeCert && (
          <div className="fixed inset-0 bg-black/85 z-60 flex items-center justify-center p-4 animate-scale-in">
            <div
              style={{ borderColor: `${activeCert.color}80` }}
              className="max-w-lg w-full cyber-card p-6 rounded-3xl border box-glow-cyan bg-slate-950 flex flex-col"
            >
              {/* Virtual Hologram Certificate Badge Header */}
              <div className="flex justify-between items-start mb-4 border-b border-cyan-500/30 pb-3">
                <div className="flex items-center space-x-2">
                  <ShieldCheck style={{ color: activeCert.color }} size={24} />
                  <div>
                    <h3 className="font-bold text-base text-white">{activeCert.title}</h3>
                    <p className="text-xs font-mono text-cyan-400">{activeCert.issuer} // {activeCert.year}</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveCert(null)}
                  className="text-slate-400 hover:text-white p-1 bg-slate-900 rounded-lg"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Hologram Visual Certificate Banner */}
              <div className="h-44 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-cyan-500/30 flex flex-col items-center justify-center p-4 relative overflow-hidden mb-4">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent" />
                <Award size={48} style={{ color: activeCert.color }} className="mb-2 animate-bounce" />
                <div className="font-mono text-xs font-bold text-white text-center uppercase tracking-widest">
                  OFFICIAL DIGITAL CERTIFICATION
                </div>
                <div className="font-mono text-[10px] text-cyan-400 mt-1">
                  ID: VAULT-SEC-{activeCert.id.toUpperCase()}-2026
                </div>
              </div>

              {/* Description & Tags */}
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                {activeCert.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {activeCert.tags.map((t, idx) => (
                  <span key={idx} className="text-xs px-2.5 py-1 rounded-full bg-cyan-950 text-cyan-300 font-mono border border-cyan-800">
                    #{t}
                  </span>
                ))}
              </div>

              <button
                onClick={() => setActiveCert(null)}
                className="w-full py-2.5 rounded-xl bg-cyan-500 text-black font-bold font-mono text-xs hover:bg-cyan-400 transition shadow-lg shadow-cyan-500/30"
              >
                TUTUP PREVIEW SERTIFIKAT
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
