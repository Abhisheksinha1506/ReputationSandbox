import { useState } from 'react';
import { Send, Loader2, X, MessageSquare, Quote } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { analyzeMessage } from '../agents/orchestrator';
import { saveAnalysis } from '../utils/saveAnalysis';

export function MessageInput() {
  const {
    currentMessage,
    setCurrentMessage,
    setCurrentAnalysis,
    addToHistory,
    setIsAnalyzing,
    isAnalyzing,
    setError,
    clearError,
  } = useAppStore();

  const [localMessage, setLocalMessage] = useState(currentMessage);

  const MAX_CHARS = 2000;
  const MIN_WORDS = 10;

  const currentWordCount = localMessage.trim() ? localMessage.trim().split(/\s+/).length : 0;
  const isTooShort = localMessage.trim() !== '' && currentWordCount < MIN_WORDS;

  const handleAnalyze = async () => {
    if (!localMessage.trim()) {
      setError('Please enter a message to analyze');
      return;
    }

    if (currentWordCount < MIN_WORDS) {
      setError(`Please enter a full paragraph (at least ${MIN_WORDS} words). Your message is currently too short.`);
      return;
    }

    if (localMessage.length > MAX_CHARS) {
      setError(`Message is too long. Please limit your input to ${MAX_CHARS} characters.`);
      return;
    }

    if (!import.meta.env.VITE_GROQ_API_KEY || import.meta.env.VITE_GROQ_API_KEY === 'your_groq_api_key') {
      setError('Groq API key not configured. Please add VITE_GROQ_API_KEY to your .env file');
      return;
    }

    clearError();
    setIsAnalyzing(true);
    setCurrentMessage(localMessage);

    try {
      const analysis = await analyzeMessage(localMessage);
      setCurrentAnalysis(analysis);
      addToHistory(analysis);

      await saveAnalysis(analysis);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : 'Failed to analyze message'
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClear = () => {
    setLocalMessage('');
    setCurrentMessage('');
    setCurrentAnalysis(null);
    clearError();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleAnalyze();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto stagger-1 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="glass-card rounded-2xl overflow-hidden group/input transition-all duration-500 focus-within:shadow-xl focus-within:shadow-blue-500/5">
        <div className="px-6 py-3 border-b border-white/20 bg-white/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-blue-100/50 rounded-lg text-blue-600">
              <MessageSquare size={16} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">
                Sandbox Composer
              </h2>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex -space-x-1.5">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="w-4 h-4 rounded-full border-2 border-white bg-slate-200" />
              ))}
            </div>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
              6 Agents Active
            </span>
          </div>
        </div>

        <div className="p-4 sm:p-5">
          <div className="relative group/textarea">
            <div className="absolute top-3 left-3 text-slate-200 pointer-events-none group-focus-within/textarea:text-blue-400 transition-colors">
              <Quote size={14} className="sm:size-4" />
            </div>
            <textarea
              value={localMessage}
              onChange={(e) => setLocalMessage(e.target.value.slice(0, MAX_CHARS))}
              onKeyDown={handleKeyDown}
              placeholder="Draft your message here (min. 10 words)..."
              className="w-full h-28 sm:h-32 pl-9 sm:pl-10 pr-4 py-3 bg-white/40 border border-white/50 rounded-xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500/20 focus:bg-white/60 outline-none resize-none text-slate-700 text-sm sm:text-base placeholder-slate-400 transition-all duration-300 leading-relaxed"
              disabled={isAnalyzing}
            />
          </div>

          <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between mt-4 gap-3">
            <div className="flex flex-col">
              <div className={`text-[8px] sm:text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5 ${localMessage.length >= MAX_CHARS ? 'text-rose-500' : 'text-slate-400'}`}>
                <span className={`w-1 h-1 rounded-full ${localMessage.length > 0 ? (localMessage.length >= MAX_CHARS ? 'bg-rose-500' : 'bg-green-400 animate-pulse') : 'bg-slate-300'}`} />
                {localMessage.length} / {MAX_CHARS} Chars
              </div>
              <div className={`text-[7px] sm:text-[8px] font-bold mt-0.5 ${isTooShort ? 'text-amber-500 animate-pulse' : 'text-slate-300'}`}>
                {currentWordCount} / {MIN_WORDS} Words Required
              </div>
            </div>

            <div className="flex gap-2 w-full xs:w-auto">
              {localMessage.length > 0 && (
                <button
                  onClick={handleClear}
                  disabled={isAnalyzing}
                  className="flex-1 xs:flex-none px-3 sm:px-4 py-2 bg-slate-100 text-slate-500 font-bold text-[10px] sm:text-xs rounded-lg hover:bg-slate-200 hover:text-slate-700 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-1.5 border border-slate-200 shadow-sm"
                >
                  <X size={12} className="sm:size-3.5" />
                  Clear
                </button>
              )}

              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing || !localMessage.trim()}
                className="flex-1 xs:flex-none px-4 sm:px-6 py-2 premium-gradient bg-blue-600 text-white rounded-lg hover:premium-gradient-hover shadow-lg shadow-blue-500/30 transition-all active:scale-95 disabled:opacity-50 disabled:grayscale flex items-center justify-center gap-2 font-bold text-[10px] sm:text-xs tracking-wide border border-blue-400"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 size={12} className="animate-spin sm:size-3.5" />
                    Simulating...
                  </>
                ) : (
                  <>
                    <Send size={12} className="sm:size-3.5" />
                    Run Test
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
