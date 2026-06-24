import { useState, useCallback } from 'react';
import { aiService } from '../services/ai.service';
import { chatService } from '../services/chat.service';
import { useAuthStore } from '../store/auth.store';
import type { ChatMessage } from '../lib/database.types';

export function useChat(sessionId?: string) {
  const { user } = useAuthStore();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(async (text: string) => {
    if (!user || !text.trim()) return;
    setIsLoading(true);

    try {
      // Save user message
      const userMsg = await chatService.saveMessage({
        userId: user.id,
        role: 'user',
        content: text,
        sessionId,
      });
      setMessages(prev => [...prev, userMsg]);

      // Build history for Gemini (last 10 exchanges)
      const history = messages.slice(-20).map(m => ({
        role: m.role === 'user' ? 'user' as const : 'model' as const,
        content: m.content,
      }));

      // Call Gemini
      const reply = await aiService.chat({ userMessage: text, history });

      // Save assistant reply
      const assistantMsg = await chatService.saveMessage({
        userId: user.id,
        role: 'assistant',
        content: reply,
        sessionId,
        messageType: 'text',
      });
      setMessages(prev => [...prev, assistantMsg]);
    } finally {
      setIsLoading(false);
    }
  }, [user, messages, sessionId]);

  return { messages, setMessages, isLoading, sendMessage };
}
