import { supabase } from '../lib/supabase';
import type { ChatMessage } from '../lib/database.types';

export const chatService = {
  // Save a message (user or assistant)
  async saveMessage(params: {
    userId: string;
    role: 'user' | 'assistant';
    content: string;
    sessionId?: string;
    messageType?: ChatMessage['message_type'];
    metadata?: any;
  }): Promise<ChatMessage> {
    const { data, error } = await supabase
      .from('chat_messages')
      .insert({
        user_id: params.userId,
        role: params.role,
        content: params.content,
        session_id: params.sessionId ?? null,
        message_type: params.messageType ?? 'text',
        metadata: params.metadata ?? {},
      })
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // Get chat history (latest N messages for context)
  async getHistory(userId: string, limit = 50): Promise<ChatMessage[]> {
    const { data, error } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);
    if (error) throw error;
    return (data ?? []).reverse(); // chronological order
  },

  // Get messages for a specific writing session
  async getSessionMessages(sessionId: string): Promise<ChatMessage[]> {
    const { data, error } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('session_id', sessionId)
      .order('created_at', { ascending: true });
    if (error) throw error;
    return data ?? [];
  },

  // Get paginated full chat history for "Riwayat Chat" page
  async getPaginatedHistory(userId: string, page = 0, limit = 20): Promise<{
    data: ChatMessage[];
    count: number;
  }> {
    const from = page * limit;
    const to = from + limit - 1;
    const { data, error, count } = await supabase
      .from('chat_messages')
      .select('*', { count: 'exact' })
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .range(from, to);
    if (error) throw error;
    return { data: data ?? [], count: count ?? 0 };
  },
};
