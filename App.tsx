
import React, { useState, useCallback } from 'react';
import { Layout } from './components/Layout';
import { AudioUploader } from './components/AudioUploader';
import { AnalysisDisplay } from './components/AnalysisDisplay';
import { analyzeAudio } from './geminiService';
import { AudioAnalysis, AppStatus } from './types';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [analysis, setAnalysis] = useState<AudioAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = useCallback(async (file: File) => {
    setStatus(AppStatus.LOADING);
    setError(null);
    setAnalysis(null);

    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64String = (reader.result as string).split(',')[1];
        try {
          const result = await analyzeAudio(base64String, file.type);
          setAnalysis(result);
          setStatus(AppStatus.SUCCESS);
        } catch (err: any) {
          console.error(err);
          setError(err.message || "Failed to analyze audio. Please try again.");
          setStatus(AppStatus.ERROR);
        }
      };
      reader.readAsDataURL(file);
    } catch (err: any) {
      setError("Error reading file.");
      setStatus(AppStatus.ERROR);
    }
  }, []);

  return (
    <Layout>
      <div className="space-y-12 py-8">
        {/* Intro */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-black tracking-tighter uppercase italic leading-none">
            Turn your <span className="text-cyan-500">Loops</span> into <span className="text-white underline decoration-cyan-500/50">Hits</span>
          </h2>
          <p className="text-slate-400 text-lg font-medium leading-relaxed">
            The elite AI assistant for heavy-hitting trap production. 
            Upload a loop to get technical stats and high-converting prompts for your next banger.
          </p>
        </div>

        {/* Uploader Section */}
        <AudioUploader 
          onFileSelect={handleFileSelect} 
          disabled={status === AppStatus.LOADING}
        />

        {/* Loading State */}
        {status === AppStatus.LOADING && (
          <div className="flex flex-col items-center justify-center py-20 space-y-6">
            <div className="relative w-24 h-24">
              <div className="absolute inset-0 border-4 border-cyan-500/20 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-t-cyan-500 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 bg-cyan-500 rounded-lg animate-pulse"></div>
              </div>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-white italic animate-pulse">Analyzing Sonic Frequencies...</p>
              <p className="text-slate-500 text-sm mono mt-2 tracking-tighter uppercase">Decrypting BPM / Key / Texture</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {status === AppStatus.ERROR && (
          <div className="bg-red-500/10 border border-red-500/50 p-6 rounded-2xl text-center max-w-xl mx-auto">
            <p className="text-red-400 font-bold mb-2">STUDIO ERROR DETECTED</p>
            <p className="text-slate-300 text-sm">{error}</p>
            <button 
              onClick={() => setStatus(AppStatus.IDLE)}
              className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-red-600 transition-colors"
            >
              Reset Session
            </button>
          </div>
        )}

        {/* Results */}
        {status === AppStatus.SUCCESS && analysis && (
          <AnalysisDisplay data={analysis} />
        )}
      </div>
    </Layout>
  );
};

export default App;
