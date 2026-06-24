import { supabase } from '../lib/supabase';
import type { Profile } from '../lib/database.types';

export const profileService = {
  async getProfile(userId: string): Promise<Profile> {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    if (error) throw error;
    return data;
  },

  async updateProfile(userId: string, updates: Partial<Profile>): Promise<Profile> {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async updateFocusAreas(userId: string, focusAreas: string[]): Promise<void> {
    const { error } = await supabase
      .from('profiles')
      .update({ focus_areas: focusAreas })
      .eq('id', userId);
    if (error) throw error;
  },
};
