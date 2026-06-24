import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface UserProfile {
  name: string;
  level: number;
  xp: number;
  nextLevelXp: number;
  totalXp: number;
  onboarded: boolean;
  focusAreas: string[];
}

export interface WritingSession {
  mode: string;
  text: string;
  wordCount: number;
  charCount: number;
  score: number | null;
  evaluation: EvaluationResult | null;
  xpEarned: number;
}

export interface EvaluationResult {
  overall_score: number;
  scores: {
    kata_baku: number;
    ejaan: number;
    struktur: number;
    ide: number;
    kohesi: number;
    keterbacaan: number;
  };
  kelebihan: string[];
  perbaikan: Array<{
    aspek: string;
    masalah: string;
    saran: string;
    contoh_salah: string;
    contoh_benar: string;
  }>;
  rekomendasi_latihan: string[];
  kata_tidak_baku: Array<{ salah: string; benar: string }>;
}

interface AppState {
  user: UserProfile;
  session: WritingSession | null;
  setOnboarded: (name: string, focusAreas: string[]) => void;
  updateUserProfile: (name: string, focusAreas: string[]) => void;
  startSession: (mode: string) => void;
  updateSessionText: (text: string) => void;
  completeSession: (evaluation: EvaluationResult, xpEarned: number) => void;
  resetSession: () => void;
  addXp: (amount: number) => void;
}

const defaultUser: UserProfile = {
  name: 'Mahasiswa Unggul',
  level: 1,
  xp: 0,
  nextLevelXp: 100,
  totalXp: 0,
  onboarded: false,
  focusAreas: [],
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: defaultUser,
      session: null,

      setOnboarded: (name, focusAreas) =>
        set((state) => ({
           user: {
             ...state.user,
             name: name || state.user.name,
             focusAreas,
             onboarded: true,
           },
        })),

      updateUserProfile: (name, focusAreas) =>
        set((state) => ({
          user: {
            ...state.user,
            name: name || state.user.name,
            focusAreas,
          },
        })),

      startSession: (mode) =>
        set({
          session: {
            mode,
            text: '',
            wordCount: 0,
            charCount: 0,
            score: null,
            evaluation: null,
            xpEarned: 0,
          },
        }),

      updateSessionText: (text) =>
        set((state) => {
          if (!state.session) return {};
          const cleanText = text.trim();
          const words = cleanText ? cleanText.split(/\s+/).length : 0;
          return {
            session: {
              ...state.session,
              text,
              wordCount: words,
              charCount: text.length,
            },
          };
        }),

      completeSession: (evaluation, xpEarned) =>
        set((state) => {
          if (!state.session) return {};
          
          // Calculate new XP and Level ups
          let newXp = state.user.xp + xpEarned;
          let newLevel = state.user.level;
          let nextLevelXp = state.user.nextLevelXp;
          
          while (newXp >= nextLevelXp) {
            newXp -= nextLevelXp;
            newLevel += 1;
            nextLevelXp = Math.round(nextLevelXp * 1.5); // level curve
          }

          return {
            user: {
              ...state.user,
              level: newLevel,
              xp: newXp,
              nextLevelXp,
              totalXp: state.user.totalXp + xpEarned,
            },
            session: {
              ...state.session,
              score: evaluation.overall_score,
              evaluation,
              xpEarned,
            },
          };
        }),

      resetSession: () => set({ session: null }),

      addXp: (amount) =>
        set((state) => {
          let newXp = state.user.xp + amount;
          let newLevel = state.user.level;
          let nextLevelXp = state.user.nextLevelXp;
          
          while (newXp >= nextLevelXp) {
            newXp -= nextLevelXp;
            newLevel += 1;
            nextLevelXp = Math.round(nextLevelXp * 1.5);
          }

          return {
            user: {
              ...state.user,
              level: newLevel,
              xp: newXp,
              nextLevelXp,
              totalXp: state.user.totalXp + amount,
            },
          };
        }),
    }),
    {
      name: 'verbaai-app-state', // localStorage key
    }
  )
);
