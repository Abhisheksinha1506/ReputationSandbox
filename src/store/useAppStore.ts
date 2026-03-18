import { create } from 'zustand';
import { FullAnalysis } from '../agents/orchestrator';

interface AppState {
  currentMessage: string;
  currentAnalysis: FullAnalysis | null;
  analysisHistory: FullAnalysis[];
  isAnalyzing: boolean;
  error: string | null;

  setCurrentMessage: (message: string) => void;
  setCurrentAnalysis: (analysis: FullAnalysis | null) => void;
  addToHistory: (analysis: FullAnalysis) => void;
  setIsAnalyzing: (isAnalyzing: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
  resetAnalysis: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentMessage: '',
  currentAnalysis: null,
  analysisHistory: [],
  isAnalyzing: false,
  error: null,

  setCurrentMessage: (message) => set({ currentMessage: message }),

  setCurrentAnalysis: (analysis) => set({ currentAnalysis: analysis }),

  addToHistory: (analysis) =>
    set((state) => ({
      analysisHistory: [analysis, ...state.analysisHistory].slice(0, 10),
    })),

  setIsAnalyzing: (isAnalyzing) => set({ isAnalyzing }),

  setError: (error) => set({ error }),

  clearError: () => set({ error: null }),

  resetAnalysis: () =>
    set({
      currentMessage: '',
      currentAnalysis: null,
      error: null,
    }),
}));
