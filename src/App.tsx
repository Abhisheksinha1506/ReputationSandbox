import { MessageInput } from './components/MessageInput';
import { ResultsDashboard } from './components/ResultsDashboard';
import { useAppStore } from './store/useAppStore';
import { Eye, AlertCircle } from 'lucide-react';

function App() {
  const { error } = useAppStore();

  return (
    <div className="relative min-h-screen Selection:bg-blue-100 Selection:text-blue-900">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100/40 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-100/30 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <header className="sticky top-0 z-50 glass-card bg-white/70 border-b border-white/20 shadow-sm shadow-blue-500/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3 group">
              <div className="p-1.5 premium-gradient rounded-lg shadow-lg group-hover:scale-105 transition-transform duration-300">
                <Eye size={18} className="text-white" />
              </div>
              <div className="min-w-0">
                <h1 className="text-sm sm:text-base font-bold tracking-tight text-slate-900 leading-none truncate">
                  Reputation Sandbox
                </h1>
                <p className="text-[8px] sm:text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-0.5 truncate">
                  AI-Powered Simulation
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 sm:gap-6">
              <nav className="hidden xs:flex items-center gap-4 sm:gap-6">
                <a href="#" className="hidden sm:block text-[10px] font-black text-slate-500 hover:text-blue-600 transition-colors uppercase tracking-widest">Docs</a>
                <a href="#" className="hidden sm:block text-[10px] font-black text-slate-500 hover:text-blue-600 transition-colors uppercase tracking-widest">Methodology</a>
              </nav>
              <button className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-sm active:scale-95">
                Support
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-4 relative">
        {error && (
          <div className="max-w-4xl mx-auto mb-4 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="glass-card bg-red-50/80 border-red-100 rounded-xl p-3 flex items-start gap-3 shadow-xl shadow-red-900/5">
              <AlertCircle size={16} className="text-red-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-xs text-red-700/80 font-medium leading-relaxed">{error}</p>
              </div>
            </div>
          </div>
        )}

        <MessageInput />
        <ResultsDashboard />
      </main>

      <footer className="mt-8 py-8 glass-card bg-white/40 border-t border-white/20">
        <div className="max-w-6xl mx-auto px-6 flex flex-col items-center text-center">
          <div className="p-2 bg-slate-100 rounded-lg mb-4">
            <Eye size={18} className="text-slate-400" />
          </div>
          <div className="pt-4 border-t border-slate-200 w-full flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <p>© 2026 Reputation Sandbox. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-slate-600 transition-colors">Privacy</a>
              <a href="#" className="hover:text-slate-600 transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
