import { supabase } from '../lib/supabase';
import type { DailyStreak } from '../lib/database.types';

export const streakService = {
  // Call this every time user completes any activity
  async recordActivity(userId: string, xpEarned: number = 0): Promise<number> {
    const { data, error } = await supabase.rpc('update_streak', {
      p_user_id: userId,
    });
    if (error) throw error;

    // Update daily_streaks XP
    const today = new Date().toISOString().split('T')[0];
    await supabase
      .from('daily_streaks')
      .upsert({
        user_id: userId,
        activity_date: today,
        xp_earned: xpEarned,
        is_streak_day: true,
      }, { onConflict: 'user_id,activity_date' })
      .select();

    return data as number; // returns new streak count
  },

  // Get last 7 days of activity for dashboard graph
  async getWeeklyActivity(userId: string): Promise<DailyStreak[]> {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);

    const { data, error } = await supabase
      .from('daily_streaks')
      .select('*')
      .eq('user_id', userId)
      .gte('activity_date', sevenDaysAgo.toISOString().split('T')[0])
      .order('activity_date', { ascending: true });
    if (error) throw error;

    // Fill in missing days with zero values
    const days: DailyStreak[] = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const existing = data?.find(d => d.activity_date === dateStr);
      days.push(existing ?? {
        id: dateStr,
        user_id: userId,
        activity_date: dateStr,
        sessions_done: 0,
        xp_earned: 0,
        challenges_done: 0,
        is_streak_day: false,
        created_at: dateStr,
      });
    }
    return days;
  },

  async getStreakCalendar(userId: string, year: number, month: number): Promise<DailyStreak[]> {
    const start = `${year}-${String(month).padStart(2, '0')}-01`;
    const end = `${year}-${String(month).padStart(2, '0')}-31`;
    const { data, error } = await supabase
      .from('daily_streaks')
      .select('*')
      .eq('user_id', userId)
      .gte('activity_date', start)
      .lte('activity_date', end)
      .order('activity_date');
    if (error) throw error;
    return data ?? [];
  },
};
