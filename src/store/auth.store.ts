import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import { profileService } from '../services/profile.service';
import type { Profile } from '../lib/database.types';
import type { User } from '@supabase/supabase-js';

interface AuthState {
  user: User | null;
  profile: Profile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  
  initialize: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  profile: null,
  isLoading: true,
  isAuthenticated: false,

  initialize: async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.user) {
      try {
        const profile = await profileService.getProfile(session.user.id);
        set({ user: session.user, profile, isAuthenticated: true });
      } catch (err) {
        console.warn('[VerbaAI] Failed to fetch profile from Supabase, profiles table may be empty or RLS restricted.', err);
      }
    }
    set({ isLoading: false });

    // Listen for auth changes
    supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        try {
          const profile = await profileService.getProfile(session.user.id);
          set({ user: session.user, profile, isAuthenticated: true });
        } catch (err) {
          console.warn('[VerbaAI] Failed to fetch profile on SIGNED_IN event.', err);
        }
      } else if (event === 'SIGNED_OUT') {
        set({ user: null, profile: null, isAuthenticated: false });
      }
    });
  },

  signIn: async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  },

  signUp: async (email, password, name) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: name } },
    });
    if (error) throw error;
  },

  signOut: async () => {
    await supabase.auth.signOut();
  },

  refreshProfile: async () => {
    const { user } = get();
    if (!user) return;
    try {
      const profile = await profileService.getProfile(user.id);
      set({ profile });
    } catch (err) {
      console.warn('[VerbaAI] Failed to refresh profile.', err);
    }
  },
}));
