import { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, CornerDownLeft } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import type { SectionId } from '../../data/portfolio';
import { sound } from '../../utils/sound';

interface CyberTerminalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sec: SectionId) => void;
  onOpenCertificates: () => void;
  isOverclocked: boolean;
  onToggleOverclock: () => void;
}

interface LogEntry {
  command?: string;
  output: string | React.ReactNode;
  type: 'input' | 'output' | 'error' | 'system';
}

export const CyberTerminal = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenCertificates,
  isOverclocked,
  onToggleOverclock,
}: CyberTerminalProps) => {
  const [inputVal, setInputVal] = useState('');
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      type: 'system',
      output: (
        <div>
          <p className="text-cyan-400 font-bold">RAHMAN.SYS KERNEL v2026.1 ONLINE</p>
          <p className="text-slate-400 text-xs">Ketik <span className="text-yellow-400 font-mono">help</span> untuk daftar perintah sistem.</p>
        </div>
      ),
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, isOpen]);

  if (!isOpen) return null;

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    sound.playClick();
    const newLogs: LogEntry[] = [...logs, { type: 'input', command: cmd, output: `$ ${cmd}` }];

    switch (cmd) {
      case 'help':
        newLogs.push({
          type: 'output',
          output: (
            <div className="space-y-1 text-slate-300">
              <p><span className="text-cyan-400 font-mono">neofetch</span> - Tampilkan profil teknis & arsitektur</p>
              <p><span className="text-cyan-400 font-mono">skills</span> - Ringkasan matriks keahlian & power level</p>
              <p><span className="text-cyan-400 font-mono">experience</span> - Rekam jejak kepanitiaan, BEM & MC</p>
              <p><span className="text-cyan-400 font-mono">certs</span> - Buka brankas sertifikat resmi (Credential Vault)</p>
              <p><span className="text-cyan-400 font-mono">goto &lt;node&gt;</span> - Lompat ke node (hero|about|skills|experience|timeline|contact)</p>
              <p><span className="text-cyan-400 font-mono">overclock</span> - Sakelar Mode Hyper-Drive 3D</p>
              <p><span className="text-cyan-400 font-mono">clear</span> - Bersihkan riwayat terminal</p>
              <p><span className="text-cyan-400 font-mono">exit</span> - Tutup jendela CLI</p>
            </div>
          ),
        });
        break;

      case 'neofetch':
        newLogs.push({
          type: 'output',
          output: (
            <div className="font-mono text-xs text-cyan-300 space-y-0.5">
              <p className="text-pink-500 font-bold">OS: Rahman Cyber Kernel v2.0 (2026)</p>
              <p>Name: {PORTFOLIO_DATA.profile.name}</p>
              <p>Role: {PORTFOLIO_DATA.profile.title}</p>
              <p>Institution: Universitas Lambung Mangkurat (Ilmu Komputer)</p>
              <p>Foundation: SMKN 1 Banjarmasin (TJKT)</p>
              <p>Affiliations: Eksekutif Muda BEM & HIMAKOM</p>
              <p>Key Roles: Pemateri Siber & Master of Ceremonies</p>
              <p>Graphics: WebGL 2.0 / Three.js R3F</p>
            </div>
          ),
        });
        break;

      case 'skills':
        newLogs.push({
          type: 'output',
          output: (
            <div className="space-y-1 font-mono text-xs">
              {PORTFOLIO_DATA.skills.map((s) => (
                <div key={s.id} className="flex justify-between border-b border-slate-800 pb-0.5">
                  <span className="text-cyan-400">{s.name}</span>
                  <span className="text-pink-400">{s.level}%</span>
                </div>
              ))}
            </div>
          ),
        });
        break;

      case 'experience':
        newLogs.push({
          type: 'output',
          output: (
            <div className="space-y-1.5 font-mono text-xs text-slate-300">
              {PORTFOLIO_DATA.experiences.map((exp) => (
                <div key={exp.id} className="border-l-2 border-cyan-500 pl-2">
                  <p className="text-white font-bold">{exp.role} @ {exp.organization}</p>
                  <p className="text-cyan-400 text-[11px]">{exp.type} // {exp.period}</p>
                </div>
              ))}
            </div>
          ),
        });
        break;

      case 'certs':
      case 'certificates':
        onOpenCertificates();
        newLogs.push({
          type: 'output',
          output: <p className="text-green-400 font-bold">Membuka Credential & Certificate Vault GUI...</p>,
        });
        break;

      case 'overclock':
        onToggleOverclock();
        newLogs.push({
          type: 'output',
          output: (
            <p className="text-yellow-400 font-bold">
              STATUS OVERCLOCK: {isOverclocked ? 'DEACTIVATED' : 'HYPER-DRIVE ACTIVATED (3D VELOCITY x4)'}
            </p>
          ),
        });
        break;

      case 'clear':
        setLogs([]);
        setInputVal('');
        return;

      case 'exit':
        onClose();
        return;

      default:
        if (cmd.startsWith('goto ')) {
          const target = cmd.split(' ')[1] as SectionId;
          if (['hero', 'about', 'skills', 'experience', 'timeline', 'contact'].includes(target)) {
            onNavigate(target);
            newLogs.push({ type: 'output', output: `Melakukan jump teleportasi ke node ${target.toUpperCase()}...` });
          } else {
            newLogs.push({ type: 'error', output: `Node "${target}" tidak valid. Gunakan: hero, about, skills, experience, timeline, contact` });
          }
        } else {
          newLogs.push({ type: 'error', output: `Command not recognized: "${cmd}". Type "help" for syntax.` });
        }
        break;
    }

    setLogs(newLogs);
    setInputVal('');
  };

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-4 pointer-events-auto animate-fade-in">
      <div className="w-full max-w-2xl cyber-card rounded-2xl border border-cyan-500/50 box-glow-cyan overflow-hidden flex flex-col h-[480px]">
        {/* Terminal Header */}
        <div className="bg-slate-950 px-4 py-3 border-b border-cyan-500/30 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <TerminalIcon className="text-cyan-400" size={16} />
            <span className="font-mono text-xs font-bold text-cyan-400">RAHMAN_CLI_TERMINAL // INTERACTIVE_BASH</span>
          </div>
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="text-slate-400 hover:text-white p-1 rounded hover:bg-slate-900 transition"
          >
            <X size={16} />
          </button>
        </div>

        {/* Output Logs */}
        <div className="flex-1 p-4 overflow-y-auto space-y-2 font-mono text-xs text-slate-200">
          {logs.map((log, index) => (
            <div key={index} className={log.type === 'error' ? 'text-red-400' : ''}>
              {log.output}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input Prompt */}
        <form onSubmit={handleCommand} className="p-3 bg-slate-950/90 border-t border-cyan-500/30 flex items-center space-x-2">
          <span className="text-cyan-400 font-mono text-xs font-bold">$</span>
          <input
            type="text"
            autoFocus
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Ketik 'help' untuk daftar perintah..."
            className="flex-1 bg-transparent text-white font-mono text-xs focus:outline-none placeholder-slate-600"
          />
          <button type="submit" className="text-cyan-400 p-1 hover:text-cyan-300">
            <CornerDownLeft size={14} />
          </button>
        </form>
      </div>
    </div>
  );
};
