import { supabase } from '../lib/supabase';

export const XP_REWARDS = {
  WRITING_SESSION_BASE: 20,
  SCORE_BONUS_PER_10: 5,       // +5 XP per 10 points above 60
  DAILY_CHALLENGE: 30,
  CHALLENGE_BONUS_ALL_DONE: 100,
  STREAK_BONUS_7_DAYS: 50,
  STREAK_BONUS_30_DAYS: 200,
  ONBOARDING_COMPLETE: 50,
} as const;

export const xpService = {
  async awardXP(params: {
    userId: string;
    amount: number;
    source: 'writing_session' | 'daily_challenge' | 'streak_bonus' | 'onboarding';
    referenceId?: string;
    description?: string;
  }): Promise<number> {
    const { data, error } = await supabase.rpc('award_xp', {
      p_user_id: params.userId,
      p_amount: params.amount,
      p_source: params.source,
      p_reference_id: params.referenceId ?? null,
      p_description: params.description ?? null,
    });
    if (error) throw error;
    return data as number; // returns new total XP
  },

  calculateSessionXP(score: number): number {
    const base = XP_REWARDS.WRITING_SESSION_BASE;
    const bonus = score > 60 ? Math.floor((score - 60) / 10) * XP_REWARDS.SCORE_BONUS_PER_10 : 0;
    return base + bonus;
  },
};
