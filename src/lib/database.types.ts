export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          current_streak: number
          focus_areas: string[]
          id: string
          last_active_date: string | null
          longest_streak: number
          name: string
          total_xp: number
          updated_at: string
          level: number
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          current_streak?: number
          focus_areas?: string[]
          id: string
          last_active_date?: string | null
          longest_streak?: number
          name?: string
          total_xp?: number
          updated_at?: string
          level?: number
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          current_streak?: number
          focus_areas?: string[]
          id?: string
          last_active_date?: string | null
          longest_streak?: number
          name?: string
          total_xp?: number
          updated_at?: string
          level?: number
        }
        Relationships: []
      }
      writing_sessions: {
        Row: {
          char_count: number
          word_count: number
          created_at: string
          duration_seconds: number | null
          feedback_json: Json | null
          id: string
          mode: 'ESAI' | 'ARTIKEL_OPINI' | 'TEKS_ARGUMENTASI' | 'LAPORAN' | 'CERITA_PENDEK'
          original_text: string
          overall_score: number | null
          score_ejaan: number | null
          score_ide: number | null
          score_kata_baku: number | null
          score_keterbacaan: number | null
          score_kohesi: number | null
          score_struktur: number | null
          status: 'draft' | 'completed' | 'evaluated'
          topic: string | null
          updated_at: string
          user_id: string
          xp_earned: number
        }
        Insert: {
          char_count?: number
          word_count?: number
          created_at?: string
          duration_seconds?: number | null
          feedback_json?: Json | null
          id?: string
          mode: 'ESAI' | 'ARTIKEL_OPINI' | 'TEKS_ARGUMENTASI' | 'LAPORAN' | 'CERITA_PENDEK'
          original_text?: string
          overall_score?: number | null
          score_ejaan?: number | null
          score_ide?: number | null
          score_kata_baku?: number | null
          score_keterbacaan?: number | null
          score_kohesi?: number | null
          score_struktur?: number | null
          status?: 'draft' | 'completed' | 'evaluated'
          topic?: string | null
          updated_at?: string
          user_id: string
          xp_earned?: number
        }
        Update: {
          char_count?: number
          word_count?: number
          created_at?: string
          duration_seconds?: number | null
          feedback_json?: Json | null
          id?: string
          mode?: 'ESAI' | 'ARTIKEL_OPINI' | 'TEKS_ARGUMENTASI' | 'LAPORAN' | 'CERITA_PENDEK'
          original_text?: string
          overall_score?: number | null
          score_ejaan?: number | null
          score_ide?: number | null
          score_kata_baku?: number | null
          score_keterbacaan?: number | null
          score_kohesi?: number | null
          score_struktur?: number | null
          status?: 'draft' | 'completed' | 'evaluated'
          topic?: string | null
          updated_at?: string
          user_id?: string
          xp_earned?: number
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          message_type: 'text' | 'evaluation' | 'suggestion' | 'exercise'
          metadata: Json | null
          role: 'user' | 'assistant'
          session_id: string | null
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          message_type?: 'text' | 'evaluation' | 'suggestion' | 'exercise'
          metadata?: Json | null
          role: 'user' | 'assistant'
          session_id?: string | null
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          message_type?: 'text' | 'evaluation' | 'suggestion' | 'exercise'
          metadata?: Json | null
          role?: 'user' | 'assistant'
          session_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      daily_streaks: {
        Row: {
          activity_date: string
          challenges_done: number
          created_at: string
          id: string
          is_streak_day: boolean
          sessions_done: number
          user_id: string
          xp_earned: number
        }
        Insert: {
          activity_date: string
          challenges_done?: number
          created_at?: string
          id?: string
          is_streak_day?: boolean
          sessions_done?: number
          user_id: string
          xp_earned?: number
        }
        Update: {
          activity_date?: string
          challenges_done?: number
          created_at?: string
          id?: string
          is_streak_day?: boolean
          sessions_done?: number
          user_id?: string
          xp_earned?: number
        }
        Relationships: []
      }
      daily_challenges: {
        Row: {
          challenge_date: string
          challenge_type: 'write_words' | 'fix_errors' | 'use_vocab' | 'score_target'
          created_at: string
          description: string
          id: string
          target_value: number
          title: string
          xp_reward: number
        }
        Insert: {
          challenge_date: string
          challenge_type: 'write_words' | 'fix_errors' | 'use_vocab' | 'score_target'
          created_at?: string
          description: string
          id?: string
          target_value: number
          title: string
          xp_reward?: number
        }
        Update: {
          challenge_date?: string
          challenge_type?: 'write_words' | 'fix_errors' | 'use_vocab' | 'score_target'
          created_at?: string
          description?: string
          id?: string
          target_value?: number
          title?: string
          xp_reward?: number
        }
        Relationships: []
      }
      user_challenge_completions: {
        Row: {
          challenge_id: string
          completed_at: string
          id: string
          user_id: string
        }
        Insert: {
          challenge_id: string
          completed_at?: string
          id?: string
          user_id: string
        }
        Update: {
          challenge_id?: string
          completed_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      xp_transactions: {
        Row: {
          amount: number
          created_at: string
          description: string | null
          id: string
          reference_id: string | null
          source: 'writing_session' | 'daily_challenge' | 'streak_bonus' | 'onboarding'
          user_id: string
        }
        Insert: {
          amount: number
          created_at?: string
          description?: string | null
          id?: string
          reference_id?: string | null
          source: 'writing_session' | 'daily_challenge' | 'streak_bonus' | 'onboarding'
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          description?: string | null
          id?: string
          reference_id?: string | null
          source?: 'writing_session' | 'daily_challenge' | 'streak_bonus' | 'onboarding'
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      award_xp: {
        Args: {
          p_user_id: string
          p_amount: number
          p_source: string
          p_reference_id?: string | null
          p_description?: string | null
        }
        Returns: number
      }
      update_streak: {
        Args: {
          p_user_id: string
        }
        Returns: number
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

// Convenient helper type shortcuts for Row types
export type Profile = Database['public']['Tables']['profiles']['Row'];
export type WritingSession = Database['public']['Tables']['writing_sessions']['Row'];
export type ChatMessage = Database['public']['Tables']['chat_messages']['Row'];
export type DailyStreak = Database['public']['Tables']['daily_streaks']['Row'];
export type DailyChallenge = Database['public']['Tables']['daily_challenges']['Row'];
export type ChallengeCompletion = Database['public']['Tables']['user_challenge_completions']['Row'];
export type XPTransaction = Database['public']['Tables']['xp_transactions']['Row'];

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
