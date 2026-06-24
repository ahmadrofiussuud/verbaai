import { create } from 'zustand';
import type { WritingSession, EvaluationResult } from '../lib/database.types';

interface WritingState {
  currentSession: WritingSession | null;
  currentText: string;
  evaluation: EvaluationResult | null;
  isEvaluating: boolean;
  evaluationError: string | null;
  startTime: number | null;

  setCurrentSession: (session: WritingSession | null) => void;
  setText: (text: string) => void;
  setEvaluation: (result: EvaluationResult | null) => void;
  setEvaluating: (loading: boolean) => void;
  setEvaluationError: (error: string | null) => void;
  startTimer: () => void;
  getDuration: () => number;
  reset: () => void;
}

export const useWritingStore = create<WritingState>((set, get) => ({
  currentSession: null,
  currentText: '',
  evaluation: null,
  isEvaluating: false,
  evaluationError: null,
  startTime: null,

  setCurrentSession: (session) => set({ currentSession: session }),
  setText: (text) => set({ currentText: text }),
  setEvaluation: (result) => set({ evaluation: result }),
  setEvaluating: (loading) => set({ isEvaluating: loading }),
  setEvaluationError: (error) => set({ evaluationError: error }),
  startTimer: () => set({ startTime: Date.now() }),
  getDuration: () => {
    const { startTime } = get();
    return startTime ? Math.floor((Date.now() - startTime) / 1000) : 0;
  },
  reset: () => set({
    currentSession: null,
    currentText: '',
    evaluation: null,
    isEvaluating: false,
    evaluationError: null,
    startTime: null,
  }),
}));
