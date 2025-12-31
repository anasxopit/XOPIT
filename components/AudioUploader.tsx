
import React, { useRef, useState } from 'react';

interface AudioUploaderProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

export const AudioUploader: React.FC<AudioUploaderProps> = ({ onFileSelect, disabled }) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setFileName(file.name);
      onFileSelect(file);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div 
        onClick={() => !disabled && fileInputRef.current?.click()}
        className={`
          group relative border-2 border-dashed rounded-2xl p-12 text-center transition-all cursor-pointer
          ${disabled ? 'opacity-50 cursor-not-allowed border-slate-700 bg-slate-900' : 'border-slate-800 hover:border-cyan-500 hover:bg-slate-900/50'}
        `}
      >
        <input 
          type="file" 
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="audio/*"
          className="hidden"
          disabled={disabled}
        />
        
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-cyan-500/10 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400 group-hover:text-cyan-400 transition-colors">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>
            </svg>
          </div>
          <div>
            <p className="text-lg font-bold text-slate-200">
              {fileName || "Drop your loop here"}
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Supports .WAV, .MP3, .OGG up to 20MB
            </p>
          </div>
        </div>
      </div>

      {previewUrl && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono text-cyan-500 uppercase font-bold tracking-widest">Previewing Sample</span>
            <button 
              onClick={() => {
                setPreviewUrl(null);
                setFileName(null);
                if (fileInputRef.current) fileInputRef.current.value = "";
              }}
              className="text-xs text-slate-500 hover:text-red-400 transition-colors"
            >
              Remove
            </button>
          </div>
          <audio controls src={previewUrl} className="w-full filter invert brightness-150 contrast-125" />
        </div>
      )}
    </div>
  );
};
