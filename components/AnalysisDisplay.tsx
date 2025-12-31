
import React from 'react';
import { AudioAnalysis } from '../types';

interface AnalysisDisplayProps {
  data: AudioAnalysis;
}

export const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ data }) => {
  const [copied, setCopied] = React.useState(false);

  const copyPrompt = () => {
    navigator.clipboard.writeText(data.final_beat_prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Sonic Analysis Section */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
          <span className="text-xs font-mono text-cyan-500 mb-2 uppercase tracking-widest">BPM</span>
          <span className="text-4xl font-extrabold italic">{data.analysis.bpm}</span>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
          <span className="text-xs font-mono text-cyan-500 mb-2 uppercase tracking-widest">Key</span>
          <span className="text-4xl font-extrabold italic">{data.analysis.key}</span>
        </div>
        <div className="md:col-span-2 bg-slate-900/50 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
          <span className="text-xs font-mono text-cyan-500 mb-2 uppercase tracking-widest">Instrumentation</span>
          <span className="text-lg font-medium leading-tight">{data.analysis.instrumentation}</span>
        </div>
      </section>

      {/* Production Strategy */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-cyan-500/10 transition-colors"></div>
          <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-widest mb-4 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="m4.93 4.93 14.14 14.14"/><path d="M2 12h20"/><path d="m4.93 19.07 14.14-14.14"/></svg>
            Drum Selection
          </h3>
          <p className="text-slate-300 text-lg leading-relaxed italic">
            "{data.production_strategy.drum_kit_suggestion}"
          </p>
        </div>
        
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-amber-500/10 transition-colors"></div>
          <h3 className="text-sm font-bold text-amber-400 uppercase tracking-widest mb-4 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 2a2 2 0 0 0-2 2v5H4a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h5v5c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2v-5h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-5V4a2 2 0 0 0-2-2h-2z"/></svg>
            Mixing Tip
          </h3>
          <p className="text-slate-300 text-lg leading-relaxed italic">
            "{data.production_strategy.mix_tip}"
          </p>
        </div>
      </div>

      {/* Vibe & Prompt */}
      <div className="bg-gradient-to-br from-slate-900 to-black border border-slate-700/50 p-8 rounded-3xl shadow-2xl shadow-cyan-900/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="text-3xl font-black italic tracking-tighter text-white mb-2 uppercase">Sonic Signature</h2>
            <div className="flex flex-wrap gap-2">
              {data.analysis.vibe.split(',').map((v, i) => (
                <span key={i} className="px-3 py-1 bg-slate-800 text-slate-300 text-[10px] font-bold uppercase tracking-widest rounded-full border border-slate-700">
                  {v.trim()}
                </span>
              ))}
            </div>
          </div>
          <button 
            onClick={copyPrompt}
            className={`
              px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-sm transition-all flex items-center gap-2
              ${copied ? 'bg-green-500 text-white shadow-lg shadow-green-500/30' : 'bg-white text-slate-950 hover:bg-cyan-400 hover:scale-105'}
            `}
          >
            {copied ? (
              <><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Copied</>
            ) : (
              <><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Copy AI Prompt</>
            )}
          </button>
        </div>
        
        <div className="bg-black/50 border border-slate-800 p-6 rounded-2xl">
          <p className="mono text-cyan-300 text-lg leading-relaxed">
            {data.final_beat_prompt}
          </p>
        </div>
      </div>
    </div>
  );
};
