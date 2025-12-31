
import React from 'react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center font-bold text-slate-900 shadow-lg shadow-cyan-500/20">
              TM
            </div>
            <h1 className="text-xl font-extrabold tracking-tight uppercase italic">TrapMaster <span className="text-cyan-400">AI</span></h1>
          </div>
          <div className="text-xs uppercase tracking-widest text-slate-500 font-bold hidden sm:block">
            Pro Studio Analysis Tool v2.5
          </div>
        </div>
      </header>
      <main className="flex-1 max-w-6xl mx-auto w-full p-6">
        {children}
      </main>
      <footer className="border-t border-slate-900 py-8 text-center text-slate-600 text-sm">
        &copy; {new Date().getFullYear()} TrapMaster AI. For Professional Producers only.
      </footer>
    </div>
  );
};
