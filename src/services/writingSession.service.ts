import { supabase } from '../lib/supabase';
import type { WritingSession, EvaluationResult } from '../lib/database.types';

export const writingSessionService = {
  // Create draft when user starts writing
  async createDraft(userId: string, mode: WritingSession['mode'], topic?: string): Promise<WritingSession> {
    const { data, error } = await supabase
      .from('writing_sessions')
      .insert({
        user_id: userId,
        mode,
        topic: topic ?? null,
        original_text: '',
        word_count: 0,
        char_count: 0,
        status: 'draft',
      })
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // Auto-save while writing
  async saveDraft(sessionId: string, text: string): Promise<void> {
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const { error } = await supabase
      .from('writing_sessions')
      .update({
        original_text: text,
        word_count: words,
        char_count: text.length,
        status: 'draft',
      })
      .eq('id', sessionId);
    if (error) throw error;
  },

  // Save evaluation results from AI
  async saveEvaluation(
    sessionId: string,
    evaluation: EvaluationResult,
    xpEarned: number,
    durationSeconds: number
  ): Promise<WritingSession> {
    const { data, error } = await supabase
      .from('writing_sessions')
      .update({
        overall_score: evaluation.overall_score,
        score_kata_baku: evaluation.scores.kata_baku,
        score_ejaan: evaluation.scores.ejaan,
        score_struktur: evaluation.scores.struktur,
        score_ide: evaluation.scores.ide,
        score_kohesi: evaluation.scores.kohesi,
        score_keterbacaan: evaluation.scores.keterbacaan,
        feedback_json: evaluation as any,
        xp_earned: xpEarned,
        duration_seconds: durationSeconds,
        status: 'evaluated',
      })
      .eq('id', sessionId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // Get full history (paginated)
  async getHistory(userId: string, page = 0, limit = 10): Promise<{ data: WritingSession[]; count: number }> {
    const from = page * limit;
    const to = from + limit - 1;
    const { data, error, count } = await supabase
      .from('writing_sessions')
      .select('*', { count: 'exact' })
      .eq('user_id', userId)
      .eq('status', 'evaluated')
      .order('created_at', { ascending: false })
      .range(from, to);
    if (error) throw error;
    return { data: data ?? [], count: count ?? 0 };
  },

  // Get single session
  async getSession(sessionId: string): Promise<WritingSession> {
    const { data, error } = await supabase
      .from('writing_sessions')
      .select('*')
      .eq('id', sessionId)
      .single();
    if (error) throw error;
    return data;
  },

  // Get stats for profile page
  async getStats(userId: string): Promise<{
    total_sessions: number;
    average_score: number;
    total_xp: number;
    best_score: number;
  }> {
    const { data, error } = await supabase
      .from('writing_sessions')
      .select('overall_score, xp_earned')
      .eq('user_id', userId)
      .eq('status', 'evaluated');
    if (error) throw error;

    const sessions = data ?? [];
    const scores = sessions.map(s => s.overall_score).filter(Boolean) as number[];
    return {
      total_sessions: sessions.length,
      average_score: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0,
      total_xp: sessions.reduce((sum, s) => sum + (s.xp_earned ?? 0), 0),
      best_score: scores.length ? Math.max(...scores) : 0,
    };
  },
};
